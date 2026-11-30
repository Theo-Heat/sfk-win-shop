// Lowercase, turn each run of characters other than a-z and 0-9 into one dash, trim dashes at the ends.
export const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
