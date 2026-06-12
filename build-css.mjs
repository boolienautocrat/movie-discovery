import fs from 'fs';
import { compile } from 'tailwindcss';

const css = fs.readFileSync('./src/index.css', 'utf8');
const result = compile(css, {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  config: './tailwind.config.js',
});

fs.writeFileSync('./dist/output.css', result.css);
console.log('✅ Compiled CSS written to dist/output.css');