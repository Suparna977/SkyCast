export function getFormattedDate() {
  const today = new Date();

  return today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}