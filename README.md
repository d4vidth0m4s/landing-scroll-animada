# Landing scroll animada

Invitación web construida con Astro, GSAP y Lenis. Incluye animaciones por scroll, una galería 3D autocontenida y música que comienza cuando la persona pulsa **Comencemos** (los navegadores bloquean el audio automático antes de una interacción).

## Requisitos

- Node.js `>=22.23.4` (ver `package.json`).
- npm compatible con el `package-lock.json` incluido.

## Desarrollo local

```sh
npm ci
npm run dev
```

Comandos disponibles:

```sh
npm run build    # genera la versión de producción en dist/
npm run preview  # sirve localmente la compilación de producción
```

Los archivos de la invitación —imágenes, GIF, galería y `piano song.mp3`— están en `public/` y se publican junto al sitio. Se incluyen en Git; `node_modules/`, `dist/` y los archivos de entorno no.

## Publicar en GitHub

Desde la raíz del proyecto, crea un repositorio vacío en GitHub (sin README, licencia ni `.gitignore`) y conecta su URL:

```sh
git add -A
git commit -m "Preparar landing Astro para publicación"
git branch -M main
git remote add origin https://github.com/USUARIO/REPOSITORIO.git
git push -u origin main
```

Si ya existe `origin`, actualiza su URL con `git remote set-url origin https://github.com/USUARIO/REPOSITORIO.git` en vez de volver a añadirlo. No subas archivos `.env` ni credenciales.

## Publicar en Vercel desde GitHub

1. En Vercel, importa el repositorio de GitHub y selecciona la raíz del proyecto.
2. Confirma el preset **Astro** y Node.js 24 o una versión que satisfaga el requisito del `package.json`.
3. Los valores de compilación son `npm run build` y `dist`. Vercel detecta Astro y configura el despliegue estático automáticamente; este proyecto no necesita adaptador de servidor ni variables de entorno.
4. Pulsa **Deploy**. Los futuros `git push` a la rama conectada activarán nuevos despliegues.

Guía oficial: [Astro en Vercel](https://vercel.com/docs/frameworks/frontend/astro).
