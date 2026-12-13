---
inclusion: always
---

# Desansiarte — arteterapia

## Descripción

Sitio web institucional de una sola página para Desansiarte, un espacio de arteterapia acompañado por una facilitadora.

El sitio presenta qué es el espacio, cómo se trabaja con los recursos artísticos, qué puede abrir ese proceso y cómo escribirle. No es una aplicación: no tiene formularios con envío, cuentas de usuario ni datos dinámicos.

## Perfil de visitante ideal

El visitante es una persona que busca un espacio de bienestar emocional o quiere entender qué es la arteterapia antes de acercarse.

- Llega desde Instagram, Facebook, una recomendación o una búsqueda.
- Quiere sentir, en la primera pantalla, que este lugar trabaja con lo que las palabras no alcanzan.
- Quiere ver con qué recursos se trabaja, sin que le pidan saber dibujar.
- Quiere encontrar el mail o las redes sin recorrer varias páginas.

## Personas

### Lucía, llega desde el celular

Lucía tiene 36 años. Hace tiempo que no encuentra cómo decir lo que le pasa. Ve una publicación de Desansiarte en Instagram y abre el sitio en el teléfono. Busca un lenguaje claro, imágenes de la práctica y un modo directo de escribir.

### Martín, llega desde la computadora

Martín tiene 50 años. Alguien cercano le habló del espacio. Quiere entender qué se hace en un encuentro y si la arteterapia reemplaza una terapia. Lee con calma y escribe desde el mail del footer.

## Necesidades del visitante

- Entender qué es Desansiarte.
- Conocer los recursos con los que se trabaja.
- Saber a quién acompaña el espacio y qué no promete.
- Navegar directo a la parte de la página que le interesa.
- Encontrar Instagram, Facebook y el mail.

## Objetivos del producto

- Comunicar que Desansiarte es un espacio de arteterapia, acompañado por una facilitadora.
- Transmitir tranquilidad, creatividad y cercanía.
- Mostrar la propuesta artística de forma visual y ordenada.
- Facilitar el contacto por mail y por las redes.

## Alcance

El sitio es una sola página con header, tres secciones de cuerpo y footer. Los detalles están en `.kiro/specs/sitio-institucional/`.

La identidad visual está en `.kiro/skills/brand-design/SKILL.md`.

### Estructura de la página

El recorrido responde tres preguntas, en este orden:

1. **Inicio.** Qué es este espacio y por qué el arte cuando faltan las palabras.
2. **La propuesta.** Cómo se trabaja y con qué recursos. Va al medio porque son cuatro caminos paralelos: pintura, collage y modelado, escritura, música y movimiento. Las tarjetas se animan cada vez que el puntero pasa por encima. Mirar el panorama completo, el burnout, las enfermedades crónicas y los cuidadores familiares viven en la introducción de esta sección.
3. **El bienestar.** Para qué puede servir el proceso y a quién acompaña. Cierra la página antes del contacto, con cinco beneficios en lista y una frase clara: el arte acompaña y no reemplaza un tratamiento cuando hace falta.

- **Header:** fondo lila, logo y enlaces a las tres secciones y al footer.
- **Footer:** mismo lila, logo más chico, Instagram, Facebook y el mail. Es el destino del enlace Contacto. No hay una cuarta sección de cuerpo.

### Recursos de marca

- Logo: `src/assets/logo.png`.
- Ícono del sitio (favicon): `public/desansiarte.ico`.
- Imágenes de la práctica: `src/assets/imagenes/`.

### Contacto

- Instagram: `https://www.instagram.com/desansiarte/`
- Facebook: `https://www.facebook.com/p/Desansiarte-Arteterapia-61593527292800/`
- Mail: `desansiartesm@gmail.com`

### Fuera de alcance

- Más de una página o rutas.
- Backend, formularios con envío, blog, autenticación o panel de administración.
- Sección de tecnologías, stack o posicionamiento como equipo de software.
- Teléfonos y LinkedIn: no forman parte del contacto de este sitio.
- Un listado de diagnósticos como oferta del espacio.

## Principios de experiencia de usuario

- Contenido en español rioplatense.
- Navegación simple: cada enlace del header lleva a una zona de la misma página.
- Textos breves, cálidos y concretos. Una persona entiende el espacio sin conocer la arteterapia.
- Diseño responsive, con enfoque mobile-first.
- La primera pantalla alcanza para leer el mensaje. La imagen de Inicio no empuja ese mensaje fuera de la vista en el teléfono: en móvil va debajo de los botones.
- Las animaciones de fondo no compiten con el texto. Las tarjetas del medio se mueven solo al pasar el mouse, y el contenido se lee igual sin ese movimiento.
- Se debe utilizar la skill de diseño de marca ubicada en `.kiro/skills/brand-design/SKILL.md`.
