<p align="center">
  <img src="src/assets/encabezado-readme.png" alt="Desansiarte — arteterapia" width="100%" />
</p>

# Desansiarte — arteterapia

Sitio institucional de Desansiarte, un espacio de arteterapia. Es una sola página, hecha con React, Vite y Tailwind CSS, sin backend propio. El formulario de Contacto se envía desde el navegador a Formspree.

La página tiene cuatro secciones —Inicio, La propuesta, El bienestar y Contacto— y un pie con las redes, el mail y el copyright. El sitio publicado está en [desansiarte.web.app](https://desansiarte.web.app/).

## Requisitos

- [Node.js](https://nodejs.org/) versión 20 o superior (se recomienda la versión LTS).
- [Git](https://git-scm.com/) para clonar el repositorio.

Para verificar que están instalados, ejecuta en la terminal:

```bash
node -v
npm -v
git --version
```

## Cómo correrlo en localhost

### 1. Entrar a la carpeta del proyecto

```bash
cd desansiarte
```

### 2. Instalar las dependencias

```bash
npm install
```

Este paso descarga las librerías del proyecto en la carpeta `node_modules`. Solo es necesario la primera vez.

### 3. Iniciar el servidor de desarrollo

```bash
npm run dev
```

La terminal mostrará una dirección similar a `http://localhost:5173/`. Ábrela en el navegador para ver el sitio.

Para detener el servidor, presiona `Ctrl + C` en la terminal.

## Otros comandos útiles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo en localhost. |
| `npm run build` | Genera la versión de producción en la carpeta `dist/`. |
| `npm run preview` | Sirve en local la carpeta `dist/` después del build. |
| `npm run lint` | Revisa el código con ESLint. |
| `npm test` | Ejecuta las pruebas con Vitest. |

## Estructura básica

```
desansiarte/
├── public/
│   └── desansiarte.ico
├── src/
│   ├── assets/      # Logo e imágenes de la práctica
│   ├── components/  # Encabezado, secciones y pie de página
│   ├── data/        # Textos, imágenes y datos de contacto
│   └── hooks/       # Sección activa del menú
├── index.html
└── package.json
```

Los textos de la página viven en `src/data/`. El mail, las redes y el formulario de contacto están en `src/data/contacto.js`.

## Solución de problemas

- **`npm` no se reconoce como comando:** instala Node.js y vuelve a abrir la terminal.
- **El puerto 5173 está ocupado:** Vite usará automáticamente otro puerto. Revisa la dirección que aparece en la terminal.
- **Errores después de cambiar de rama o actualizar el proyecto:** vuelve a ejecutar `npm install`.
