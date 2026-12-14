// Gera o cartão de compartilhamento (1200x630) de cada artigo do blog, sozinho, a cada publicação.
// Mesmo estilo da imagem de capa do site, com o título do artigo no lugar do lema.
// Para trocar a foto, substitua src/og/foto-rosto.jpg (quadrada, rosto centralizado).
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import fs from 'node:fs';
import path from 'node:path';

const pasta = path.join(process.cwd(), 'src', 'og');
const ler = (nome: string) => fs.readFileSync(path.join(pasta, nome));
const fontes = [
  { name: 'DejaVu', data: ler('DejaVuSans.ttf'), weight: 400 as const },
  { name: 'DejaVu', data: ler('DejaVuSans-Bold.ttf'), weight: 700 as const },
];
const foto = 'data:image/jpeg;base64,' + ler('foto-rosto.jpg').toString('base64');

export async function getStaticPaths() {
  const posts = await getCollection('blog');
  return posts.map((post) => ({
    params: { slug: post.slug },
    props: { titulo: post.data.title, categoria: post.data.categoria },
  }));
}

const el = (type: string, style: Record<string, unknown>, children: unknown) => ({ type, props: { style, children } });

export const GET: APIRoute = async ({ props }) => {
  const { titulo, categoria } = props as { titulo: string; categoria: string };
  const n = titulo.length;
  const tamanho = n > 52 ? 46 : n > 40 ? 52 : 60;

  const arvore = el('div', {
    width: 1200, height: 630, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 70px 0 80px', background: 'linear-gradient(90deg, #0a1d36 0%, #133967 100%)', fontFamily: 'DejaVu',
  }, [
    el('div', { display: 'flex', flexDirection: 'column', width: 700 }, [
      el('div', { display: 'flex' }, [
        el('div', { color: '#ffffff', background: '#1f5fae', fontSize: 22, fontWeight: 700, padding: '9px 22px', borderRadius: 999 },
          `Blog jurídico · ${categoria}`.toUpperCase()),
      ]),
      el('div', { color: '#ffffff', fontSize: tamanho, fontWeight: 700, lineHeight: 1.18, marginTop: 30 }, titulo),
      el('div', { width: 80, height: 6, background: '#8fb8ea', marginTop: 34 }, ''),
      el('div', { color: '#ffffff', fontSize: 31, fontWeight: 700, marginTop: 34 }, 'Micaella Dallagnolli Freitas'),
      el('div', { color: '#8fb8ea', fontSize: 25, fontWeight: 400, marginTop: 8 }, 'Advogada · OAB/RO 14.891'),
    ]),
    el('div', { display: 'flex', width: 290, height: 290, borderRadius: 999, background: '#dceafb', alignItems: 'center', justifyContent: 'center' }, [
      { type: 'img', props: { src: foto, width: 274, height: 274, style: { borderRadius: 999, objectFit: 'cover' } } },
    ]),
  ]);

  const svg = await satori(arvore as any, { width: 1200, height: 630, fonts: fontes });
  const png = new Resvg(svg).render().asPng();
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
