import { Translation } from "./definition"

export default {
  propertyDefaults: {
    title: "Sen título",
    description: "Sen descrición",
  },
  components: {
    callout: {
      note: "Nota",
      abstract: "Resumo",
      info: "Información",
      todo: "Por facer",
      tip: "Consello",
      success: "Éxito",
      question: "Pregunta",
      warning: "Advertencia",
      failure: "Fallo",
      danger: "Perigo",
      bug: "Erro",
      example: "Exemplo",
      quote: "Cita",
    },
    backlinks: {
      title: "Retroligazóns",
      noBacklinksFound: "Non se atoparon retroligazóns",
    },
    themeToggle: {
      lightMode: "Modo claro",
      darkMode: "Modo escuro",
    },
    readerMode: {
      title: "Modo lectura",
    },
    explorer: {
      title: "Explorador",
    },
    footer: {
      createdWith: "Creado con",
    },
    graph: {
      title: "Vista Gráfica",
    },
    recentNotes: {
      title: "Notas Recentes",
      seeRemainingMore: ({ remaining }) => `Ver ${remaining} máis →`,
    },
    transcludes: {
      transcludeOf: ({ targetSlug }) => `Transcluído de ${targetSlug}`,
      linkToOriginal: "Ligazón ao orixinal",
    },
    search: {
      title: "Buscar",
      searchBarPlaceholder: "Busca algo",
    },
    tableOfContents: {
      title: "Táboa de Contidos",
    },
    contentMeta: {
      readingTime: ({ minutes }) => `Lese en ${minutes} min`,
    },
  },
  pages: {
    rss: {
      recentNotes: "Notas recentes",
      lastFewNotes: ({ count }) => `Últimas ${count} notas`,
    },
    error: {
      title: "Non se atopou.",
      notFound: "Esta páxina é privada ou non existe.",
      home: "Volve á páxina principal",
    },
    folderContent: {
      folder: "Cartafol",
      itemsUnderFolder: ({ count }) =>
        count === 1 ? "1 artigo neste cartafol." : `${count} artigos neste cartafol.`,
    },
    tagContent: {
      tag: "Etiqueta",
      tagIndex: "Índice de Etiquetas",
      itemsUnderTag: ({ count }) =>
        count === 1 ? "1 artigo con esta etiqueta." : `${count} artigos con esta etiqueta.`,
      showingFirst: ({ count }) => `Mostrando as primeiras ${count} etiquetas.`,
      totalTags: ({ count }) => `Atopáronse ${count} etiquetas en total.`,
    },
  },
} as const satisfies Translation

