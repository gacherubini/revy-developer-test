// Counts the words in a text, separated by any whitespace.
export const wordCount = (text) => (text.match(/\S+/g) ?? []).length;
