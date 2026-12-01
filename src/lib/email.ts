import 'server-only'
import { BRAND, COMPANY } from '@/lib/product-content'
import { carrierName, trackingUrl } from '@/lib/carriers'
import { appUrl } from '@/lib/site'
import {
  DISCLAIMER,
  MAX_SCORE,
  SAFETY_BODY,
  SAFETY_TITLE,
  type SelfCheckResult,
} from '@/lib/self-check'

/**
 * Minimal transactional mail.
 *
 * Uses Resend when RESEND_API_KEY is set; otherwise prints the message to the
 * server console so the whole flow still works locally without an account.
 * Swap `deliver` for SendGrid/Postmark/SES if you prefer — nothing else needs
 * to change.
 */

export function isEmailConfigured() {
  return Boolean(process.env.RESEND_API_KEY)
}

function fromAddress() {
  return process.env.EMAIL_FROM ?? `${BRAND.name} <onboarding@resend.dev>`
}

/**
 * Where a customer's reply goes, which is not where the mail is sent from.
 *
 * The From address has to be on a domain verified with the mail provider —
 * quelldrop.com — because that is what SPF and DKIM authenticate. Reply-To
 * carries no such requirement: it is a header saying "answer to this", and it
 * may be any address on any domain. Nothing about meibum.com's DNS is involved
 * in setting it, which is the whole point: BlephEx's live SPF record is never
 * edited.
 *
 * This matters because quelldrop.com has no MX record, so it cannot receive
 * mail. Without a Reply-To, a customer answering their receipt is writing to a
 * mailbox that does not exist and nobody ever learns they tried.
 */
function replyToAddress() {
  const configured = process.env.EMAIL_REPLY_TO?.trim()
  return configured && configured.length > 0 ? configured : null
}

type Message = {
  to: string
  subject: string
  html: string
  text: string
}

async function deliver(message: Message) {
  if (!isEmailConfigured()) {
    console.info(
      [
        '',
        '─── EMAIL (not sent — RESEND_API_KEY is unset) ───',
        `To:      ${message.to}`,
        ...(replyToAddress() ? [`Reply-To: ${replyToAddress()}`] : []),
        `Subject: ${message.subject}`,
        '',
        message.text,
        '──────────────────────────────────────────────────',
        '',
      ].join('\n'),
    )
    return { delivered: false as const }
  }

  const replyTo = replyToAddress()

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromAddress(),
      to: [message.to],
      // Omitted rather than sent empty when unset: an empty reply_to is not
      // the same as no reply_to, and some providers reject it.
      ...(replyTo ? { reply_to: replyTo } : {}),
      subject: message.subject,
      html: message.html,
      text: message.text,
    }),
  })

  if (!res.ok) {
    // Never throw into a webhook or auth route over a mail failure.
    console.error(`[email] send failed (${res.status}): ${await res.text()}`)
    return { delivered: false as const }
  }

  return { delivered: true as const }
}

/** Light-background shell — dark email templates render badly in many clients. */
function layout(heading: string, bodyHtml: string) {
  return `<!doctype html>
<html>
  <body style="margin:0;padding:24px;background:#f4f6f8;font-family:Arial,Helvetica,sans-serif;color:#0f1b2d;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;">
      <tr>
        <td style="background:#060606;padding:24px;text-align:center;">
          <div style="font-size:26px;font-weight:bold;color:#ffffff;letter-spacing:-0.5px;">${BRAND.name}</div>
          <div style="font-size:10px;letter-spacing:3px;color:#00a7b5;text-transform:uppercase;margin-top:6px;">${BRAND.tagline}</div>
        </td>
      </tr>
      <tr>
        <td style="padding:28px 24px;">
          <h1 style="margin:0 0 16px;font-size:20px;">${heading}</h1>
          ${bodyHtml}
        </td>
      </tr>
      <tr>
        <td style="padding:18px 24px;background:#f4f6f8;font-size:12px;color:#5a6b83;line-height:1.6;">
          ${COMPANY.name}, ${COMPANY.addressLines.join(', ')}<br />
          Questions? Call ${COMPANY.phone} (${COMPANY.hours}).<br /><br />
          ${BRAND.name} is an over-the-counter lubricating eye drop. Read the
          Drug Facts panel before use.
        </td>
      </tr>
    </table>
  </body>
</html>`
}

const usd = (cents: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(
    cents / 100,
  )

type OrderForEmail = {
  id: string
  /// The reference the customer sees everywhere: email, gateway, support call.
  orderNumber: string
  /// Read from the order, not the account — guest orders have no account, and
  /// a signed-in buyer may change their address later.
  email: string
  subtotalCents: number
  shippingCents: number
  totalCents: number
  shippingName: string | null
  shippingLine1: string | null
  shippingLine2: string | null
  shippingCity: string | null
  shippingState: string | null
  shippingPostalCode: string | null
  shippingCountry?: string | null
  createdAt?: Date
  trackingCarrier?: string | null
  trackingNumber?: string | null
  items: { quantity: number; unitPriceCents: number; product: { name: string } }[]
}

/** Greeting name, taken from the shipping address so guests are addressed too. */
function firstName(order: OrderForEmail) {
  const first = order.shippingName?.trim().split(/\s+/)[0]
  return first && first.length > 0 ? first : 'there'
}

function addressBlock(order: OrderForEmail) {
  const lines = [
    order.shippingName,
    order.shippingLine1,
    order.shippingLine2,
    [order.shippingCity, order.shippingState].filter(Boolean).join(', ') +
      (order.shippingPostalCode ? ` ${order.shippingPostalCode}` : ''),
  ].filter((l) => l && l.trim())
  return lines
}

export async function sendOrderConfirmationEmail(order: OrderForEmail) {
  const ref = order.orderNumber
  const itemLines = order.items.map(
    (i) => `${i.quantity} × ${i.product.name} — ${usd(i.unitPriceCents * i.quantity)}`,
  )
  const address = addressBlock(order)

  const html = layout(
    `Thanks, ${firstName(order)} — your order is confirmed`,
    `
      <p style="margin:0 0 16px;line-height:1.6;">
        Order <strong>#${ref}</strong> is paid and being prepared. We'll email
        you again when it ships.
      </p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #dfe6ef;margin-top:8px;">
        ${order.items
          .map(
            (i) => `<tr>
              <td style="padding:10px 0;border-bottom:1px solid #eef2f6;">${i.quantity} × ${i.product.name}</td>
              <td style="padding:10px 0;border-bottom:1px solid #eef2f6;text-align:right;">${usd(i.unitPriceCents * i.quantity)}</td>
            </tr>`,
          )
          .join('')}
        <tr>
          <td style="padding:8px 0;color:#5a6b83;">Subtotal</td>
          <td style="padding:8px 0;text-align:right;color:#5a6b83;">${usd(order.subtotalCents)}</td>
        </tr>
        <tr>
          <td style="padding:2px 0;color:#5a6b83;">Shipping</td>
          <td style="padding:2px 0;text-align:right;color:#5a6b83;">${order.shippingCents === 0 ? 'Free' : usd(order.shippingCents)}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;font-weight:bold;border-top:1px solid #dfe6ef;">Total</td>
          <td style="padding:10px 0;text-align:right;font-weight:bold;border-top:1px solid #dfe6ef;">${usd(order.totalCents)}</td>
        </tr>
      </table>
      ${
        address.length
          ? `<p style="margin:20px 0 0;line-height:1.6;"><strong>Shipping to</strong><br />${address.join('<br />')}</p>`
          : ''
      }
      <p style="margin:24px 0 0;">
        <a href="${appUrl()}/orders?number=${ref}" style="background:#00a7b5;color:#000000;text-decoration:none;padding:12px 20px;border-radius:8px;font-weight:bold;display:inline-block;">Track your order</a>
      </p>
    `,
  )

  const text = [
    `Thanks, ${firstName(order)} — your order is confirmed.`,
    ``,
    `Order #${ref}`,
    ...itemLines,
    `Subtotal: ${usd(order.subtotalCents)}`,
    `Shipping: ${order.shippingCents === 0 ? 'Free' : usd(order.shippingCents)}`,
    `Total: ${usd(order.totalCents)}`,
    ...(address.length ? ['', 'Shipping to:', ...address] : []),
    ``,
    // Not /account: guests have no account, and this link has to work for them.
    `Track your order: ${appUrl()}/orders?number=${ref}`,
  ].join('\n')

  return deliver({
    to: order.email,
    subject: `Your ${BRAND.name} order #${ref} is confirmed`,
    html,
    text,
  })
}

export async function sendShippingNoticeEmail(order: OrderForEmail) {
  const ref = order.orderNumber
  const address = addressBlock(order)

  // Tracking is optional on purpose: an order must always be markable as
  // shipped even when the number is not to hand. Without it this reads exactly
  // as it did before.
  const number = order.trackingNumber?.trim() || null
  const carrier = carrierName(order.trackingCarrier)
  const url = trackingUrl(order.trackingCarrier, number)

  const trackingHtml = number
    ? `<p style="margin:0 0 16px;line-height:1.6;">
         <strong>Tracking${carrier ? ` (${carrier})` : ''}</strong><br />
         ${
           url
             ? `<a href="${url}" style="color:#00707a;">${number}</a>`
             : // No link for an unrecognised carrier — a link to the wrong
               // carrier's site reads as "your parcel is lost".
               number
         }
       </p>`
    : ''

  const html = layout(
    'Your order is on its way',
    `
      <p style="margin:0 0 16px;line-height:1.6;">
        Order <strong>#${ref}</strong> has shipped.
      </p>
      ${trackingHtml}
      ${
        address.length
          ? `<p style="margin:0 0 16px;line-height:1.6;"><strong>Shipping to</strong><br />${address.join('<br />')}</p>`
          : ''
      }
      <p style="margin:0;line-height:1.6;color:#5a6b83;">
        Apply 1 drop 3 times per day in each eye. Do not touch the tip of the
        bottle to any surface.
      </p>
    `,
  )

  const text = [
    `Your ${BRAND.name} order #${ref} has shipped.`,
    ...(number
      ? ['', `Tracking${carrier ? ` (${carrier})` : ''}: ${number}`, ...(url ? [url] : [])]
      : []),
    ...(address.length ? ['', 'Shipping to:', ...address] : []),
    '',
    'Apply 1 drop 3 times per day in each eye.',
  ].join('\n')

  return deliver({
    to: order.email,
    subject: `Your ${BRAND.name} order #${ref} has shipped`,
    html,
    text,
  })
}

/**
 * Tells the office an order needs packing.
 *
 * Internal, not customer-facing, so it is written to be *worked from*: it
 * carries everything needed to pick, pack and post without opening the admin
 * screen, and prints as a usable packing slip.
 *
 * Sent to every fulfilment address individually rather than as one message
 * with several recipients, so nobody can reply-all to a customer thread by
 * accident and no address is disclosed to the others.
 */
export async function sendNewOrderNotificationEmail(
  order: OrderForEmail,
  recipients: string[],
) {
  if (recipients.length === 0) {
    console.error(
      `[email] order ${order.orderNumber} is paid but no fulfilment recipient is configured. ` +
        `Set FULFILMENT_EMAILS (or ADMIN_EMAILS) — nobody has been told to ship it.`,
    )
    return { delivered: false as const }
  }

  const ref = order.orderNumber
  const address = addressBlock(order)
  const placed = order.createdAt
    ? order.createdAt.toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      })
    : null
  const units = order.items.reduce((sum, i) => sum + i.quantity, 0)

  const html = layout(
    `Pack order #${ref}`,
    `
      <p style="margin:0 0 16px;line-height:1.6;">
        <strong>${units} unit${units === 1 ? '' : 's'}</strong> to pack.
        ${placed ? `Placed ${placed}.` : ''}
      </p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #dfe6ef;">
        ${order.items
          .map(
            (i) => `<tr>
              <td style="padding:10px 0;border-bottom:1px solid #eef2f6;"><strong>${i.quantity} ×</strong> ${i.product.name}</td>
              <td style="padding:10px 0;border-bottom:1px solid #eef2f6;text-align:right;">${usd(i.unitPriceCents * i.quantity)}</td>
            </tr>`,
          )
          .join('')}
        <tr>
          <td style="padding:10px 0;font-weight:bold;">Order total</td>
          <td style="padding:10px 0;text-align:right;font-weight:bold;">${usd(order.totalCents)}</td>
        </tr>
      </table>
      <p style="margin:20px 0 0;line-height:1.6;">
        <strong>Ship to</strong><br />
        ${address.length ? address.join('<br />') : '<em>No address on this order</em>'}
        ${order.shippingCountry ? `<br />${order.shippingCountry}` : ''}
      </p>
      <p style="margin:16px 0 0;line-height:1.6;color:#5a6b83;">
        Customer: ${order.email}
      </p>
      <p style="margin:24px 0 0;">
        <a href="${appUrl()}/admin/orders" style="background:#00a7b5;color:#000000;text-decoration:none;padding:12px 20px;border-radius:8px;font-weight:bold;display:inline-block;">Open in admin</a>
      </p>
      <p style="margin:16px 0 0;line-height:1.6;color:#5a6b83;font-size:13px;">
        Add the tracking number when you mark it shipped — that is what the
        customer receives.
      </p>
    `,
  )

  const text = [
    `Pack order #${ref}`,
    ...(placed ? [`Placed: ${placed}`] : []),
    '',
    `${units} unit${units === 1 ? '' : 's'}:`,
    ...order.items.map((i) => `  ${i.quantity} × ${i.product.name}`),
    '',
    `Order total: ${usd(order.totalCents)}`,
    '',
    'Ship to:',
    ...(address.length ? address.map((l) => `  ${l}`) : ['  (no address on this order)']),
    ...(order.shippingCountry ? [`  ${order.shippingCountry}`] : []),
    '',
    `Customer: ${order.email}`,
    '',
    `Admin: ${appUrl()}/admin/orders`,
  ].join('\n')

  const results = await Promise.all(
    recipients.map((to) =>
      deliver({
        to,
        // The order number is in the subject so the office can search for it
        // when a customer calls.
        subject: `[${BRAND.name}] Pack order #${ref} — ${units} unit${units === 1 ? '' : 's'}`,
        html,
        text,
      }),
    ),
  )

  return { delivered: results.some((r) => r.delivered) }
}

export async function sendPasswordResetEmail(to: string, resetUrl: string) {
  const html = layout(
    'Reset your password',
    `
      <p style="margin:0 0 16px;line-height:1.6;">
        Someone asked to reset the password for this email address. This link
        works once and expires in 60 minutes.
      </p>
      <p style="margin:0 0 20px;">
        <a href="${resetUrl}" style="background:#00a7b5;color:#000000;text-decoration:none;padding:12px 20px;border-radius:8px;font-weight:bold;display:inline-block;">Reset password</a>
      </p>
      <p style="margin:0;line-height:1.6;color:#5a6b83;">
        If you didn't request this, you can ignore this email — your password
        won't change.
      </p>
    `,
  )

  const text = [
    'Reset your password',
    '',
    'This link works once and expires in 60 minutes:',
    resetUrl,
    '',
    "If you didn't request this, you can ignore this email.",
  ].join('\n')

  return deliver({ to, subject: `Reset your ${BRAND.name} password`, html, text })
}

/**
 * A six-digit code for signing in without a password. Sent under the same
 * limits as the reset link (lib/auth-mail-guard.ts).
 */
export async function sendSignInCodeEmail(to: string, code: string) {
  const html = layout(
    'Your sign-in code',
    `
      <p style="margin:0 0 16px;line-height:1.6;">
        Enter this code on the ${BRAND.name} sign-in page. It works once and
        expires in 10 minutes.
      </p>
      <p style="margin:0 0 20px;font-size:32px;font-weight:bold;letter-spacing:6px;">
        ${code}
      </p>
      <p style="margin:0;line-height:1.6;color:#5a6b83;">
        If you didn't ask for this, you can ignore this email. Nobody can sign
        in without the code.
      </p>
    `,
  )

  const text = [
    `Your ${BRAND.name} sign-in code: ${code}`,
    '',
    'It works once and expires in 10 minutes.',
    '',
    "If you didn't ask for this, you can ignore this email.",
  ].join('\n')

  return deliver({ to, subject: `${code} is your ${BRAND.name} sign-in code`, html, text })
}

/**
 * Internal: tells Phillip that a sign-up or sign-in email limit was reached.
 * Goes to the reply-to address (his work inbox), not every admin, so Ryan and
 * the doctors are not woken by it.
 */
export async function sendSecurityAlertEmail(detail: string, fallback: string[]) {
  const replyTo = replyToAddress()
  const recipients = replyTo ? [replyTo] : fallback.slice(0, 1)
  for (const to of recipients) await sendSecurityAlert(to, detail)
}

async function sendSecurityAlert(to: string, detail: string) {
  const html = layout(
    'A sign-up limit was reached',
    `
      <p style="margin:0 0 16px;line-height:1.6;">${detail}</p>
      <p style="margin:0;line-height:1.6;">
        This may be the signup bot from September. To close new accounts
        entirely, set ALLOW_REGISTRATION=0 in Vercel and redeploy. You'll get at
        most one of these every six hours.
      </p>
    `,
  )
  const text = [
    detail,
    '',
    'This may be the signup bot from September. To close new accounts entirely, set ALLOW_REGISTRATION=0 in Vercel and redeploy.',
  ].join('\n')
  return deliver({ to, subject: `${BRAND.name}: a sign-up limit was reached`, html, text })
}

/**
 * The staff invitation.
 *
 * **Separate from `sendPasswordResetEmail` because the words have to be
 * true.** A reset email says someone asked to reset *their* password and that
 * they can ignore it if they did not — neither of which fits a person who has
 * no account yet and is being handed one. Reusing it would have been three
 * lines cheaper and would have told the recipient something false about where
 * the mail came from.
 *
 * The link is the ordinary `/reset-password` page, because setting a first
 * password and replacing a forgotten one are the same operation. Only the
 * expiry differs: an invite is sent to someone who may not be at their desk,
 * so it lasts days rather than the hour a reset gets.
 *
 * `invitedBy` is named in the body on purpose. An unexpected email offering
 * account access to a company system is indistinguishable from phishing unless
 * it says who sent it.
 */
export async function sendStaffInviteEmail({
  to,
  setupUrl,
  invitedBy,
  expiresInHours,
}: {
  to: string
  setupUrl: string
  invitedBy: string
  expiresInHours: number
}) {
  const html = layout(
    `Set up your ${BRAND.name} admin access`,
    `
      <p style="margin:0 0 16px;line-height:1.6;">
        ${invitedBy} has given this email address access to the
        ${BRAND.name} admin area. Choose a password to finish setting it up —
        this link works once and expires in ${expiresInHours} hours.
      </p>
      <p style="margin:0 0 20px;">
        <a href="${setupUrl}" style="background:#00a7b5;color:#000000;text-decoration:none;padding:12px 20px;border-radius:8px;font-weight:bold;display:inline-block;">Choose a password</a>
      </p>
      <p style="margin:0;line-height:1.6;color:#5a6b83;">
        If you weren't expecting this, ignore this email — nothing is set up
        until a password is chosen. You can also reply to this message and ask.
      </p>
    `,
  )

  const text = [
    `Set up your ${BRAND.name} admin access`,
    '',
    `${invitedBy} has given this email address access to the ${BRAND.name} admin area.`,
    `Choose a password to finish. This link works once and expires in ${expiresInHours} hours:`,
    setupUrl,
    '',
    "If you weren't expecting this, ignore this email — nothing is set up until a password is chosen.",
  ].join('\n')

  return deliver({
    to,
    subject: `Set up your ${BRAND.name} admin access`,
    html,
    text,
  })
}

/**
 * The dry eye self-check result.
 *
 * **Deliberately the same words as the result screen.** Someone who has just
 * read their result and then receives a different account of it has been told
 * two things, and has no way to know which one Aurora stands behind. So the
 * band, the summary and the pattern all come from `lib/self-check.ts` — the
 * reviewed copy — rather than being written again here.
 *
 * ### Two shapes, and the difference matters
 *
 * When the safety check fired there is no score, and this email contains **no
 * product, no link to the shop, and nothing about relief**. That person told us
 * they have eye pain or a change in vision; following that with marketing is
 * the single worst thing this feature could do, and it is enforced here as
 * well as in the UI because a mail template is exactly the sort of place a
 * "helpful" product footer gets added later without anyone thinking about it.
 *
 * ### It carries no opt-out, and that is correct today
 *
 * Nobody is subscribing to anything. This is the result a person asked for,
 * sent once, which makes it transactional — and an unsubscribe link on a
 * one-off reply invites people to opt out of a list that does not exist.
 *
 * **That changes the day anything else is sent to these addresses.** A second,
 * unrequested email is marketing, and marketing needs a working opt-out and a
 * signup that said so at the time. The consent for that has to be collected at
 * the gate, not assumed afterwards from an address given for a different
 * purpose.
 */
export async function sendSelfCheckResultEmail(
  to: string,
  result: SelfCheckResult,
) {
  const base = appUrl()

  if (result.safety) {
    const html = layout(
      SAFETY_TITLE,
      `
      <p style="margin:0 0 16px;line-height:1.6;">${SAFETY_BODY}</p>
      <p style="margin:0;line-height:1.6;color:#5a6b83;">
        Keep this email if it helps — the symptoms you reported are worth
        mentioning to whoever you see.
      </p>
    `,
    )

    const text = [
      SAFETY_TITLE,
      '',
      SAFETY_BODY,
      '',
      'Keep this email if it helps — the symptoms you reported are worth mentioning to whoever you see.',
    ].join('\n')

    return deliver({
      to,
      subject: `Your ${BRAND.name} self-check — please see a doctor`,
      html,
      text,
    })
  }

  const html = layout(
    'Your dry eye self-check',
    `
      <p style="margin:0 0 6px;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#5a6b83;">
        Your score &middot; ${result.score} of ${MAX_SCORE}
      </p>
      <p style="margin:0 0 6px;font-size:22px;font-weight:bold;">${result.band.title}</p>
      <p style="margin:0 0 20px;line-height:1.6;">${result.band.summary}</p>

      <div style="border-left:3px solid #00a7b5;background:#eef8f9;padding:14px 16px;margin:0 0 22px;line-height:1.6;">
        ${result.pattern}
      </div>

      <p style="margin:0 0 20px;line-height:1.6;color:#5a6b83;">
        ${DISCLAIMER}
      </p>

      <p style="margin:0 0 22px;">
        <a href="${base}/#science" style="background:#00a7b5;color:#000000;text-decoration:none;padding:12px 20px;border-radius:8px;font-weight:bold;display:inline-block;">See how ${BRAND.name} works</a>
      </p>
    `,
  )

  const text = [
    'Your dry eye self-check',
    '',
    `Your score: ${result.score} of ${MAX_SCORE}`,
    result.band.title,
    result.band.summary,
    '',
    result.pattern,
    '',
    DISCLAIMER,
    '',
    `See how ${BRAND.name} works: ${base}/#science`,
  ].join('\n')

  return deliver({
    to,
    subject: `Your ${BRAND.name} dry eye self-check result`,
    html,
    text,
  })
}

/**
 * The abandoned-cart email.
 *
 * Sent once, to someone who filled in their address and never completed
 * payment. **They did not sign up for anything** — they gave an address to buy
 * something — so this is deliberately a single, plain follow-up about that
 * specific order and nothing else.
 *
 * Four things it does not do, each on purpose:
 *
 *  - **No discount.** There is no discount system (§30), and inventing one
 *    here would train buyers to abandon carts on purpose.
 *  - **No urgency.** No countdown, no "your cart expires". The cart does not
 *    expire, and saying so would be untrue.
 *  - **No claim about the product.** This is marketing for an FDA-regulated
 *    OTC drug, so it says nothing the Drug Facts panel does not support. It
 *    talks about the order, not about what the drops do.
 *  - **Nothing about the reader's eyes.** A draft closed with "we're here to
 *    help with your dry eyes", which asserts the recipient *has* the condition
 *    — they may be buying for a spouse, or preventatively — and casts Aurora
 *    as helping with it, which drifts toward a treatment claim. It is also the
 *    construction flagged for Meta advertising (§15): possession attaches a
 *    condition to the viewer. "We're glad to help" keeps the warmth and stays
 *    about the order.
 *
 * Written in the company's voice, not one person's, at Phillip's direction on
 * 2026-09-30 — "let us know", never "tell me".
 *
 * It offers a way out, because a second unrequested email would be marketing
 * and this is the only one there will be.
 */
export async function sendAbandonedCartEmail(order: {
  email: string
  orderNumber: string
  shippingName: string | null
  totalCents: number
}) {
  const base = appUrl()
  const firstName = (order.shippingName ?? '').trim().split(/\s+/)[0] || null
  const greeting = firstName ? `Hi ${firstName},` : 'Hi,'
  const total = `$${(order.totalCents / 100).toFixed(2)}`
  // Restores the order into the cart, which is what makes "waiting for you"
  // true on any device rather than only the one they shopped on.
  //
  // Tagged from 2026-11-21 (Phillip: "Yes, you can add the tag"), after the
  // first sale this email recovered (Q-RX4K7PP7) could only be traced to it by
  // matching visit times. The tags are captured on /cart/resume before it
  // forwards to /cart, carried in sessionStorage, and written onto the order
  // at checkout, so a recovered sale reads "email / abandoned-cart" in the
  // admin and the campaign export. They label our own email, not the person.
  const resumeUrl =
    `${base}/cart/resume?o=${encodeURIComponent(order.orderNumber)}` +
    '&utm_source=quell&utm_medium=email&utm_campaign=abandoned-cart&utm_content=reminder-1'

  const html = layout(
    'Your cart is waiting for you',
    `
      <p style="margin:0 0 16px;line-height:1.6;">${greeting}</p>
      <p style="margin:0 0 16px;line-height:1.6;">
        You were shopping for ${BRAND.trademark} and didn’t complete checkout.
        Nothing was charged, and your cart has been saved so you can pick up
        where you left off.
      </p>
      <p style="margin:0 0 20px;line-height:1.6;">
        If you’ve changed your mind, that’s no trouble at all. If something went
        wrong on our end, reply to this email and let us know — we’re glad to
        help.
      </p>
      <p style="margin:0 0 22px;">
        <a href="${resumeUrl}" style="background:#00a7b5;color:#000000;text-decoration:none;padding:12px 20px;border-radius:8px;font-weight:bold;display:inline-block;">Return to your cart (${total})</a>
      </p>
      <p style="margin:0;line-height:1.6;color:#5a6b83;font-size:13px;">
        Order ${order.orderNumber}. We’ll send one more reminder in a few days, and that’s all.
      </p>
    `,
  )

  const text = [
    greeting,
    '',
    `You were shopping for ${BRAND.trademark} and didn't complete checkout. Nothing was charged, and your cart has been saved so you can pick up where you left off.`,
    '',
    "If you've changed your mind, that's no trouble at all. If something went wrong on our end, reply to this email and let us know — we're glad to help.",
    '',
    `Return to your cart (${total}): ${resumeUrl}`,
    '',
    `Order ${order.orderNumber}. We'll send one more reminder in a few days, and that's all.`,
  ].join('\n')

  return deliver({
    to: order.email,
    subject: `Your ${BRAND.name} cart is waiting for you`,
    html,
    text,
  })
}

/**
 * The second and last abandoned-cart reminder, about three days after the
 * first (Phillip, 2026-11-21). The rules for who gets it are in
 * `shouldSendFollowUp`.
 *
 * Same constraints as the first: no discount, no urgency, nothing about the
 * product or the reader's eyes. Shorter, and it says it is the last one, which
 * is true: the rules allow two per order and no more.
 */
export async function sendAbandonedCartFollowUpEmail(order: {
  email: string
  orderNumber: string
  shippingName: string | null
  totalCents: number
}) {
  const base = appUrl()
  const firstName = (order.shippingName ?? '').trim().split(/\s+/)[0] || null
  const greeting = firstName ? `Hi ${firstName},` : 'Hi,'
  const total = `$${(order.totalCents / 100).toFixed(2)}`
  const resumeUrl =
    `${base}/cart/resume?o=${encodeURIComponent(order.orderNumber)}` +
    '&utm_source=quell&utm_medium=email&utm_campaign=abandoned-cart&utm_content=reminder-2'

  const html = layout(
    'Your cart is still saved',
    `
      <p style="margin:0 0 16px;line-height:1.6;">${greeting}</p>
      <p style="margin:0 0 16px;line-height:1.6;">
        A quick note that your ${BRAND.trademark} cart from a few days ago is
        still saved. Nothing has been charged.
      </p>
      <p style="margin:0 0 20px;line-height:1.6;">
        If you’ve decided against it, there’s nothing you need to do. If
        something got in the way, reply to this email and let us know. We’re
        glad to help.
      </p>
      <p style="margin:0 0 22px;">
        <a href="${resumeUrl}" style="background:#00a7b5;color:#000000;text-decoration:none;padding:12px 20px;border-radius:8px;font-weight:bold;display:inline-block;">Return to your cart (${total})</a>
      </p>
      <p style="margin:0;line-height:1.6;color:#5a6b83;font-size:13px;">
        Order ${order.orderNumber}. This is our last reminder about it.
      </p>
    `,
  )

  const text = [
    greeting,
    '',
    `A quick note that your ${BRAND.trademark} cart from a few days ago is still saved. Nothing has been charged.`,
    '',
    "If you've decided against it, there's nothing you need to do. If something got in the way, reply to this email and let us know. We're glad to help.",
    '',
    `Return to your cart (${total}): ${resumeUrl}`,
    '',
    `Order ${order.orderNumber}. This is our last reminder about it.`,
  ].join('\n')

  return deliver({
    to: order.email,
    subject: `Your ${BRAND.name} cart is still saved`,
    html,
    text,
  })
}

/**
 * The reorder reminder.
 *
 * Sent once, to a customer whose bottles are estimated to have run out.
 *
 * ### It asks, it does not announce
 *
 * The timing is an estimate — people dose below the label, share a bottle, or
 * stop altogether. "You're running low" would be confidently wrong about
 * someone's life often enough to teach them to ignore the next one, so the
 * copy asks *if* they are.
 *
 * ### What it deliberately omits
 *
 *  - **No claim about the product.** Marketing for an FDA-regulated OTC drug.
 *    It talks about the bottle running out, never about what the drops do, and
 *    nothing here touches the withheld redness claim.
 *  - **Nothing about the reader's eyes or their condition.** Same reasoning as
 *    the abandoned-cart email: asserting that someone has dry eye attaches a
 *    condition to them and edges toward a treatment claim.
 *  - **No discount.** There is no discount system, and one here would teach
 *    customers to wait for the reminder rather than reorder when they need to.
 *
 * It invites a reply, which is the genuinely valuable part: "I stopped because
 * it stung" is worth far more than the reorder.
 */
export async function sendReorderReminderEmail(order: {
  email: string
  orderNumber: string
  shippingName: string | null
  createdAt: Date
  /** Bottles on the order, so the wording matches what they actually bought. */
  quantity: number
}) {
  const base = appUrl()
  const firstName = (order.shippingName ?? '').trim().split(/\s+/)[0] || null
  const greeting = firstName ? `Hi ${firstName},` : 'Hi,'
  const ordered = order.createdAt.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
  // Someone who bought two being told about "that bottle" is a small wrongness
  // that costs nothing to avoid and quietly undermines the rest of the note.
  const bottles = order.quantity > 1 ? 'those bottles' : 'that bottle'

  const html = layout(
    'Running low?',
    `
      <p style="margin:0 0 16px;line-height:1.6;">${greeting}</p>
      <p style="margin:0 0 16px;line-height:1.6;">
        You ordered ${BRAND.trademark} on ${ordered}. If you're getting near the
        end of ${bottles}, you can reorder in a couple of clicks.
      </p>
      <p style="margin:0 0 22px;">
        <a href="${base}/#buy" style="background:#00a7b5;color:#000000;text-decoration:none;padding:12px 20px;border-radius:8px;font-weight:bold;display:inline-block;">Reorder ${BRAND.name}</a>
      </p>
      <p style="margin:0 0 20px;line-height:1.6;">
        If you've stopped using it, that's no trouble at all — and if something
        wasn't right, reply to this email and let us know. We're glad to help.
      </p>
      <p style="margin:0;line-height:1.6;color:#5a6b83;font-size:13px;">
        Order ${order.orderNumber}. This is the only reminder we'll send.
      </p>
    `,
  )

  const text = [
    greeting,
    '',
    `You ordered ${BRAND.trademark} on ${ordered}. If you're getting near the end of ${bottles}, you can reorder in a couple of clicks.`,
    '',
    `Reorder ${BRAND.name}: ${base}/#buy`,
    '',
    "If you've stopped using it, that's no trouble at all — and if something wasn't right, reply to this email and let us know. We're glad to help.",
    '',
    `Order ${order.orderNumber}. This is the only reminder we'll send.`,
  ].join('\n')

  return deliver({
    to: order.email,
    subject: `Running low on ${BRAND.name}?`,
    html,
    text,
  })
}
