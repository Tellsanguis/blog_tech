// Vérifie le site construit (build/) dans un vrai navigateur, avant publication. usage : npm run build && npm test
import {spawn} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {chromium} from 'playwright-core';

const BASE = 'http://localhost:3111';
const article = readFileSync('build/sitemap.xml', 'utf8').match(/\/blog\/(?!archive|authors|page|tags)[a-z0-9-]+/)[0];
const PAGES = ['/', '/docs/homelab-actuel/traefik', '/blog', article, '/tags', '/veille', '/en/', `/en${article}`];
const MERMAID = '/blog/dockhand-interface-docker-git';

const serveur = spawn('npx', ['docusaurus', 'serve', '--port', '3111', '--no-open'], {stdio: 'ignore', detached: true});
let navigateur;
const echecs = [];
try {
  for (let i = 0; ; i++) {
    if (await fetch(BASE).then((r) => r.ok, () => false)) break;
    if (i > 60) throw new Error('le site ne démarre pas');
    await new Promise((r) => setTimeout(r, 500));
  }
  navigateur = await chromium.launch(process.env.CHROME ? {executablePath: process.env.CHROME} : {channel: 'chrome'});
  const page = await navigateur.newPage();
  // Seul le site est testé : une image ou un service extérieur en panne ne doit pas bloquer
  await page.route((u) => u.origin !== BASE, (r) => r.abort());
  let url;
  page.on('pageerror', (e) => echecs.push(`${url} : erreur JavaScript, ${e.message}`));
  page.on('response', (r) => { if (r.status() >= 400) echecs.push(`${url} : ${r.status()} sur ${r.url()}`); });
  const voir = async (chemin, selecteur) => {
    url = chemin;
    await page.goto(BASE + chemin, {waitUntil: 'load'});
    await page.locator(selecteur).first().waitFor({timeout: 15000}).catch(() => echecs.push(`${chemin} : « ${selecteur} » absent`));
  };
  for (const p of PAGES) await voir(p, 'h1, h2');
  await voir(MERMAID, '.docusaurus-mermaid-container svg');
  await voir('/search?q=proxmox', 'article h2');
} catch (e) {
  echecs.push(e.message);
} finally {
  await navigateur?.close();
  process.kill(-serveur.pid);
}
console.log(echecs.length ? `ÉCHEC\n${echecs.join('\n')}` : `${PAGES.length + 2} pages vérifiées`);
process.exit(echecs.length ? 1 : 0);
