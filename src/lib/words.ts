const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"]
/** 5 → "five" for counts inside sentences (numerals stay for labels and stats). */
export function countWord(n: number) {
  return NUMBER_WORDS[n] ?? String(n)
}
