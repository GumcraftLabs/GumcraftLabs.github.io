# Gumcraft Labs · sitio web

Sitio y portafolio de Gumcraft Labs: **Apps simples para tu día.**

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
  layouts/Base.astro
  components/       Header, Footer, AppCard
  pages/            inicio, /apps/<slug>/ y 404
  styles/           tokens de marca y estilos globales
```

## Agregar una app

1. Copia su ícono a `public/apps/<slug>/icon.png`.
2. Agrega una entrada en `src/data/apps.ts`. Su página en `/apps/<slug>/` se crea sola.
3. Cuando esté en Google Play, completa `playUrl`: aparece el botón «Descargar en Google Play».

## Pendiente

- Correo de contacto: completar `email` en `src/data/site.ts`.
- Dominio y hosting: ajustar `site` en `astro.config.mjs`.
