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
];
