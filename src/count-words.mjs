// Counts words separated by any whitespace.
// Example: countWords("hello  world\n") gives 2
// Since: 1.0
export const countWords = (text) => {
  if (typeof text !== "string") throw new TypeError("countWords expects a string");
  return text.split(/\s+/).filter(Boolean).length;
};
