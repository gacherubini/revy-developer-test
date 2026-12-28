// Keeps a number between min and max.
export const clamp = (value, min, max) => {
  if (min > max) throw new RangeError("min must not be greater than max");
  return Math.min(Math.max(value, min), max);
};
