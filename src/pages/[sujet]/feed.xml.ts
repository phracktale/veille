import { statSync } from 'node:fs';
import type { APIRoute } from 'astro';
import { lireSujets, nomsFichiers } from '../../lib/veille';
import type { Sujet } from '../../lib/veille';

export function getStaticPaths() {
  return lireSujets().map((sujet) => ({ params: { sujet: sujet.slug }, props: { sujet } }));
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = ({ props }) => {
  const sujet = props.sujet as Sujet;
  const items = sujet.episodes.map((ep) => {
    const url = `${sujet.url}${ep.date}/`;
    const audio = ep.fichiers.audio
      ? `<enclosure url="${url}${nomsFichiers(ep).audio}" length="${statSync(ep.fichiers.audio).size}" type="audio/mpeg"/>`
      : '';
    return `<item><title>${esc(`#${ep.numero} — ${ep.titre}`)}</title><link>${url}</link>
<guid isPermaLink="true">${url}</guid><pubDate>${new Date(`${ep.date}T06:00:00Z`).toUTCString()}</pubDate>
<description>${esc(ep.resume)}</description>${audio}</item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>${esc(sujet.titre)} — phracktale.com</title><link>${sujet.url}</link>
<description>${esc(sujet.description)}</description>
<language>fr-fr</language>
${items.join('\n')}
</channel></rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
