/** Text and background pairs that must reach 7:1 in both themes. */
export const readable = [
  ["ink", "page"],
  ["ink", "surface"],
  ["ink", "tint"],
  ["muted", "page"],
  ["muted", "surface"],
  ["link", "page"],
  ["link", "surface"],
  ["link", "tint"],
  ["on-action", "action"],
  ["danger", "page"],
  ["danger", "danger-tint"],
  ["ok", "page"],
];

const light = (hex) => {
  const [r, g, b] = hex
    .match(/\w\w/g)
    .map((part) => parseInt(part, 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export function contrast(a, b) {
  const [high, low] = [light(a), light(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
}
