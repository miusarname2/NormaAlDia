// Datos de contacto y precios. Cambia los tres TODO antes de publicar.

export const SITE = {
  name: 'NormaAlDia',
  owner: 'OMAG Cloud',
  city: 'Bucaramanga, Colombia',
  siteUrl: 'https://www.normaaldia.com',
  appUrl: 'https://app.normaaldia.com',
  email: 'oscar@normaaldia.com',

  whatsappNumber: '573028439871',
  whatsappDisplay: '+57 302 843 9871',

  calUrl: 'https://cal.com/mandao-oscarm/15min',

  web3formsKey: 'e7913db1-891c-45a6-9370-8d4f24a0f476',

  trialDays: 15,
  founderPrice: '$89.000',
  founderSlots: 5,
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
