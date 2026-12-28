// Drops repeated items, keeping first-seen order.
export const unique = (list) => [...new Set(list)];
