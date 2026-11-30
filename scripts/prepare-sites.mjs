import { appendFile, copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const status = JSON.parse(await readFile(new URL('apps/portfolio/src/lib/site-status.json', root), 'utf8'));
const outputs = [];

// The paused page uses the same Lab Notebook look as the three sites.
// It is a single self-contained file, plus the two typefaces copied next to it.
const fonts = [
	['node_modules/@fontsource/architects-daughter/files/architects-daughter-latin-400-normal.woff2', 'architects-daughter.woff2'],
	['node_modules/@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2', 'atkinson-hyperlegible-next.woff2']
];
const favicon =
	"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Crect width='128' height='128' rx='10' fill='%231f3f9a'/%3E%3Cpath d='M36 36 L64 76 L64 96 M92 36 L64 76' stroke='%23fdfdfb' stroke-width='14' stroke-linecap='round' stroke-linejoin='round' fill='none'/%3E%3C/svg%3E";

for (const [site, title, book] of [['wiki', 'Wiki', 3], ['blog', 'Blog', 2]]) {
	if (typeof status[site] !== 'boolean') throw new Error(`Missing availability setting for ${site}`);
	const enabled = status[site];
	const directory = enabled ? `apps/${site}/dist` : `build/paused/${site}`;
	outputs.push(`${site}_enabled=${enabled}`, `${site}_dir=${directory}`);
	if (enabled) continue;

	const destination = new URL(`${directory}/`, root);
	await mkdir(new URL('fonts/', destination), { recursive: true });
	const html = `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>${title} — temporairement en pause | Younes Aboudrar</title>
  <link rel="icon" href="${favicon}">
  <style>
    @font-face { font-family: 'Architects Daughter'; font-display: swap; src: url(/fonts/architects-daughter.woff2) format('woff2'); }
    @font-face { font-family: 'Atkinson Hyperlegible Next'; font-weight: 200 800; font-display: swap; src: url(/fonts/atkinson-hyperlegible-next.woff2) format('woff2'); }
    :root {
      color-scheme: light dark;
      --paper: #fdfdfb; --card: #ffffff; --grid: #e2eaf2; --grid-strong: #cbd9e7;
      --ink: #1e1f22; --ink-2: #46494e; --ink-3: #5f6267; --pen: #1f3f9a; --red: #c23a2c; --marker: #ffe88a;
      --hand: 'Architects Daughter', 'Segoe Print', 'Bradley Hand', cursive;
    }
    @media (prefers-color-scheme: dark) {
      :root {
        --paper: #16181b; --card: #1f2226; --grid: #202429; --grid-strong: #2a3036;
        --ink: #e7e5df; --ink-2: #bab8b2; --ink-3: #9d9b95; --pen: #a3bcff; --red: #ff8e80; --marker: #5a4c10;
      }
    }
    body {
      margin: 0; min-height: 100vh; display: grid; place-items: center;
      color: var(--ink); font-family: 'Atkinson Hyperlegible Next', system-ui, sans-serif; line-height: 1.6;
      background-color: var(--paper);
      background-image: linear-gradient(var(--grid-strong) 1px, transparent 1px), linear-gradient(90deg, var(--grid-strong) 1px, transparent 1px), linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px);
      background-size: 100px 100px, 100px 100px, 20px 20px, 20px 20px;
    }
    main { box-sizing: border-box; width: min(38rem, 100%); padding: 2.5rem 1.25rem; }
    dl { display: flex; flex-wrap: wrap; gap: 0.6rem 1.5rem; margin: 0 0 2.5rem; }
    dl div { flex: 1 1 auto; display: flex; align-items: flex-end; gap: 0.6rem; padding-bottom: 2px; border-bottom: 1.5px solid var(--ink-3); }
    dt { padding-bottom: 0.2rem; font-size: 0.75rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink-3); }
    dd { margin: 0; font-family: var(--hand); font-size: 1.25rem; line-height: 1.25; color: var(--pen); }
    h1 { margin: 0; font-family: var(--hand); font-size: clamp(2.1rem, 7vw, 3rem); font-weight: 400; line-height: 1.12; color: var(--pen); }
    p { margin: 1rem 0 0; font-size: 1.05rem; color: var(--ink-2); }
    a {
      display: inline-flex; align-items: center; min-height: 3.1rem; margin-top: 1.9rem; padding: 0 1.5rem;
      border: 2px solid var(--pen); border-radius: 255px 18px 225px 18px / 18px 225px 18px 255px;
      background: var(--card); color: var(--pen); font-weight: 700; text-decoration: none;
    }
    a:hover { background: var(--marker); color: var(--ink); }
    a:focus-visible { outline: 2px solid var(--red); outline-offset: 3px; }
  </style>
</head>
<body>
  <main>
    <dl>
      <div><dt>Rubrique</dt><dd>${title}</dd></div>
      <div><dt>Carnet n°</dt><dd>${book}</dd></div>
      <div><dt>État</dt><dd>en pause</dd></div>
    </dl>
    <h1>Site temporairement en pause</h1>
    <p>Ce site est temporairement indisponible. Retrouvez mon parcours et mes projets sur mon portfolio.</p>
    <p lang="en">This site is temporarily paused. You can find my background and projects on my portfolio.</p>
    <a href="https://younes.aboudrar.dev">Accéder au portfolio / Visit my portfolio</a>
  </main>
</body>
</html>
`;
	await Promise.all([
		writeFile(new URL('index.html', destination), html),
		writeFile(new URL('404.html', destination), html),
		writeFile(new URL('robots.txt', destination), 'User-agent: *\nDisallow: /\n'),
		// Without the font files the page still works: it falls back to system fonts.
		...fonts.map(([source, name]) =>
			copyFile(new URL(source, root), new URL(`fonts/${name}`, destination)).catch((error) =>
				console.warn(`${title}: font ${name} not copied (${error.code})`)
			)
		)
	]);
	console.log(`${title}: paused page prepared in ${fileURLToPath(destination)}`);
}

if (process.env.GITHUB_OUTPUT) {
	await appendFile(process.env.GITHUB_OUTPUT, outputs.join('\n') + '\n');
}
