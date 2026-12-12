/**
 * Small-number words.
 *
 * ── Why this exists ──────────────────────────────────────────────────────
 *
 * The site counts the same lists out loud in nine places: an H1, a section
 * heading, an OG image alt, a schema description, a hire lede. Every one of
 * them carried the word as prose, and every one of them said "nine" while
 * the list behind it held eleven. The count had been right once; two
 * technology pages were added and nothing that printed the number knew.
 *
 * So nothing prints a count as a literal any more. The caller passes the
 * length of the array it is describing and gets the word, which means the
 * only way to make the page lie about how many things are on it is to
 * delete the array.
 *
 * Words rather than digits because these are sentences. "11 technologies."
 * as an H1 is a specification sheet; the house style spells a small number
 * out, and the table stops at twenty because past that a headline should be
 * using a digit anyway.
 */
const WORDS = [
  'zero',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
  'thirteen',
  'fourteen',
  'fifteen',
  'sixteen',
  'seventeen',
  'eighteen',
  'nineteen',
  'twenty',
] as const;

/** `11` to `'eleven'`. Falls back to the digits past twenty. */
export function numberWord(n: number): string {
  return WORDS[n] ?? String(n);
}

/** `11` to `'Eleven'`, for the start of a sentence or a headline. */
export function NumberWord(n: number): string {
  const w = numberWord(n);
  return w.charAt(0).toUpperCase() + w.slice(1);
}
