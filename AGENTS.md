# AGENTS.md

Regras para agentes que trabalham neste repositório: o site e blog pessoal de Lucas Queiroz
(queiroz.tech). Leia antes de mudar código, conteúdo ou layout.

## Stack e comandos

Next.js 16 (App Router) + Velite (MDX) + Tailwind CSS v4, com Bun.

```bash
bun install
bun run dev     # velite --watch + next dev
bun run lint    # eslint
bun run build   # velite build + next build (gera também as imagens de compartilhamento)
```

Antes de dar uma tarefa por concluída, rode `bun run lint`, `bunx tsc --noEmit` e `bun run build`.
Mudança visual: confira a página no navegador, em desktop e em celular (390px), no tema claro e
no escuro.

## Estrutura

- `app/[lang]/`: todas as páginas ficam sob `/pt` ou `/en`. O layout raiz é `app/[lang]/layout.tsx`.
  - `page.tsx`: home em tela cheia, só apresentação, sem o header e o rodapé do site (escondidos
    por `components/chrome-gate.tsx`). Topo próprio com "LUCAS QUEIROZ", troca de idioma e "Ler o
    blog". Esquerda: "+8 anos em backend", o nome gigante e os ícones das redes. Centro: a foto
    sem fundo (`public/portrait.png`, quase preto e branco), apoiada na borda de baixo. Direita: a
    apresentação curta em Fraunces, com "Sobre mim" e "Assistir ao último vídeo" (`lib/youtube.ts`,
    feed público do canal, página regenerada 1x por dia). No computador, tudo é um quadro só, desenhado em 1152×808
    (a área sob o topo numa tela de 1440×900), que escala por inteiro conforme a tela: posições e
    tamanhos são múltiplos de `--u` (`.home` em `app/globals.css`). Assim a foto fica sempre no
    mesmo lugar em relação ao nome. Não use px soltos nem `vh` nesses elementos. No celular, texto
    primeiro e foto embaixo. Não coloque conteúdo do blog na home. Referência: canvas, "Home nova".
  - `blog/`: título gigante, descrição, filtro de categorias em texto e a lista de posts agrupada
    por ano, sem capas. `blog/[category]/` usa a mesma lista. `blog/[category]/[slug]/`: o post, na
    mesma grade da lista (coluna de 160px à esquerda, onde a lista mostra o ano). Na margem: categoria,
    data e tempo de leitura ao lado do título; depois índice, compartilhar e "Read in English", fixos
    ao rolar. Texto em até 700px, sem capa no topo. No celular, o índice vira um bloco que abre e
    fecha, e compartilhar vai para o fim do texto. Referência: canvas, "Página do post", opção B.
  - `about/`: título gigante, dois parágrafos em Geist e as redes como links. Sem foto.
  - `feed.xml/`.
  - Não existem séries: `/{lang}/series` redireciona com 308 para o blog (`proxy.ts`).
- `proxy.ts`: manda `/` para o idioma do navegador e redireciona com 308 as URLs antigas
  (`/posts/{categoria}/{slug}[-en]`, `/career`, `/{lang}/series`).
- `lib/i18n.ts`: todos os textos de interface, em `pt` e `en`. Nada de texto fixo nos componentes.
- `lib/posts.ts`: categorias e consultas de posts (`getPosts`, `groupByYear`, `formatDayMonth`…).
- `lib/covers.ts`, `lib/motifs.ts`, `lib/og-cover.tsx`: imagens de compartilhamento dos posts.
- `lib/seo.ts`: `pageMetadata()` (canonical, hreflang com x-default, Open Graph) e o JSON-LD do autor.
- `components/post-blocks.tsx`: blocos compartilhados (`PageIntro`, `CategoryNav`, `PostList`,
  `PostRows`).

## Posts

Caminho: `content/posts/{pt|en}/{system-design|go|dotnet}/{slug}.mdx`.
A URL é `/{lang}/blog/{categoria}/{slug}`.

A tradução de um post é o arquivo com a mesma categoria e o mesmo slug no outro idioma. É isso que
liga a troca de idioma, o `hreflang` e o link "Read in English / Ler em português". Ao criar ou
renomear um post, mantenha os dois idiomas com o mesmo caminho.
Post sem tradução é permitido: o botão de idioma usa `getLanguageFallbacks()` (`lib/posts.ts`) e
leva para a categoria (ou o blog) no outro idioma, em vez de um 404.

Frontmatter:

```yaml
title: "Circuit Breaker: quando parar de tentar?"
description: "Entendendo o padrão de resiliência Circuit Breaker e quando utilizá-lo."
date: "2026-08-05"
tags: ["system design"]
motif: "breaker"        # obrigatório: desenho da imagem de compartilhamento (ver abaixo)
draft: true             # opcional: rascunho, aparece só no `bun run dev`
```

Rascunhos (`draft: true`) ficam fora do build de produção: sem página, sitemap, feed, busca ou
imagem de compartilhamento. Para publicar, remova a linha `draft` e ajuste `date` para o dia da
publicação. Sempre leia os posts por `posts`/`getPosts()` de `lib/posts.ts`, nunca direto de
`@/.velite`, senão os rascunhos vazam.

Componentes MDX: `<Figure src alt caption />`, `<Callout type="note|tip|warning">`,
`<GitHubCode url language />` e blocos ```` ```mermaid ````. Use `alt` descritivo nas imagens,
nunca `alt="post"`.

- Imagens locais (PNG/JPEG em `public/`) passam pelo `next/image` automaticamente: o `Figure` lê as
  dimensões do arquivo no build (`lib/image-size.ts`). Não use `<img>` direto no MDX.
- `<GitHubCode>` só realça as linguagens registradas em `components/github-code.tsx`. Para usar
  outra, registre-a lá (não troque pela versão completa do highlighter: são ~600 KB por post).
- O CSS do KaTeX é importado só na página de post. Não o leve de volta para o layout.

Categorias novas: adicione em `categories` (`lib/posts.ts`) e em `coverPalette` (`lib/covers.ts`).

## Imagens de compartilhamento (Open Graph)

O site não mostra capas: o diagrama de cada post só aparece na imagem de compartilhamento
(LinkedIn, X, WhatsApp). São diagramas SVG feitos à mão, escolhidos pelo `motif` do frontmatter.
Não são gerados por IA nem a partir do texto do post.

- `lib/motifs.ts`: lista de motifs válidos. O Velite rejeita valores fora dela.
- `lib/covers.ts`:
  - `coverPalette`: cor de fundo e de destaque por categoria.
  - `shapes`: o desenho de cada motif, em SVG, numa tela de 1200×630, ocupando a metade direita.
  - `motifLabels`: os rótulos do desenho; textos que mudam por idioma usam `{ pt, en }`.
- `lib/og-cover.tsx` + `opengraph-image.tsx`: PNG de 1200×630 por post, gerado no build, com o
  desenho à direita e o título à esquerda. O gerador não desenha `<text>` dentro de SVG, por isso
  os rótulos são divs posicionadas por cima. As fontes vêm de `assets/fonts/`.
- `app/[lang]/opengraph-image.tsx`: imagem de compartilhamento das páginas que não são post
  (foto, nome e frase).

Novo motif: adicione em `MOTIFS`, escreva `shapes` e `motifLabels`, e use no post. O TypeScript
acusa se faltar alguma parte.

## Regras de design (não quebre)

Direção visual: branco, preto e cinza, tipografia grande e muito espaço; sem capas, cartões nem
botões com borda. O canvas de referência é https://claude.ai/artifact/Ro7iSuGAPLfsgHGf2PFBx7
(linhas "Home nova", "Outras telas" e "Página do post"). As linhas "Site atual" são do modelo
antigo e ficam só como histórico.

- **Tipografia** (regra única, sem exceções por página; as três carregam no layout):
  - Hanken Grotesk (`font-display`), peso normal e letras apertadas: só a palavra gigante de cada
    página (o nome na home, Blog, categoria, Sobre, 404).
  - Fraunces (`font-reading`, peso normal): títulos de post em qualquer lugar (lista, busca,
    relacionados, título e subtítulos h2/h3 do post) e frases curtas de apresentação (a da home, a
    descrição do blog, da categoria e do post, a do bloco do autor).
  - Geist: texto longo (corpo dos posts, parágrafos do Sobre) e toda a interface (topo, links,
    datas, rótulos, nome do autor).
  JetBrains Mono só em código, atalhos de teclado e rótulos dentro dos diagramas. Não use Mona Sans, Hubot Sans nem nada da marca GitHub.
- **Rótulos e categorias**: Geist, em caixa normal, `text-sm` em `muted` (categoria como link
  sublinhado). Nunca monoespaçado em maiúsculas com letras espaçadas: o dono do site considera isso "cara de IA".
- **Cores**: só os tokens de `app/globals.css` (`bg`, `fg`, `muted`, `line`, `surface`, `accent`), com
  versão clara e escura. As cores por categoria existem só nas imagens de compartilhamento
  (`coverPalette`). Nada de cores soltas nos componentes.
- **Fundo**: branco liso (ou `bg` no tema escuro), sem grade. A grade só existe nas imagens de compartilhamento.
- **Marca**: no site, o nome em maiúsculas espaçadas ("LUCAS QUEIROZ") no topo de todas as
  páginas. O símbolo é um "q" preto, desenhado em traço, sobre quadrado branco.
  Fica só no favicon (`app/icon.svg`, `app/apple-icon.png`) e nas imagens de compartilhamento
  (`lib/og-cover.tsx`). Mudou um, mude os outros.
- **Header e rodapé**: um só de cada para todas as páginas (`site-header.tsx`, `site-footer.tsx`),
  menos a home, que tem o próprio topo. Topo: "LUCAS QUEIROZ" à esquerda; Blog, Sobre (a página
  atual sublinhada), busca (⌘K) e troca de idioma à direita, numa linha só também no celular. Sem
  botão de tema: o site segue o tema do sistema. Rodapé: © à esquerda; RSS, LinkedIn e GitHub.
- **Links**: texto sublinhado com ↗ para ações e links externos (como na home), em vez de botões
  com borda.
- **Alvos de toque** de pelo menos 44px.
- **Texto**: não use travessão (—) em textos do site. Prefira dois-pontos, vírgula ou ponto.
- **Dados pessoais**: nome do empregador e cargo não aparecem no site (nem no Sobre, nem na home,
  bio, bloco do autor ou metadados). A experiência profissional fica no LinkedIn.
  Telefone e e-mail nunca vão para o site.
- Mudanças grandes de layout: proponha primeiro no canvas e implemente depois da aprovação.

## Idiomas e SEO

- Todo texto novo entra em `lib/i18n.ts` nos dois idiomas.
- Páginas novas: use `pageMetadata()` de `lib/seo.ts` no `generateMetadata`. Ela já define
  canonical, `hreflang` (com x-default para `pt`) e Open Graph com imagem.
- Inclua a rota em `app/sitemap.ts`.
- Não quebre URLs públicas sem adicionar redirecionamento 308 em `proxy.ts`.

## Git

Não faça commit, push ou PR sem o dono pedir. Mensagens de commit no estilo `feat: …`, `fix: …`,
`post: …`.
