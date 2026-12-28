# Diseño del backend del blog

## Almacenamiento

Supabase es la única fuente de artículos. El blog inicializa sus tablas vacías. React en Hostinger consulta Supabase para el listado y el detalle públicos y usa la sesión del panel para administrar los artículos. El editor usa estado de React mientras se escribe. Un guardado confirmado queda disponible desde cualquier navegador autorizado.

## Modelo de datos

| Tabla propuesta | Contenido |
| --- | --- |
| `blog.posts` | UUID estable, borrador bilingüe, versión de edición, primera fecha de publicación y fechas de creación y actualización. |
| `blog.publications` | Una fila por artículo visible, con una copia del contenido publicado, slugs canónicos en español e inglés, categoría, destacado y fechas públicas. La clave primaria es el UUID del artículo. |
| `blog.slugs` | Registro de nombres de URL por idioma, con el UUID del artículo y marcas que indican si lo usa el borrador actual y si se ha publicado alguna vez. La clave única es `(language, slug)`. |

El borrador y la copia publicada conservan los campos del editor. Autor, categoría, portada y destacado son comunes. Título, resumen, slug, SEO, texto alternativo, cuerpo y referencias son específicos de cada idioma. El cuerpo sigue siendo un documento JSON de TipTap. El contenido se guarda en `jsonb`, con columnas tipadas para identidad, fechas, versión y el registro de URLs. La transacción de publicación comprueba que los slugs canónicos pertenecen al artículo publicado.

Solo puede haber un artículo publicado destacado, garantizado mediante un índice único parcial. La publicación que cambia el destacado se ejecuta en una transacción y actualiza también el borrador del artículo previamente destacado, como hace hoy el editor. Ese cambio incrementa su versión para detectar si alguien lo estaba editando.

## Operaciones y permisos

| Operación | Resultado |
| --- | --- |
| Listar o abrir en el panel | Devuelve resúmenes para el listado y el borrador completo al abrirlo. Conserva la búsqueda por título en ambos idiomas y los filtros por estado. |
| Crear o guardar borrador | Acepta contenido incompleto y guarda ambos idiomas juntos. La reserva de un slug válido se actualiza al guardar y se libera cuando cambia si ese slug nunca se publicó. |
| Publicar | Valida en el servidor las dos traducciones, portada, autor, categoría, slugs, referencias y estructura del cuerpo. Actualiza el borrador, la copia pública, los slugs y el destacado en una transacción. Conserva la primera fecha de publicación y actualiza la fecha de modificación pública según el cambio editorial. |
| Retirar | Elimina la copia pública y conserva el borrador, la primera fecha de publicación y los slugs publicados. El artículo deja de aparecer en el listado y en el detalle público. |
| Borrar | Tras confirmar en el panel, elimina el artículo, su copia pública y sus rutas. Las portadas propias se limpian cuando quedan sin referencias. |
| Listar o abrir en el blog público | Devuelve solo publicaciones activas. El listado pide títulos, resúmenes, portada y metadatos de tarjeta. El detalle resuelve `(idioma, slug)` y devuelve el artículo, su URL canónica y la URL del otro idioma. Los slugs publicados anteriormente redirigen a la URL canónica mientras el artículo esté visible. |

Las escrituras reciben la versión que se cargó al abrir el editor o la confirmación de borrado. Si otra pestaña guardó antes, Supabase devuelve un conflicto y el editor conserva el texto que se estaba escribiendo. Las altas usan un UUID estable durante los reintentos para que una respuesta perdida no duplique el artículo. Las validaciones devuelven errores que el panel puede asociar al campo correspondiente.

Las tablas viven en un esquema fuera de los expuestos por la API. Las lecturas públicas se exponen mediante RPC con `security invoker`, permisos explícitos y RLS para consultar publicaciones y rutas de artículos visibles. Las lecturas privadas requieren `public.admin_access() = 'authorized'`, que comprueba la pertenencia al equipo y MFA (`aal2`). Las escrituras pasan por RPC transaccionales con la misma comprobación dentro de la función que modifica los datos. Si requieren privilegios elevados para mantener las escrituras fuera del alcance directo del cliente, la función elevada reside en el esquema privado, con permisos mínimos, `search_path` fijo y nombres de objetos cualificados. [Acceso actual](migrations/20261223213753_admin_access.sql) · [RLS de Supabase](https://supabase.com/docs/guides/database/postgres/row-level-security) · [Funciones de base de datos](https://supabase.com/docs/guides/database/functions)

## Portadas

Los archivos nuevos se guardan en un bucket privado de Supabase Storage con rutas únicas e inmutables. Se conserva el límite actual de 1,5 MB y los formatos de imagen admitidos. Las escrituras requieren acceso de administrador con MFA. Las portadas de borradores se previsualizan con acceso autenticado. Para las publicadas, una URL estable comprueba que la portada pertenece a una publicación visible y sirve el archivo con permisos de lectura pública limitados a esos objetos. Esa URL también permite usar la portada en los metadatos del artículo. Las rutas estáticas actuales y las URLs externas válidas siguen siendo referencias admitidas.

La subida y el guardado son operaciones distintas. Primero se sube el archivo y después se guarda su referencia. Una subida fallida conserva la portada anterior. Un fallo de base de datos permite reintentar el guardado sin volver a subir el archivo. La limpieza se hace mediante la API de Storage con un periodo de gracia para las subidas pendientes y comprueba referencias de borradores y publicaciones antes de borrar. [Permisos de Storage](https://supabase.com/docs/guides/storage/security/access-control)

## Orden de implementación

1. Crear las migraciones de tablas, restricciones, funciones y permisos. Verificar los casos de visitante, usuario sin permisos, administrador sin MFA y administrador con MFA.
2. Conectar listado, detalle, guardado, publicación, retirada y borrado en el panel, junto con las portadas. Distinguir carga, error y artículo inexistente. Probar conflictos entre dos pestañas y cambios de slug o de destacado.
3. Conectar el listado y el detalle públicos, incluido el selector de idioma. Verificar que un borrador de un artículo ya publicado no altera lo que ven los visitantes y que un artículo retirado o borrado deja de resolverse.
