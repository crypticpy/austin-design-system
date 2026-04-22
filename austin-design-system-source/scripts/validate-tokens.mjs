import fs from 'node:fs';

const tokenPath = new URL('../tokens/austin.tokens.json', import.meta.url);
const tokens = JSON.parse(fs.readFileSync(tokenPath, 'utf8'));

const required = new Map([
  ['color.official.logo-blue', '#44499C'],
  ['color.official.logo-green', '#009F4D'],
  ['color.official.faded-white', '#F7F6F5'],
  ['color.supporting.compliant-green', '#008743'],
  ['color.supporting.dark-blue', '#22254E'],
  ['color.supporting.dark-green', '#005027'],
  ['color.supporting.light-blue', '#DCF2FD'],
  ['color.supporting.light-green', '#DFF0E3'],
]);

function get(path) {
  return path.split('.').reduce((acc, key) => acc?.[key], tokens);
}

const errors = [];
for (const [path, expected] of required.entries()) {
  const token = get(path);
  if (!token) {
    errors.push(`Missing token: ${path}`);
    continue;
  }
  if (token.$value.toUpperCase() !== expected.toUpperCase()) {
    errors.push(`Wrong value for ${path}: expected ${expected}, got ${token.$value}`);
  }
}

const allHex = [];
function walk(node, path = []) {
  if (node && typeof node === 'object') {
    if (node.$type === 'color') {
      allHex.push([path.join('.'), node.$value]);
    }
    for (const [key, value] of Object.entries(node)) {
      if (!key.startsWith('$')) walk(value, [...path, key]);
    }
  }
}
walk(tokens);

for (const [path, value] of allHex) {
  if (!/^#[0-9A-Fa-f]{6}$/.test(value)) {
    errors.push(`Invalid hex at ${path}: ${value}`);
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log(`Validated ${allHex.length} Austin color tokens.`);
