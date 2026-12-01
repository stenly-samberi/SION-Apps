export const Truncate = (text, maxLength = 90) => {
  if (!text) return "";

  return text.length > maxLength
    ? text.slice(0, maxLength).trimEnd() + "..."
    : text;
};
