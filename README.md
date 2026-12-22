# Cris Web

Web estática con React, Vite, Tailwind CSS y React Router. Usa Node.js 24 para desarrollo.

## Desarrollo local

```bash
npm ci
npm run dev
```

Las rutas se declaran en `src/App.jsx` y las páginas están en `src/pages/`. La portada está en `/`. Las rutas `/terapia-online` y `/consulta-en-madrid` seleccionan la modalidad en la portada. El selector ES / EN usa `?lang=en` para la versión en inglés.

Todas las rutas usan `src/components/PageLayout/PageLayout.jsx`. Este componente mantiene la cabecera y el pie y muestra el contenido de cada página dentro de `<Outlet />`. Los componentes y las páginas tienen su propia carpeta con el JSX y los estilos correspondientes.

Edita los textos en español e inglés, los datos de contacto y el contenido del blog en `src/data/`. Los datos compartidos del sitio están en `src/data/site.js`.

La ruta `/sobre` presenta a Cristina de Armas. La ruta `/pedir-cita` muestra un aviso hasta que se defina el canal de reserva. Las rutas desconocidas muestran la página 404 con un enlace para volver al inicio.

## Build y alojamiento en Hostinger

```bash
npm run build
npm run preview
```

`npm run build` genera `dist/`. Para publicar en la raíz del dominio con el alojamiento web de Hostinger, sube el contenido de `dist/` a `public_html/`, incluido `.htaccess`. Esta regla sirve `index.html` al abrir o recargar una ruta como `/sobre`. El alojamiento solo necesita servir los archivos del build.
