// Splits a list into pieces of at most `size` items.
export const chunk = (list, size) => {
  if (!(size >= 1)) throw new RangeError("size must be at least 1"); // negated so NaN is rejected too
  return Array.from({ length: Math.ceil(list.length / size) }, (_, i) => list.slice(i * size, (i + 1) * size));
};
