// First letter of the first and last words, uppercased. A single word gives one letter.
export const initials = (name) => {
  const words = name.split(/\s+/).filter(Boolean);
  const ends = words.length > 1 ? [words[0], words.at(-1)] : words;
  return ends.map((word) => word[0]).join("").toUpperCase();
};
