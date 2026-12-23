// Antepone la ruta base del sitio (vacía en un dominio propio, /<repo>/ en GitHub Pages de proyecto).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string) => `${base}${path.startsWith('/') ? path : `/${path}`}`;
