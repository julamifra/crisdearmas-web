---
name: "psicohabit."
description: "Portada de Cristina de Armas, psicóloga sanitaria."
colors:
  primary: "#2D4358"
  ivory: "#F3F0E7"
  accent: "#CFA47E"
  deep-blue: "#172C3C"
  ink: "#0F2239"
  slate-light: "#526779"
  beige: "#E5D8CC"
  accent-dark: "#A67549"
  muted: "#65717C"
typography:
  nombre:
    fontFamily: "Jost, sans-serif"
    fontSize: "calc(7.25 * var(--unit))"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "0.018em"
  profesion:
    fontFamily: "Jost, sans-serif"
    fontSize: "calc(5.1 * var(--unit))"
    fontWeight: 440
    lineHeight: 1.15
    letterSpacing: "0.02em"
  modalidad:
    fontFamily: "Jost, sans-serif"
    fontSize: "max(0.9375rem, 4.12 * var(--unit))"
    fontWeight: 430
    lineHeight: 1.15
    letterSpacing: "0.008em"
rounded:
  indicador: "999px"
spacing:
  enlaces: "clamp(1rem, 3.5vw, 4rem)"
components:
  cita:
    textColor: "{colors.accent}"
    padding: "0 1.25em"
  cita-horizontal:
    textColor: "{colors.ivory}"
    padding: "0 1.25em"
  cita-hover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
  menu:
    backgroundColor: "{colors.deep-blue}"
    textColor: "{colors.ivory}"
    padding: "1rem 6.7vw 2rem"
  indicador-activo:
    backgroundColor: "{colors.accent}"
    rounded: "{rounded.indicador}"
  enfoque:
    textColor: "{colors.ivory}"
---

# Sistema de diseño de psicohabit.

## Overview

**Retrato de estudio**

La portada presenta a Cristina de Armas sobre un fondo azul de estudio. El logotipo claro y la presentación en marfil comparten el mismo fondo que el retrato.

El nombre encabeza la lectura. Le siguen la profesión, las modalidades de consulta y el enlace «Pedir cita».

- Retrato original de Cristina a gran escala.
- Jost variable con una jerarquía marcada por el tamaño.
- Acentos cálidos en la portada y en el pie de página.

## Colors

La paleta se define en `src/index.css`. El marfil es el fondo general y el azul tinta es el color del texto. El azul corporativo identifica las acciones sobre fondo claro y sirve de fondo al panel de contacto. El azul profundo cubre el pie de página y el menú desplegable de la portada.

Sobre fondos oscuros, usa marfil para el texto, beige para el texto secundario y el acento cálido para acciones, indicadores y foco. En las zonas claras, el azul pizarra identifica el texto secundario, el gris azulado delimita los campos y el acento oscuro marca separadores.

Los degradados de la portada usan los azules de la paleta. Los fondos fotográficos de Terapia, Blog y Contacto incorporan veladuras de marfil.

## Typography

La portada carga `/fonts/Jost-VariableFont_wght.ttf`. En vertical, la escala depende de `--unit`, calculada como `min(1vw, max(0.565svh, 3.5px))`. En horizontal, nombre, profesión y modalidad comparten el peso 400 y miden respectivamente `max(1.6rem, 2.85vw)`, `max(1.125rem, 1.75vw)` y `max(0.9375rem, 1.35vw)`.

### Páginas interiores

Aplica `.page-content` a las páginas interiores y reutiliza las variables de `src/components/PageLayout/PageLayout.css`. Toda la escala usa Jost variable. Los valores en píxeles de la tabla corresponden a una base de 16 px.

| Uso | Variable | Tamaño | Peso e interlineado |
| --- | --- | --- | --- |
| Título principal | `--page-title-size` | `clamp(1.5rem, 6vw, 2.5rem)` (24–40 px). A partir de 48 rem de ancho y con proporción mínima 6/5, `clamp(1.625rem, min(3.2vw, 5.5svh), 2.5rem)` (26–40 px). | 380 y 1.1 |
| Texto de lectura | `--page-body-size` | `clamp(1rem, min(2.25vw, 2.25svh), 1.125rem)` (16–18 px) | 400 y 1.4 |
| Subtítulos y nombres de opciones | `--page-body-size` | Misma escala que el texto de lectura | 500 y 1.15 |
| Texto secundario | `--page-small-size` | `0.9375rem` (15 px) | 400 y 1.25 |
| Etiquetas breves | `--page-label-size` | `0.8125rem` (13 px) | 400 y 1.25 |

Para organizar un bloque de contenido, usa `0.85rem` entre el título y la introducción, `1.25rem` entre grupos de contenido y `1.5rem` antes de la acción principal. Limita las introducciones breves a `50ch` y deja que el texto se ajuste al ancho disponible.

Usa `--page-body-size` para el texto de las acciones y el componente compartido `AppointmentButton` para «Pedir cita». Mantén una altura mínima de 44 px en los controles táctiles y comprueba la escala en móvil y escritorio.

## Layout

En vertical, la cabecera se superpone al retrato centrado. La presentación lleva una línea vertical a la izquierda y tres indicadores a la derecha.

Con una proporción mínima de 6/5, el texto y el retrato se colocan en paralelo a partir de 35rem de ancho. La línea vertical se sitúa al 9,1 % del ancho, el texto al 11,6 % y el centro del retrato al 70 %. Tres enlaces verticales junto al borde derecho señalan la modalidad y permiten cambiarla. A partir de 48rem con la misma proporción mínima, se despliega la navegación en una fila.

## Elevation & Depth

Un degradado oscurece el fondo. En vertical, la máscara del retrato lo difumina entre el 73 % y el 99 % de su altura. Las capas se distinguen sin sombras.

## Shapes

«Pedir cita» tiene extremos redondos y un contorno en el color de acción de la página. Los indicadores de modalidad son trazos verticales redondeados. El activo es más alto y grueso.

## Components

- **Navegación.** El menú subraya la ruta actual con el color de acción.
- **Pedir cita.** Incluye una flecha hacia la derecha. Al pasar el puntero, el fondo se rellena con el color de acción y el texto cambia en 200 ms. En la portada combina el acento cálido con texto azul tinta. En las páginas claras combina el azul corporativo con texto marfil.
- **Descubre mi enfoque.** En horizontal se sitúa abajo a la izquierda. Una línea precede al enlace y una flecha hacia abajo dentro de un círculo lo cierra.
- **Foco de teclado.** Un contorno de 2px usa el color de acción de la superficie y rodea el control con una separación de 4px.

## Do's and Don'ts

### Do

- Conserva el retrato de `/images/home/home-cristina.webp` y el logotipo de `/favicon/logo-psicohabit-light.svg`.
- Mantén una altura mínima de 44px en «Pedir cita».

### Don't

- Evita aplicar el fundido inferior al retrato en horizontal.
- Evita indicar la modalidad activa solo con el color.
