// Trim, collapse each run of whitespace into one space, then capitalize the first letter of each word and lowercase the rest.
export const titleCase = (text) =>
  text
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
