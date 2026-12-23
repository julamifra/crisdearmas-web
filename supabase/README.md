# Backend de Cris Web

## Panel de administración

- **Acceso.** Hostinger sirve la aplicación React. El panel se abre escribiendo `/admin` y queda fuera de la navegación y del sitemap. Supabase Auth gestiona el acceso por correo y contraseña con un segundo factor TOTP. Las cuentas se dan de alta de forma controlada y la base de datos comprueba que la cuenta pertenece al equipo administrador y que la sesión ha verificado el segundo factor (`aal2`). El navegador solo recibe la URL y la clave publicable de Supabase.
- **Blog.** El panel permite editar borradores y publicar artículos. La web pública solo puede leer artículos publicados. Conservaremos las URL y los slugs al importar los artículos actuales de `src/pages/BlogPage/articles.js`.
- **Reservas.** El panel gestiona disponibilidad y citas. Cuando se habilite la reserva pública en `/pedir-cita`, la API devolverá únicamente horarios disponibles. Una operación transaccional en Postgres comprobará el horario y evitará que se confirme dos veces. El público y el personal autorizado tendrán permisos distintos. Guardaremos solo los datos de contacto necesarios para gestionar la cita y su estado.

El login y el control de acceso viven en `src/pages/AdminPage/` y en la migración `admin_access`. El blog y las reservas se incorporarán después. Antes de diseñar las tablas de reservas se concretarán la duración de las citas, el flujo de confirmación, las cancelaciones y las notificaciones.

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
