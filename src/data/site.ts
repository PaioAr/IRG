export const SITE = {
  name: 'Instituto Ricardo Güiraldes',
  shortName: 'IRG Banfield',
  foundedYear: 1969,
  currentCycle: '2026–2027',
  tagline: 'Nivel Secundario en Banfield. Más de 55 años formando generaciones.',
  officialValuesQuote:
    'Nuestro escudo, nuestra identidad, engloba los valores que sostenemos a diario con nuestros estudiantes: Integridad – Respeto – Generosidad (IRG).',
  values: [
    {
      letter: 'I',
      title: 'Integridad',
      description: 'Coherencia ética, responsabilidad frente al estudio y compromiso con la palabra dada.',
    },
    {
      letter: 'R',
      title: 'Respeto',
      description: 'Clima de trabajo y respeto mutuo, cuidado de los vínculos y aceptación de la diversidad.',
    },
    {
      letter: 'G',
      title: 'Generosidad',
      description: 'Acompañamiento solidario y participación activa en la vida cotidiana de la comunidad.',
    },
  ],
  contact: {
    address: 'Domingo French 267',
    postalCode: 'B1828HKE',
    city: 'Banfield, Provincia de Buenos Aires',
    landmark: 'A metros de Av. Hipólito Yrigoyen',
    phones: [
      { label: '4242-0358', href: 'tel:+541142420358' },
      { label: '4202-6748', href: 'tel:+541142026748' },
    ],
    email: 'secretaria@irgbanfield.com',
    hours: {
      gerencia: 'Lunes a viernes de 08:00 a 16:30 hs',
      secretaria: 'Lunes a viernes de 08:00 a 11:00 hs',
      inscripciones: 'Lunes a viernes de 09:00 a 11:00 y de 14:00 a 16:00 hs',
    },
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3278.5193116326273!2d-58.40045498513485!3d-34.742508972361165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcd29e3742a921%3A0x5cdbe628d6d29c86!2sDomingo+French+267%2C+B1828HKE+Banfield%2C+Buenos+Aires!5e0!3m2!1ses-419!2sar!4v1522086646962',
    peClub: {
      name: 'Gazcón Lawn Tennis Club',
      address: 'Berutti 640 (acceso por Alberto Larroque 653), Banfield',
      mapEmbedUrl:
        'https://www.google.com/maps?q=Alberto+Larroque+653,+Banfield,+Buenos+Aires&output=embed',
    },
  },
  legacyDocsBaseUrl: 'http://www.irgbanfield.com',
} as const;

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Inicio', href: '/' },
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'Reserva de vacante', href: '/reserva' },
  {
    label: 'Cartelera',
    href: '/cartelera',
    children: [
      { label: 'Novedades y comunicados', href: '/cartelera', description: 'Avisos y vida escolar' },
      { label: 'Horarios', href: '/horarios', description: 'Turnos, Ed. Física y Ciudadanía' },
      { label: 'Actividades y evaluaciones', href: '/actividades', description: 'Guías por turno y año' },
      { label: 'Acuerdo de Convivencia (AIC)', href: '/aic', description: 'Marco de convivencia escolar' },
      { label: '24 de Marzo · Memoria', href: '/memoria', description: 'Fechas conmemorativas' },
    ],
  },
  { label: 'RRHH', href: '/rrhh' },
  { label: 'Contacto', href: '/contacto' },
];

export const FOOTER_LINKS = [
  { label: 'Inicio', href: '/' },
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'Reserva de vacante', href: '/reserva' },
  { label: 'Horarios', href: '/horarios' },
  { label: 'Cartelera', href: '/cartelera' },
  { label: 'AIC', href: '/aic' },
  { label: 'RRHH', href: '/rrhh' },
  { label: 'Contacto y ubicación', href: '/contacto' },
];
