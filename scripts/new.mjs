// Starts a new post, project or workshop item from the command line.
//   npm run new workshop "My Thing" [-- --toy]
import { existsSync, writeFileSync } from 'node:fs';

const args = process.argv.slice(2);
const toy = args.includes('--toy');
const [type, ...words] = args.filter((a) => a !== '--toy');
const name = words.join(' ').trim();
const folders = { post: 'blog', project: 'projects', workshop: 'workshop' };
const slug = name.normalize('NFKD').toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/[\s-]+/g, '-');

if (!Object.hasOwn(folders, type ?? '') || !slug || (toy && type !== 'workshop')) {
  console.error('Usage: npm run new <post|project|workshop> "Name"   (workshop also takes: -- --toy)');
  process.exit(1);
}

const now = new Date();
const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
const title = JSON.stringify(name);
const part = 'Toy' + slug.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join('');

const templates = {
  post: `---\ntitle: ${title}\ndate: ${today}\nsummary: One line for the list.\ndraft: true\n---\n\nWrite here.\n`,
  project: `---\nname: ${title}\ntagline: One line under the title.\nstatus: in progress\nstack: []\nbuilt: One sentence on what it is.\nsolved: One sentence on what was hard.\nlearned: One sentence on what stuck.\nlinks: []\nimages: []\nhidden: true\n---\n\nThe longer story.\n`,
  workshop: `---\nname: ${title}\ntagline: One line for the tag.\nkind: ${toy ? 'toy' : 'experiment'}\nstatus: ${toy ? 'playable' : 'tinkering'}\ndate: ${today}\nstack: []\nlinks: []\n${toy ? `toy: ${part}\n` : ''}hidden: true\n---\n\nWhat it is and why it exists.\n`,
};

const files = { [`src/content/${folders[type]}/${slug}.md`]: templates[type] };
if (toy) {
  files[`src/components/toys/${part}.astro`] = `---\nimport script from './${slug}.js?url&no-inline';\n---\n\n<div data-toy="${slug}">\n  <button type="button">Press me</button>\n  <p role="status"></p>\n</div>\n<script is:inline type="module" src={script}></script>\n\n<style>\n  button { min-height: 2.75rem; padding: 0.5rem 1rem; font: inherit; }\n</style>\n`;
  files[`src/components/toys/${slug}.js`] = `const root = document.querySelector('[data-toy="${slug}"]');\nlet presses = 0;\nroot.querySelector('button').addEventListener('click', () => {\n  presses += 1;\n  root.querySelector('[role=status]').textContent = \`Pressed \${presses}\`;\n});\n`;
}

const taken = Object.keys(files).filter((f) => existsSync(f));
if (taken.length) {
  console.error(`Already exists, nothing written: ${taken.join(', ')}`);
  process.exit(1);
}
for (const [file, text] of Object.entries(files)) {
  writeFileSync(file, text);
  console.log(`Made ${file}`);
}
console.log(`It stays off the site until you remove the "${type === 'post' ? 'draft' : 'hidden'}: true" line.`);
