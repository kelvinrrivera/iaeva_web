export interface Author {
  name: string;
  role: string;
  bio: string;
  url: string;
}

export const AUTHORS = {
  kelvin: {
    name: 'Kelvin Rivera',
    role: 'Fundador de IAEVA',
    bio: 'Fundador de IAEVA, el asistente de WhatsApp con IA para clínicas. Trabaja en la automatización de la agenda y la recepción de centros de salud en España y Latinoamérica.',
    url: 'https://www.linkedin.com/in/kelvinrrivera/',
  },
} satisfies Record<string, Author>;
