import type { APIRoute } from 'astro';
import { lireSujets, URL_SITE } from '../lib/veille';

export const GET: APIRoute = () => {
  const urls = [URL_SITE, ...lireSujets().flatMap((s) => [s.url, ...s.episodes.map((ep) => `${s.url}${ep.date}/`)])];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((u) => `<url><loc>${u}</loc></url>`).join('')}</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
