// Lista dos posts em JSON (2026-12-06): o Início do app (app.reveny.com.br)
// mostra os 3 últimos. Gerado no build, junto com o resto do blog.
import { getPosts } from '../../lib';

const SITE = 'https://www.reveny.com.br';

export async function GET() {
  const posts = await getPosts();
  const body = posts.slice(0, 12).map((p) => ({
    title: p.data.title,
    description: p.data.description,
    date: p.data.date.toISOString(),
    tag: p.data.tag,
    url: `${SITE}/blog/${p.id}/`,
    cover: p.data.cover ? `${SITE}${p.data.cover}` : null,
  }));
  return new Response(JSON.stringify(body), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
