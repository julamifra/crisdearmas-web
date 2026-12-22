export const blogCopy = {
  es: {
    filters: 'Filtrar artículos por tema',
    categories: { all: 'Todos', maternidad: 'Maternidad', relaciones: 'Relaciones', bienestar: 'Bienestar' },
    latest: 'Últimos artículos',
    read: 'Leer artículo',
    back: 'Volver al blog',
    sample: 'Contenido de muestra',
    empty: 'Todavía no hay artículos en esta categoría.',
    results: count => count === 1 ? '1 artículo' : `${count} artículos`,
  },
  en: {
    filters: 'Filter articles by topic',
    categories: { all: 'All', maternidad: 'Motherhood', relaciones: 'Relationships', bienestar: 'Wellbeing' },
    latest: 'Latest articles',
    read: 'Read article',
    back: 'Back to the blog',
    sample: 'Sample content',
    empty: 'There are no articles in this category yet.',
    results: count => count === 1 ? '1 article' : `${count} articles`,
  },
}
