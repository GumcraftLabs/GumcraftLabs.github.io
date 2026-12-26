export type App = {
  slug: string;
  name: string;
  summary: string;
  description: string[];
  highlights: string[];
  platforms: string[];
  icon: string;
  // Enlace a la ficha de Google Play. Vacío = no se muestra el botón.
  playUrl: string;
  // Ruta de la política de privacidad. Google Play pide que sea pública.
  privacyUrl?: string;
};

export const apps: App[] = [
  {
    slug: 'rep1up',
    name: 'Rep1UP',
    summary: 'Anota tu entrenamiento en segundos y recuerda lo que hiciste la última vez.',
    description: [
      'Rep1UP es tu entrenador de bolsillo. Registras cada serie al momento y la app te muestra lo que hiciste la vez anterior, para que sepas qué hacer hoy.',
      'Si quieres progresar, compara tu top-set y marca tus récords. Si solo quieres registrar, también vale: no todos los ejercicios tienen que subir.',
    ],
    highlights: [
      'Sin cuentas: todo se guarda en tu teléfono.',
      'Rutinas con ejercicios alternativos.',
      'Fuerza y cardio, cada uno con sus métricas.',
      'Historial por semana, mes y año.',
      'Respaldo en JSON, análisis en Excel y reporte en PDF.',
      'En español e inglés, con tema claro y oscuro.',
    ],
    platforms: ['Android'],
    icon: '/apps/rep1up/icon.png',
    playUrl: '',
    privacyUrl: '/apps/rep1up/privacidad/',
  },
  {
    slug: 'jack45',
    name: 'Jack45',
    summary: 'Tu música, sin peso. Un cliente de escritorio para Spotify, liviano y nativo.',
    description: [
      'Jack45 es un cliente de escritorio para Spotify escrito en Rust. No usa navegador, WebView ni Electron: abre rápido y gasta poca memoria.',
      'Trae inicio, búsqueda, tu biblioteca y DJ Jack, que arma sets con tu música y te cuenta qué viene. Está en desarrollo y su código es abierto.',
    ],
    highlights: [
      'Nativo: sin navegador, WebView ni Electron.',
      'Inicio, búsqueda y toda tu biblioteca.',
      'DJ Jack: sets armados con tu propia música.',
      'Mini reproductor siempre visible.',
      'Teclas multimedia, también desde otras ventanas.',
      'En español e inglés, con tema claro y oscuro.',
    ],
    platforms: ['Windows', 'Linux', 'macOS'],
    icon: '/apps/jack45/icon.svg',
    playUrl: '',
    site: { url: 'https://gumcraftlabs.github.io/jack45/', live: false },
    repoUrl: 'https://github.com/GumcraftLabs/jack45',
    disclaimer: 'Requiere Spotify Premium. Jack45 es independiente y no está afiliado a Spotify.',
  },
];
