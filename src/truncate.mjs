// Shortens text to at most max characters, ending with "…" only when it was cut.
// Example: truncate("abcdef", 4) gives "abc…"
export const truncate = (text, max) => {
  if (text.length <= max) return text;
  return max > 0 ? text.slice(0, max - 1) + "…" : "";
};
