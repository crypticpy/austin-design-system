import fs from 'node:fs';

const tokens = JSON.parse(fs.readFileSync(new URL('../tokens/austin.tokens.json', import.meta.url), 'utf8'));

function srgbChannel(value) {
  const c = value / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function luminance(hex) {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return 0.2126 * srgbChannel(r) + 0.7152 * srgbChannel(g) + 0.0722 * srgbChannel(b);
}

function contrast(a, b) {
  const values = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

function status(ratio) {
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  if (ratio >= 3) return 'large-only';
  return 'fail';
}

const rows = [];
for (const category of Object.values(tokens.color)) {
  for (const token of Object.values(category)) {
    const name = token.$extensions?.name ?? 'Unknown';
    const hex = token.$value;
    const onWhite = contrast(hex, '#FFFFFF');
    const onBlack = contrast(hex, '#000000');
    const onFadedWhite = contrast(hex, '#F7F6F5');
    rows.push({ name, hex, onWhite, onFadedWhite, onBlack });
  }
}

console.table(rows.map((row) => ({
  color: row.name,
  hex: row.hex,
  'on white': `${row.onWhite.toFixed(2)} ${status(row.onWhite)}`,
  'on faded white': `${row.onFadedWhite.toFixed(2)} ${status(row.onFadedWhite)}`,
  'on black': `${row.onBlack.toFixed(2)} ${status(row.onBlack)}`,
})));

const primary = rows.find((row) => row.name === 'Logo Blue');
const green = rows.find((row) => row.name === 'Logo Green');
const compliantGreen = rows.find((row) => row.name === 'Compliant Green');

if (primary && contrast(primary.hex, '#FFFFFF') < 4.5) {
  throw new Error('Logo Blue with white text must pass AA.');
}
if (green && contrast(green.hex, '#FFFFFF') >= 4.5) {
  console.warn('Logo Green now passes AA with white; update docs if palette changed.');
}
if (compliantGreen && contrast(compliantGreen.hex, '#FFFFFF') < 4.5) {
  throw new Error('Compliant Green with white text must pass AA.');
}
