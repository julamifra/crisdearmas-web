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

export const featuredSlug = 'la-culpa-de-querer-un-rato-para-mi'

export const articles = [
  {
    slug: featuredSlug,
    category: 'maternidad',
    image: '/images/shared/therapy-background-desktop.webp',
    es: {
      title: 'La culpa de querer un rato para mí',
      summary: '¿Por qué cuesta tanto reservar un momento para ti cuando acabas de ser madre?',
      paragraphs: [
        'A veces, el rato que echas de menos es algo tan sencillo como tomarte un café todavía caliente. Cuando por fin tienes ese momento, quizá te sorprendas pensando en todo lo que podrías estar haciendo en esos diez minutos.',
        'La maternidad puede traer consigo muchas ganas de estar presente y, a la vez, ganas de tener un poco de espacio. Las dos cosas caben en el mismo día. Ponerle nombre a ese espacio ayuda a hablar de algo concreto: una ducha tranquila, un paseo corto o un rato a solas.',
        'Si hoy has echado de menos un momento para ti, ¿qué te habría gustado hacer con él?',
      ],
    },
    en: {
      title: 'Feeling guilty for wanting a moment to myself',
      summary: 'Why is it so hard to make a little time for yourself when you’ve just become a mother?',
      paragraphs: [
        'Sometimes the moment you miss is as simple as drinking a cup of coffee while it’s still hot. When you finally get that moment, you might find yourself thinking about everything else you could be doing with those ten minutes.',
        'Motherhood can bring a strong desire to be present alongside a desire for a little space. There’s room for both in the same day. Naming the space you miss gives you something concrete to talk about: a quiet shower, a short walk or a little time alone.',
        'If you missed having a moment to yourself today, what would you have liked to do with it?',
      ],
    },
  },
  {
    slug: 'cuando-cuesta-hablar-de-lo-que-necesitas',
    category: 'relaciones',
    es: {
      title: 'Cuando cuesta hablar de lo que necesitas',
      summary: 'Una conversación pendiente puede empezar con algo tan pequeño como una frase.',
      paragraphs: [
        'Hay conversaciones que repasamos muchas veces antes de tenerlas. Imaginamos cómo reaccionará la otra persona y buscamos unas palabras que expliquen bien lo que nos pasa.',
        'A veces resulta más fácil empezar por una petición concreta. «¿Podemos hablar esta tarde?» deja un espacio para conversar. «Me vendría bien que me escucharas un rato» pone en palabras lo que esperas de ese encuentro.',
        'Piensa en una conversación que llevas tiempo posponiendo. ¿Cuál sería una forma de abrirla que sonara a ti?',
      ],
    },
    en: {
      title: 'When it’s hard to talk about what you need',
      summary: 'A conversation you’ve been putting off can start with something as small as a sentence.',
      paragraphs: [
        'Some conversations run through our minds over and over before we have them. We imagine how the other person might react and look for words that explain what’s going on for us.',
        'Sometimes it feels easier to start with a specific request. “Can we talk this afternoon?” makes room for a conversation. “It would help if you could listen for a while” puts what you hope for into words.',
        'Think of a conversation you’ve been putting off. How might you open it in a way that sounds like you?',
      ],
    },
  },
]
