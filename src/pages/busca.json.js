import { getCollection } from 'astro:content';

function textoSimples(md) {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`|-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function GET() {
  const posts = await getCollection('blog');
  const itens = posts
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
    .map(p => ({
      slug: p.slug,
      titulo: p.data.title,
      resumo: p.data.excerpt,
      categoria: p.data.categoria,
      tags: p.data.tags,
      data: p.data.date.toISOString().slice(0, 10),
      texto: textoSimples(p.body),
    }));
  return new Response(JSON.stringify(itens), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
