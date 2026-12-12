// Met à jour les fichiers mensuels depuis les CSV publics de ninjascores.com.
// Lancé le 2 de chaque mois par .github/workflows/maj.yml (et à la main : node scripts/maj.mjs).
// Seuls les mois TERMINÉS sont publiés ; chaque passage les réécrit (un match réglé en retard y entre).
import { writeFileSync, readFileSync, mkdirSync, existsSync } from 'node:fs';

const SOURCES = [
  { sport: 'foot', url: 'https://ninjascores.com/bilan-pronostics.csv', colCote: 5, colRes: 8 },
  { sport: 'tennis', url: 'https://ninjascores.com/bilan-pronostics-tennis.csv', colCote: 6, colRes: 9 },
];
const moisCourant = new Date().toISOString().slice(0, 7);

function cellules(ligne) {
  const out = []; let cur = '', q = false;
  for (let i = 0; i < ligne.length; i++) {
    const ch = ligne[i];
    if (q) { if (ch === '"' && ligne[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') q = false; else cur += ch; }
    else if (ch === '"') q = true; else if (ch === ';') { out.push(cur); cur = ''; } else cur += ch;
  }
  out.push(cur); return out;
}

const resume = {};
for (const s of SOURCES) {
  const r = await fetch(s.url + '?v=' + Date.now());
  if (!r.ok) throw new Error(s.url + ' HTTP ' + r.status);
  const texte = (await r.text()).replace(/^﻿/, '');
  const [tete, ...lignes] = texte.split('\n').filter((l) => l.trim());
  const parMois = new Map();
  for (const l of lignes) {
    const m = l.slice(0, 7);
    if (!/^\d{4}-\d{2}$/.test(m) || m >= moisCourant) continue;
    if (!parMois.has(m)) parMois.set(m, []);
    parMois.get(m).push(l);
  }
  mkdirSync(s.sport, { recursive: true });
  resume[s.sport] = [];
  for (const [m, ls] of [...parMois].sort()) {
    writeFileSync(`${s.sport}/${m}.csv`, '﻿' + tete + '\n' + ls.join('\n') + '\n');
    const c = ls.map(cellules);
    const g = c.filter((x) => x[s.colRes] === 'gagne').length;
    const cotes = c.map((x) => Number(x[s.colCote])).filter((v) => v > 1);
    resume[s.sport].push({ mois: m, n: ls.length, g, pct: (100 * g / ls.length).toFixed(1), cote: cotes.length ? (cotes.reduce((a, b) => a + b, 0) / cotes.length).toFixed(2) : '' });
  }
}

const table = (lst) => lst.length
  ? '| Month / Mois | Predictions / Pronostics | Won / Gagnés | Hit rate / Réussite | Avg odds / Cote moy. |\n|---|---:|---:|---:|---:|\n'
    + lst.map((x) => `| [${x.mois}](${x.sport}/${x.mois}.csv) | ${x.n} | ${x.g} | ${x.pct} % | ${x.cote} |`).join('\n')
  : '_First full month to be published soon. / Premier mois complet bientôt publié._';
for (const k of Object.keys(resume)) resume[k].forEach((x) => (x.sport = k));
const bloc = `<!-- STATS -->\n### Football\n\n${table(resume.foot)}\n\n### Tennis\n\n${table(resume.tennis)}\n\n_Last update / Dernière mise à jour : ${new Date().toISOString().slice(0, 10)}_\n<!-- /STATS -->`;
const readme = readFileSync('README.md', 'utf8').replace(/<!-- STATS -->[\s\S]*<!-- \/STATS -->/, bloc);
writeFileSync('README.md', readme);
console.log(JSON.stringify(resume));
