/**
 * Joins non-empty class name strings into a single attribute value.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}
