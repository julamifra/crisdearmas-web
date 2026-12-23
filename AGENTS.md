# Cris Web

Frontend con React, Vite, Tailwind CSS y React Router alojado en Hostinger. Supabase aloja la base de datos y la autenticación del panel de administración.

## Estructura del proyecto

| Ruta | Contenido |
| --- | --- |
| `index.html` | Plantilla HTML de entrada de Vite. |
| `src/main.jsx` | Punto de entrada de React. Monta `App` dentro de `BrowserRouter` y carga los estilos globales. |
| `src/App.jsx` | Declaración de rutas. |
| `src/routes.js` | Destinos internos y modalidades que comparten el router, la navegación y la portada. |
| `src/components/PageLayout/` | Estructura de página y estilos compartidos. |
| `src/components/PageLayout/siteCopy.js` | Textos en español e inglés que se comparten entre páginas o componentes. |
| `src/components/Header/` | Cabecera y navegación principal. |
| `src/components/Footer/` | Pie de página. |
| `src/components/PageAction/` | Enlace de acción reutilizable de las páginas. |
| `src/components/AppointmentButton/` | Enlace «Pedir cita» con el estilo del tema de la página. |
| `src/components/PageMessage/` | Estructura común de las páginas de aviso con enlace de vuelta al inicio. |
| `src/pages/HomePage/` | Portada (`/`) y variantes de consulta (`/terapia-online` y `/consulta-en-madrid`). |
| `src/pages/AboutPage/` | Página «Sobre mí» (`/sobre`). |
| `src/pages/AppointmentPage/` | Página para pedir cita (`/pedir-cita`). |
| `src/pages/BlogPage/` y `src/pages/BlogArticlePage/` | Listado público del blog y detalle del artículo. |
| `src/pages/AdminPage/` | Rutas del panel. `Auth/` concentra el acceso y `Blog/Editor/` contiene la edición bilingüe y el guardado. |
| `src/data/blog/` | Modelo de artículos, publicaciones y persistencia local compartidos entre el blog y el panel. |
| `src/pages/NotFoundPage/` | Página para rutas desconocidas (`*`). |
| `src/index.css` | Hoja de estilos global que carga Tailwind CSS. |
| `public/images/` | Imágenes públicas organizadas por página. El retrato de portada está en `public/images/home/home-cristina.webp`. |
| `public/icons/` | Iconos SVG de la interfaz, como `icon-menu.svg`, `icon-calendar.svg` e `icon-instagram.svg`. |
| `public/favicon/` | Favicons en SVG, PNG e ICO, `apple-touch-icon.png` y variantes clara, oscura y negra del logotipo de Psicohabit. `index.html` declara el favicon SVG y el icono para Apple. |
| `public/fonts/` | Fuente variable `Jost-VariableFont_wght.ttf` y licencia `OFL.txt`. |
| `public/.htaccess` | Regla de Hostinger que sirve `index.html` al abrir o recargar una ruta de React Router. |
| `vite.config.js` | Configuración de Vite y sus plugins de React y Tailwind. |
| `package.json` | Dependencias, versión compatible de Node.js y scripts. |
| `README.md` | Instrucciones de desarrollo local y publicación. |

Vite sirve los archivos de `public/` desde la raíz de la web. Usa rutas como `/icons/icon-menu.svg`, `/favicon/favicon.svg` y `/images/home/home-cristina.webp`.

## Convenciones de React

- Crea una carpeta por página en `src/pages/` y guarda juntos su JSX, sus estilos y las piezas que solo usa esa página.
- Coloca los componentes reutilizados por distintas páginas en `src/components/`, cada uno con su JSX y sus estilos. Usa `children` cuando varias páginas compartan una estructura y aporten contenido distinto, como en `PageMessage`.
- Usa nombres descriptivos para las variantes. Las modalidades de consulta usan claves de texto explícitas para conectar la ruta, el enlace y su traducción.
- Registra las rutas en `src/App.jsx`. Define los destinos compartidos en `src/routes.js` y añade el enlace al menú si corresponde.
- El idioma se obtiene de `?lang=en` y se comparte desde `PageLayout` mediante el contexto de `Outlet`. Conserva el idioma en los enlaces internos y guarda el contenido exclusivo de una página junto a su JSX.

### Estado, eventos y efectos

| Si necesitas… | Usa… |
| --- | --- |
| Guardar un valor que cambia y afecta a la interfaz, como si un menú está abierto | `useState` en el componente que controla la interacción. |
| Obtener un valor a partir de props o del estado, como el número de artículos filtrados | Un cálculo durante el renderizado. |
| Compartir un valor entre componentes hermanos | Estado en el ancestro común más cercano y props. Usa contexto si muchos descendientes necesitan el mismo valor, como el idioma que `PageLayout` ya proporciona a través de `Outlet`. |
| Gestionar varias transiciones relacionadas de un mismo estado | `useReducer` cuando agrupar las transiciones por acción facilite entenderlas. |
| Responder a una interacción, como enviar un formulario | El manejador del evento correspondiente, por ejemplo, `onSubmit`. |
| Sincronizar el componente con un sistema externo, como una suscripción a Supabase | `useEffect`, con una función de limpieza si hay que cancelar la suscripción al desmontar o cambiar sus dependencias. |
| Acceder a un nodo del DOM o conservar un valor que no afecta al renderizado | `useRef`. |
| Reutilizar lógica que necesita hooks | Un hook propio. Usa una función normal si la lógica se puede expresar sin hooks. Guarda el hook junto a la página o componente que lo usa y muévelo a una ubicación compartida cuando haya varios consumidores en distintas páginas. |

Consulta las guías oficiales sobre [gestión del estado](https://react.dev/learn/managing-state), [efectos](https://react.dev/learn/you-might-not-need-an-effect) y [hooks propios](https://react.dev/learn/reusing-logic-with-custom-hooks).

## Skills del proyecto

| Skill | Cuándo usarla |
| --- | --- |
| [Impeccable](.agents/skills/impeccable/SKILL.md) | Al diseñar o revisar la interfaz, por ejemplo, al implementar una maqueta o ajustar la jerarquía, la tipografía, la accesibilidad o el comportamiento responsive. Consulta `PRODUCT.md` y `DESIGN.md` para el contexto del sitio. |
| [Vercel Composition Patterns](.agents/skills/vercel-composition-patterns/SKILL.md) | Al crear o refactorizar componentes React que comparten estructura o estado, o cuyas variantes hacen difíciles de entender las props. Aplica la regla que encaje con el caso y conserva las convenciones del proyecto. |
| [Vercel React Best Practices](.agents/skills/vercel-react-best-practices/SKILL.md) | Al revisar el rendimiento de React en el navegador, por ejemplo, el JavaScript inicial, las peticiones en cadena y el coste de los renderizados. Usa las reglas de cliente compatibles con React, Vite y React Router. |

Las maquetas para Impeccable pueden adjuntarse al chat o guardarse en `design-references/`, fuera de `public/`. Indica la página y el tamaño de pantalla de cada referencia.

## Tipografía

Usa Jost como fuente del sitio web, en su versión variable `Jost-VariableFont_wght`.

## Desarrollo y publicación

- Usa Node.js 24 para desarrollo local. Ejecuta `npm ci` para instalar dependencias y `npm run dev` para arrancar Vite.
- Ejecuta `npm run build` para generar `dist/` y `npm run preview` para revisar la compilación localmente.
- En Hostinger se publica el contenido de `dist/` en `public_html/`, incluido `.htaccess`.

## Supabase

- Usa `supabase/` como fuente de verdad. Registra el esquema y los permisos en `migrations/`, los ajustes de Auth en `config.jsonc`, las Edge Functions en `functions/` y las operaciones de alta o mantenimiento reproducibles en `scripts/`.
- Si aplicas una migración mediante el MCP, guarda el mismo SQL y la misma versión en el repositorio. Registra en `supabase/README.md` las operaciones de aprovisionamiento ejecutadas y cómo repetirlas en otro proyecto.
- Recibe la referencia, el dominio y las credenciales del entorno de destino. Guarda las claves privadas, las identidades reales y las copias de seguridad fuera de Git.
