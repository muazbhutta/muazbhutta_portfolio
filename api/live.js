// GET /api/live: looks at the public client sites right now. Only these fixed addresses are ever opened.
export const SITES = [
  ['alsaleemtransport.com', 'https://www.alsaleemtransport.com/en'], ['mehwaj.pk', 'https://www.mehwaj.pk/'],
  ['moalimgypsumboardmakkah.com', 'https://www.moalimgypsumboardmakkah.com/'], ['ugcmalaikeeeh.com', 'https://www.ugcmalaikeeeh.com/'],
  ['kashfiapp.com', 'https://www.kashfiapp.com/']];
const get = async (u) => { const t = Date.now(), r = await fetch(u, { signal: AbortSignal.timeout(7000), headers: { 'user-agent': 'site-status-check' } }); const b = await r.text(); return { ok: r.ok, ms: Date.now() - t, b }; };
export async function look() {
  return Promise.all(SITES.map(async ([host, url]) => {
    const [p, s] = await Promise.allSettled([get(url), get(new URL('/sitemap.xml', url))]);
    const map = s.status === 'fulfilled' && s.value.ok ? s.value.b : '';
    return { host, up: p.status === 'fulfilled' && p.value.ok, ms: p.status === 'fulfilled' ? p.value.ms : null, pages: (map.match(/<loc>/g) || []).length || null };
  }));
}
export default async function handler(q, r) {
  if (q.method !== 'GET') return r.status(405).json({ error: 'GET only' });
  r.setHeader('cache-control', 'public, max-age=60, s-maxage=300, stale-while-revalidate=600');
  return r.status(200).json({ at: new Date().toISOString(), sites: await look() });
}
