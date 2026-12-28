// Groups objects by the value of a key, in a Map.
export const groupBy = (list, key) => Map.groupBy(list, (item) => item[key]);
