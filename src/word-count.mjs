// Counts the words in a text, separated by any whitespace.
// Example: wordCount("  one  two ") gives 2
// Since: 1.0
export const wordCount = (text) => text.match(/\S+/g)?.length ?? 0;
