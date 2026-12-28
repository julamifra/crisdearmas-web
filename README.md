# Cris Web

Web estática con React, Vite, Tailwind CSS y React Router. Usa Node.js 24 para desarrollo.

## Desarrollo local

```bash
npm ci
npm run dev
```

Las rutas se declaran en `src/App.jsx` y las páginas están en `src/pages/`. La portada está en `/`. Las rutas `/terapia-online` y `/consulta-en-madrid` seleccionan la modalidad en la portada. El selector ES / EN usa `?lang=en` para la versión en inglés.

Las rutas públicas usan `src/components/PageLayout/PageLayout.jsx`. Este componente mantiene la cabecera y el pie y muestra el contenido de cada página dentro de `<Outlet />`. Los componentes y las páginas tienen su propia carpeta con el JSX y los estilos correspondientes.

Los datos compartidos están en `src/data/`, con la marca y el perfil en `site.js`, los canales de contacto en `contact.js` y el modelo del blog en `blog/blogModel.js`. Los textos compartidos en español e inglés y las opciones de idioma están en `src/i18n/`.

El contenido propio de cada página o componente vive junto a su JSX. Los artículos se gestionan desde `/admin/blog` y se guardan en [Supabase](supabase/README.md#blog). Los borradores legales están en `src/pages/LegalPage/legalCopy.js` y la información de docencia del pie en `src/components/Footer/footerContent.js`.

Las llamadas a Supabase desde el frontend se agrupan en `src/services/`. `authService.js` gestiona el acceso al panel y `blog/` contiene las operaciones públicas, administrativas y de portadas. `src/hooks/useAsyncQuery.js` gestiona la carga, los errores y los reintentos de las consultas en React.

La ruta `/sobre` presenta a Cristina de Armas. La ruta `/pedir-cita` muestra un aviso hasta que se defina el canal de reserva. Las rutas desconocidas muestran la página 404 con un enlace para volver al inicio.

## Build y alojamiento en Hostinger

```bash
npm run build
npm run preview
```

`npm run build` genera `dist/`. Para publicar en la raíz del dominio con el alojamiento web de Hostinger, sube el contenido de `dist/` a `public_html/`, incluido `.htaccess`. Esta regla sirve `index.html` al abrir o recargar una ruta como `/sobre`. El alojamiento solo necesita servir los archivos del build.

## Inicializar el repo en otro proyecto de Supabase

Estos pasos preparan un proyecto **vacío** a partir del código del repo. Si quieres conservar las cuentas y los datos del proyecto anterior, sigue el procedimiento de copia y restauración y conserva el historial de migraciones. [Guía de migración de Supabase](https://supabase.com/docs/guides/platform/migrating-within-supabase).

Ejecuta los comandos de PowerShell desde la raíz del repo con Node.js 24. Para dar de alta a la primera administradora también necesitas el cliente `psql`.

### 1. Crear el proyecto y preparar el entorno

En el Dashboard de Supabase, crea el proyecto en la organización de destino y espera a que esté activo. Guarda la contraseña de Postgres en un gestor de contraseñas. En **Settings → General** encontrarás la referencia del proyecto. En **Settings → API Keys** encontrarás la clave publicable. La URL del proyecto también aparece en **Connect**.

Si todavía no tienes `.env.local`, copia la plantilla con `Copy-Item .env.example .env.local`. Completa estas cuatro variables con los valores del proyecto nuevo y el dominio del frontend. `.env.local` queda fuera de Git.

```dotenv
VITE_SUPABASE_URL=https://abcdefghijklmnopqrst.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_ejemplo
SUPABASE_PROJECT_REF=abcdefghijklmnopqrst
CRIS_WEB_SITE_URL=https://cris-web.example
```

`CRIS_WEB_SITE_URL` es el origen HTTPS donde se publicará la web, sin añadir `/admin`. El frontend usa la URL de Supabase y la clave publicable. La CLI usa la referencia y el dominio para resolver la configuración de producción.

### 2. Aplicar Auth y las migraciones

Sustituye `abcdefghijklmnopqrst` por la misma referencia que pusiste en `.env.local`.

```powershell
$projectRef = 'abcdefghijklmnopqrst'
npx.cmd --yes supabase@3.8.0 login
npx.cmd --yes supabase@3.8.0 config validate --resolve-env
npx.cmd --yes supabase@3.8.0 config diff "--remote=$projectRef"
```

Revisa el proyecto de destino y los cambios que muestra `config diff`. Desde la misma terminal, aplica los ajustes de Auth, que cierran el registro público y habilitan TOTP. Después aplica las migraciones, que crean las tablas, las funciones y las políticas de acceso.

```powershell
npx.cmd --yes supabase@3.8.0 config push "--remote=$projectRef"
npx.cmd --yes supabase@3.8.0 db push "--remote=$projectRef"
```

### 3. Dar de alta y verificar el primer acceso a `/admin`

En **Authentication → Users** del proyecto nuevo, añade la primera cuenta con correo y contraseña. Confirma su correo y copia su UUID. En **Connect → Session pooler**, copia el host de Postgres. Completa los tres marcadores del comando con el host, la referencia y el UUID del proyecto nuevo. `psql` te pedirá la contraseña de Postgres. El script concede el permiso a una cuenta confirmada y se puede repetir con el mismo UUID. [Conexión a Postgres en Supabase](https://supabase.com/docs/guides/database/connecting-to-postgres#shared-pooler-session-mode).

```powershell
psql -W 'host=<host-del-pooler> port=5432 dbname=postgres user=postgres.<referencia> sslmode=require' `
  -v 'admin_user_id=<UUID-de-Auth>' -f supabase/scripts/grant-admin.sql
```

Ejecuta `npm.cmd ci` y `npm.cmd run dev`. Abre `http://localhost:5173/admin`, inicia sesión y escanea el QR con tu app autenticadora. Cierra sesión y vuelve a entrar para comprobar que se pide el código de seis dígitos. Después genera el build con `npm.cmd run build` y publícalo siguiendo los [pasos de Hostinger](#build-y-alojamiento-en-hostinger).

### 4. Conectar GitHub Actions al nuevo destino

En **Settings → Environments** de GitHub, crea o abre `supabase-production` y limita el despliegue a `main`. Configura `SUPABASE_PROJECT_REF` y `CRIS_WEB_SITE_URL` como variables del entorno y guarda `SUPABASE_ACCESS_TOKEN` como secreto. Usa un token de Supabase con acceso al proyecto nuevo. [Tokens de Supabase](https://supabase.com/dashboard/account/tokens).

Cuando el workflow esté en `main`, lánzalo desde **Actions → Deploy Supabase → Run workflow** para verificar el destino. Aplica las migraciones y publica las Edge Functions cuando las hay. Para aplicar cambios de Auth se usa el `config push` del paso 2.

El registro del aprovisionamiento y las instrucciones para trabajar con el backend local están en la [guía de Supabase del repo](supabase/README.md).
