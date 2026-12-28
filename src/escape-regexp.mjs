// Node 20 has no RegExp.escape; drop the fallback when CI stops testing it.
const fallback = (text) => text.replace(/[\\^$.*+?()[\]{}|/]/g, "\\$&").replace(/-/g, "\\x2d");

export const escapeRegExp = (text) => (RegExp.escape ? RegExp.escape(text) : fallback(text));
