// Since: 1.0
// Example: repeatText("ab", 3) gives "ab ab ab"
export const repeatText = (text, times) => {
  if (!Number.isInteger(times) || times < 1) throw new RangeError("times must be an integer >= 1");
  return Array(times).fill(text).join(" ");
};
