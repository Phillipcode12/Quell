/**
 * Where to go after signing in, from a `?next=` value, or `/account`.
 *
 * Only same-site paths. "//evil.com" and "/\evil.com" are both rejected:
 * browsers read a backslash as a slash, so the second is also another site.
 */
export function safeNextPath(next: string | null | undefined): string {
  if (!next || !next.startsWith('/')) return '/account'
  if (next.startsWith('//') || next.includes('\\')) return '/account'
  // Control characters (tabs, newlines) are stripped by URL parsers and can
  // turn "/\t/evil.com" into "//evil.com".
  if (/[\u0000-\u001f\u007f]/.test(next)) return '/account'
  return next
}
