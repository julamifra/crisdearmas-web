# Backend de Cris Web

## Panel de administración

- **Acceso.** Hostinger sirve la aplicación React. El panel se abre escribiendo `/admin` y queda fuera de la navegación y del sitemap. Supabase Auth gestiona el acceso por correo y contraseña con un segundo factor TOTP. Las cuentas se dan de alta de forma controlada y la base de datos comprueba que la cuenta pertenece al equipo administrador y que la sesión ha verificado el segundo factor (`aal2`). El navegador solo recibe la URL y la clave publicable de Supabase.
- **Blog.** El panel permite crear, listar, editar, publicar, retirar y eliminar artículos bilingües. Las operaciones privadas requieren pertenecer al equipo administrador y haber verificado MFA. El blog público consulta únicamente la versión publicada.
- **Reservas.** El panel gestiona disponibilidad y citas. Cuando se habilite la reserva pública en `/pedir-cita`, la API devolverá únicamente horarios disponibles. Una operación transaccional en Postgres comprobará el horario y evitará que se confirme dos veces. El público y el personal autorizado tendrán permisos distintos. Guardaremos solo los datos de contacto necesarios para gestionar la cita y su estado.

El login y el control de acceso viven en `src/pages/AdminPage/` y en la migración `admin_access`. Antes de diseñar las tablas de reservas se concretarán la duración de las citas, el flujo de confirmación, las cancelaciones y las notificaciones.

## Blog

El [diseño del blog](blog-design.md) describe el modelo y los permisos. La migración `blog_backend` crea el esquema, las operaciones y el bucket privado `blog-covers`. El blog empieza vacío y todo su contenido se crea desde el panel y se guarda en Supabase. La función `blog-cover` sirve portadas publicadas mediante los permisos del visitante. Al abrir el listado de administración, el panel puede limpiar hasta 50 portadas de más de 24 horas sin referencias en el borrador ni en la publicación. La retirada de un artículo impide el acceso público a la portada en peticiones nuevas si ninguna publicación la referencia.

Publica primero el backend con **Deploy Supabase** y después el build de Hostinger con `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY` del mismo proyecto. El workflow detecta las migraciones, la función y su configuración en `main`.

### Comprobaciones locales

Tras `supabase start` y `supabase db reset`, ejecuta `psql "$LOCAL_SUPABASE_DB_URL" -f tests/blogBackend.sql`, con la URL de base de datos local que muestra `supabase status`. La prueba verifica que el blog arranca vacío, los permisos de roles, la publicación, la privacidad de borradores y portadas, los cambios de URL, los conflictos y el borrado. Los datos de prueba se revierten al terminar. Ejecuta también `node --test tests/blogDraft.test.js` y `npm run build` con Node.js 24.

## Desarrollo local

Para probar el frontend con un proyecto alojado, copia `.env.example` a `.env.local` y completa `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY` con la URL y la clave publicable del proyecto. Vite lee esos valores en desarrollo y al generar el build para Hostinger. Abre `http://localhost:5173/admin` con `npm run dev`.

Para trabajar con una base de datos local, ejecuta `supabase start` desde la raíz con Docker y Supabase CLI `3.8.0`. Usa las credenciales públicas locales que muestra `supabase status` en `.env.local`.

| Ruta | Contenido que se versiona |
| --- | --- |
| `config.jsonc` | Configuración de Supabase Auth con la referencia y el dominio del entorno. |
| `migrations/` | Cambios SQL de tablas, permisos, políticas RLS y funciones de Postgres. |
| `functions/` | Edge Functions, con un `index.ts` por función. |
| `scripts/grant-admin.sql` | Alta reproducible de una cuenta existente y confirmada como administradora. |

Crea los cambios de esquema con `supabase migration new <nombre>` y pruébalos en la instancia local con `supabase db reset`. Añade una nueva migración para cambiar algo que ya se aplicó en producción. Los ficheros de entorno y el estado de enlace de la CLI quedan fuera de Git.

## Activar el primer acceso

El README principal explica cómo [inicializar un proyecto nuevo](../README.md#inicializar-el-repo-en-otro-proyecto-de-supabase) y [dar de alta el primer acceso a `/admin`](../README.md#3-dar-de-alta-y-verificar-el-primer-acceso-a-admin). La comprobación de acceso en Postgres devuelve `authorized` cuando la cuenta está autorizada y la sesión tiene `aal2`.

## Despliegue en Supabase

Las instrucciones para configurar el entorno de despliegue están en el [README principal](../README.md#4-conectar-github-actions-al-nuevo-destino). La CLI abre una sesión temporal en Postgres mediante el token de Supabase.

El workflow **Deploy Supabase** se ejecuta cuando llegan a `main` cambios de migraciones, funciones, configuración o del propio workflow. También se puede lanzar desde **Actions → Deploy Supabase → Run workflow**, seleccionando `main`. Valida `config.jsonc`, aplica las migraciones pendientes y publica las Edge Functions cuando las haya. Las ejecuciones usan la última versión de `main` y se ejecutan de una en una.

Los ajustes de Auth se aplican con `supabase config push` tras revisar el diff de producción.

## Trasladar el backend

- **Proyecto nuevo.** Sigue los pasos de [inicialización desde el repo](../README.md#inicializar-el-repo-en-otro-proyecto-de-supabase).
- **Proyecto con datos que se deben conservar.** Usa el procedimiento de copia y restauración para transferir los datos y las cuentas de Auth. Si la copia incluye el esquema, conserva también el historial de migraciones para que el workflow pueda continuar desde la misma versión. Guarda las copias fuera de Git y configura en el destino sus propias claves, el dominio y los secretos. [Guía de migración de Supabase](https://supabase.com/docs/guides/platform/migrating-within-supabase).

## Aprovisionamiento inicial

- Se creó **Cris Web** en la organización **IOAmigo**, región **París** (`eu-west-3`), con PostgreSQL 17 y referencia `wspcyoaqludwzxulixmj`. El origen inicial del frontend es `https://relevant-darkgoldenrod-jellyfish-69.hostingersite.com`.
- Se aplicó `migrations/20261223213753_admin_access.sql` con esa misma versión en el historial remoto.
- Se concedió acceso a la primera cuenta confirmada de Auth. El procedimiento quedó definido en `scripts/grant-admin.sql`. El UUID pertenece a los datos del proyecto de origen.

Documentación de referencia de [despliegues con Supabase CLI](https://supabase.com/docs/guides/local-development/cli/migrating-to-v3), [MFA en Supabase Auth](https://supabase.com/docs/guides/auth/auth-mfa) y [entornos de GitHub Actions](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments).
