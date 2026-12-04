export const locales = ["pt", "en"] as const
export type Lang = (typeof locales)[number]
export const defaultLang: Lang = "pt"

export function isLang(value: string): value is Lang {
  return (locales as readonly string[]).includes(value)
}

export const htmlLang: Record<Lang, string> = { pt: "pt-BR", en: "en" }
export const dateLocale: Record<Lang, string> = { pt: "pt-BR", en: "en-US" }

const pt = {
  meta: {
    description:
      "Sistemas distribuídos, confiabilidade e engenharia de backend: o que acontece quando as coisas precisam continuar de pé.",
  },
  nav: { blog: "Blog", projects: "Projetos", about: "Sobre", main: "Principal", footer: "Rodapé", skip: "Pular para o conteúdo" },
  search: {
    label: "Buscar artigos",
    placeholder: "Buscar artigos…",
    empty: "Digite para buscar artigos…",
    noResults: "Nenhum resultado para",
    resultOne: "1 resultado",
    resultMany: "{n} resultados",
    navigate: "navegar",
    open: "abrir",
    close: "fechar",
  },
  language: {
    otherLabel: "Read in English",
    unavailable: "Este artigo ainda não tem versão em inglês: abrir o blog em inglês",
    short: "EN",
  },
  home: {
    bio: "Escrevo sobre sistemas distribuídos, confiabilidade e as decisões que importam quando as coisas precisam continuar funcionando.",
    title: "Sistemas distribuídos, na prática.",
    intro:
      "Engenheiro de software, focado em backend e sistemas distribuídos. Escrevo sobre o que mantém um sistema de pé quando ele cresce.",
    years: { value: "8", label: "anos em backend" },
    readBlog: "Ler o blog",
    aboutMe: "Sobre mim",
    watchLatest: "Último vídeo",
    youtubeChannel: "Canal no YouTube",
    social: "Redes sociais",
  },
  blog: {
    title: "Blog",
    description:
      "Sistemas distribuídos, confiabilidade e engenharia de backend: o que acontece quando as coisas precisam continuar de pé.",
    all: "Tudo",
    categories: "Categorias",
    categoryDescription: (label: string) => `Artigos sobre ${label}: sistemas distribuídos, confiabilidade e engenharia de backend na prática.`,
  },
  post: {
    readingTime: (n: number) => `${n} min de leitura`,
    onThisPage: "Neste artigo",
    share: "Compartilhar",
    copyLink: "Copiar link",
    copied: "Link copiado",
    writtenBy: "Escrito por",
    related: "Continue lendo",
  },
  projects: {
    title: "Projetos",
    description: "O que construo fora do trabalho, do backend ao produto.",
    products: "Produtos",
    content: "Conteúdo",
    books: "Livros que indico",
    items: [
      {
        name: "Sonumi",
        status: "No ar",
        description:
          "Histórias para ler juntos, toda noite. Uma biblioteca de histórias ilustradas para pais lerem com os filhos antes de dormir.",
        detail: "Produto completo, feito por mim: biblioteca, contas e assinatura.",
        href: "https://sonumi.com.br",
        cta: "sonumi.com.br",
      },
    ],
    channels: [
      {
        name: "YouTube",
        status: "Vídeos",
        description: "Falo sobre engenharia de software, IA e tecnologia.",
        target: "youtube",
        cta: "Ver o canal",
      },
      {
        name: "Blog",
        status: "Artigos",
        description:
          "Sistemas distribuídos, confiabilidade e engenharia de backend: o que acontece quando as coisas precisam continuar de pé.",
        target: "blog",
        cta: "Ler o blog",
      },
    ],
    bookCta: "Ver o livro",
    bookList: [
      {
        title: "Projetando Sistemas Distribuídos",
        author: "Brendan Burns",
        why: "Padrões para montar sistemas distribuídos com contêineres: sidecar, ambassador, filas de trabalho e eleição de líder.",
        href: "https://link.amazon/B00JFALIh",
      },
      {
        title: "Fundamentos da Arquitetura de Software",
        author: "Mark Richards e Neal Ford",
        why: "O mapa da área: estilos de arquitetura, as características que importam e o papel de quem decide.",
        href: "https://link.amazon/B02cgI9SS",
      },
      {
        title: "Engenharia de IA",
        author: "Chip Huyen",
        why: "Como construir aplicações com modelos de base: avaliação, RAG, agentes e ajuste fino.",
        href: "https://link.amazon/B0e1hvUv5",
      },
      {
        title: "Arquitetura de Software: as partes difíceis",
        author: "Neal Ford, Mark Richards, Pramod Sadalage e Zhamak Dehghani",
        why: "Os trade-offs de separar serviços e dados quando não existe resposta certa.",
        href: "https://link.amazon/B09C2DQh4",
      },
    ],
  },
  about: {
    title: "Sobre",
    paragraphs: [
      "Olá! Sou Lucas Queiroz, engenheiro de software com mais de 8 anos de experiência em backend. Trabalho com sistemas distribuídos e gosto da parte do trabalho que vai além do código: arquitetura, confiabilidade e as decisões que sustentam um sistema quando ele cresce.",
      "Este blog é onde organizo o que aprendo nesse caminho. A proposta é falar de sistemas distribuídos na prática, partindo de problemas reais, com explicações claras e sem enrolação. Se quiser conversar, me encontre no LinkedIn.",
    ],
  },
  notFound: { title: "Página não encontrada", back: "Voltar para o blog" },
}

type Dictionary = typeof pt

const en: Dictionary = {
  meta: {
    description:
      "Distributed systems, reliability and backend engineering: what happens when things need to keep running.",
  },
  nav: { blog: "Blog", projects: "Projects", about: "About", main: "Main", footer: "Footer", skip: "Skip to content" },
  search: {
    label: "Search posts",
    placeholder: "Search posts…",
    empty: "Type to search posts…",
    noResults: "No results for",
    resultOne: "1 result",
    resultMany: "{n} results",
    navigate: "navigate",
    open: "open",
    close: "close",
  },
  language: {
    otherLabel: "Ler em português",
    unavailable: "This post has no Portuguese version yet: open the Portuguese blog",
    short: "PT",
  },
  home: {
    bio: "I write about distributed systems, reliability, and the decisions that matter when things need to keep running.",
    title: "Distributed systems, in practice.",
    intro:
      "Software engineer focused on backend and distributed systems. I write about what keeps a system standing as it grows.",
    years: { value: "8", label: "years in backend" },
    readBlog: "Read the blog",
    aboutMe: "About me",
    watchLatest: "Latest video",
    youtubeChannel: "YouTube channel",
    social: "Social links",
  },
  blog: {
    title: "Blog",
    description:
      "Distributed systems, reliability and backend engineering: what happens when things need to keep running.",
    all: "All",
    categories: "Categories",
    categoryDescription: (label: string) => `Posts about ${label}: distributed systems, reliability and backend engineering in practice.`,
  },
  post: {
    readingTime: (n: number) => `${n} min read`,
    onThisPage: "On this page",
    share: "Share",
    copyLink: "Copy link",
    copied: "Link copied",
    writtenBy: "Written by",
    related: "Keep reading",
  },
  projects: {
    title: "Projects",
    description: "What I build outside work, from the backend to the product.",
    products: "Products",
    content: "Content",
    books: "Books I recommend",
    items: [
      {
        name: "Sonumi",
        status: "Live",
        description:
          "Stories to read together, every night. A library of illustrated stories for parents to read with their kids at bedtime (in Portuguese).",
        detail: "A complete product, built by me: library, accounts and subscriptions.",
        href: "https://sonumi.com.br",
        cta: "sonumi.com.br",
      },
    ],
    channels: [
      {
        name: "YouTube",
        status: "Videos",
        description: "I talk about software engineering, AI and technology.",
        target: "youtube",
        cta: "Watch the channel",
      },
      {
        name: "Blog",
        status: "Articles",
        description:
          "Distributed systems, reliability and backend engineering: what happens when things need to keep running.",
        target: "blog",
        cta: "Read the blog",
      },
    ],
    bookCta: "See the book",
    bookList: [
      {
        title: "Designing Distributed Systems",
        author: "Brendan Burns",
        why: "Patterns for building distributed systems with containers: sidecar, ambassador, work queues and leader election.",
        href: "https://link.amazon/B00JFALIh",
      },
      {
        title: "Fundamentals of Software Architecture",
        author: "Mark Richards and Neal Ford",
        why: "A map of the field: architecture styles, the characteristics that matter and the role of whoever decides.",
        href: "https://link.amazon/B02cgI9SS",
      },
      {
        title: "AI Engineering",
        author: "Chip Huyen",
        why: "How to build applications on foundation models: evaluation, RAG, agents and fine-tuning.",
        href: "https://link.amazon/B0e1hvUv5",
      },
      {
        title: "Software Architecture: The Hard Parts",
        author: "Neal Ford, Mark Richards, Pramod Sadalage and Zhamak Dehghani",
        why: "The trade-offs of splitting services and data when there is no right answer.",
        href: "https://link.amazon/B09C2DQh4",
      },
    ],
  },
  about: {
    title: "About",
    paragraphs: [
      "Hi! I'm Lucas Queiroz, a software engineer with more than 8 years of backend experience. I work on distributed systems and enjoy the part of the job that goes beyond code: architecture, reliability and the decisions that hold a system together as it grows.",
      "This blog is where I organise what I learn along the way. The idea is to cover distributed systems in practice, starting from real problems, with clear explanations and no fluff. If you'd like to talk, find me on LinkedIn.",
    ],
  },
  notFound: { title: "Page not found", back: "Back to the blog" },
}

const dictionaries: Record<Lang, Dictionary> = { pt, en }

export function getDictionary(lang: Lang): Dictionary {
  return dictionaries[lang]
}
