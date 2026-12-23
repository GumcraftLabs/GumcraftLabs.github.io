# Gumcraft Labs · sitio web

Sitio y portafolio de Gumcraft Labs: **Apps simples para tu día.**

En línea: https://gumcraftlabs.github.io/

Hecho con [Astro](https://astro.build), sin frameworks de UI ni CSS externos. Los colores, fuentes, espacios y radios vienen de los tokens de marca en `src/styles/tokens.css`.

## Requisitos

Node 22.23.4 o más nuevo (está fijado en `.nvmrc`).

```bash
nvm use
npm install
npm run dev
```

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor local en `localhost:4321` |
| `npm run build` | Genera el sitio estático en `dist/` |
| `npm run preview` | Sirve `dist/` para revisarlo antes de publicar |

## Estructura

```
public/
  brand/            logos y símbolo aprobados (no editar)
  apps/<slug>/      ícono de cada app
src/
  data/site.ts      lema, descripción, GitHub y correo de contacto
  data/apps.ts      las apps del portafolio
  layouts/          Base y Policy (políticas de privacidad)
  components/       Header, Footer, AppCard
  pages/            inicio, /apps/<slug>/ y 404
  styles/           tokens de marca y estilos globales
```

## Agregar una app

1. Copia su ícono a `public/apps/<slug>/icon.png`.
2. Agrega una entrada en `src/data/apps.ts`. Su página en `/apps/<slug>/` se crea sola.
3. Cuando esté en Google Play, completa `playUrl`: aparece el botón «Descargar en Google Play».
4. Su política de privacidad va en `src/pages/apps/<slug>/`: `privacidad.md` (español) y `privacy.md` (inglés), con la misma información en ambos. Actualiza `updated` al cambiarla y completa `privacyUrl` en `src/data/apps.ts`.

## Publicación

Cada push a `main` se publica solo en GitHub Pages (`.github/workflows/deploy.yml`). Las rutas internas pasan por `url()` de `src/lib/url.ts`, así que el sitio funciona igual si cambia la ruta base.

## Pendiente

- Correo de contacto: completar `email` en `src/data/site.ts`.
- Dominio propio (opcional): agregar `public/CNAME` y ajustar `site` en `astro.config.mjs`.
