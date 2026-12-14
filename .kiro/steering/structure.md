---
inclusion: always
---

# Organización del proyecto

## Estructura general

Organizar el código dentro de `src` utilizando las siguientes carpetas:

- `components/`: componentes visuales reutilizables y las secciones de la página.
- `hooks/`: hooks personalizados de React.
- `data/`: textos, enlaces y listas que muestra la página.
- `assets/`: el logo y las imágenes que se importan desde los componentes.

El ícono del sitio (favicon) está fuera de `src`, en `public/`, porque se referencia con una URL fija desde `index.html`.

No se crean `pages/`, `services/` ni `utils/`: el sitio es una sola página y el envío del formulario vive en `SeccionContacto`. Se agregan solo si un requerimiento lo justifica.

## Archivos previstos

```
index.html
public/
  desansiarte.ico
src/
  main.jsx
  App.jsx
  index.css
  components/
    Encabezado.jsx
    FondoAnimado.jsx
    SeccionInicio.jsx
    SeccionPropuesta.jsx
    SeccionBienestar.jsx
    SeccionContacto.jsx
    PieDePagina.jsx
  hooks/
    useSeccionActiva.js
  data/
    enlacesNavegacion.js
    inicio.js
    propuesta.js
    bienestar.js
    contacto.js
  assets/
    logo.png
    imagenes/
      inicio.webp
      pintura.webp
      collage.webp
      escritura.webp
      movimiento.webp
```

## Responsabilidades

### Components

Contienen el encabezado, el pie de página, las cuatro secciones del cuerpo y el fondo animado de Inicio. Cada sección es un componente con su propio `id` de ancla. El id `contacto` vive en `SeccionContacto`, no en el footer.

`SeccionPropuesta` muestra las cuatro tarjetas. `SeccionBienestar` muestra la lista de beneficios. `SeccionContacto` muestra el formulario y los dibujos de los costados. No comparten un mismo componente de tarjeta: el hover repetible pertenece solo al medio.

### Hooks

Contienen lógica reutilizable de React, como detectar qué sección está visible para marcar el enlace activo del header.

### Data

Contiene los enlaces de navegación, el texto de Inicio, los recursos de la propuesta, los beneficios y los datos de contacto. Cambiar un texto o una imagen no debe requerir tocar los componentes.

### Assets

Contiene el logo de Desansiarte (`logo.png`) y las imágenes WebP de la práctica. Las imágenes van en `imagenes/`, un archivo por motivo, con el nombre en minúsculas. No hay carpeta de logos tecnológicos.

### Public

Contiene el favicon `desansiarte.ico`. Vite lo copia tal cual a la raíz del build y se referencia como `/desansiarte.ico`.

## Convenciones

- Utilizar nombres descriptivos.
- Componentes en PascalCase, con extensión `.jsx` y exportación nombrada.
- Hooks con prefijo `use`, datos y archivos auxiliares en camelCase.
- Mantener componentes pequeños y enfocados.
- Evitar duplicación de lógica y de estilos.
- No agregar carpetas o abstracciones innecesarias.
- Seguir una organización consistente en todo el proyecto.

## Principio general

Priorizar una arquitectura simple, comprensible y mantenible.

No introducir complejidad técnica que no esté justificada por los requerimientos de una página informativa.
