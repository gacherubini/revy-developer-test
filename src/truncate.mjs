// Cuts text to at most max characters, ending with "…" only when something was cut.
// ponytail: counts UTF-16 units, so a cut can split an emoji; use Intl.Segmenter if that matters.
export const truncate = (text, max) => {
  if (text.length <= max) return text;
  return max < 1 ? "" : text.slice(0, max - 1) + "…";
};
