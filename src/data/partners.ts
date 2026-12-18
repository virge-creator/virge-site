import type { Lang } from '../i18n';

export interface Partner {
  name: string;
  url: string;
  /** File in public/images/partners/, with its real pixel dimensions. Shown on a white tile. */
  logo: { file: string; width: number; height: number };
  description: Record<Lang, string>;
}

/** Network partners, in display order on the homepage teaser and /partners/. */
export const partners: Partner[] = [
  {
    name: 'SURF',
    url: 'https://www.surf.nl/',
    logo: { file: 'surf.png', width: 306, height: 156 },
    description: {
      en: 'SURF is the IT cooperative of Dutch education and research, in which member institutions jointly develop, procure and improve digital services.',
      nl: 'SURF is de ict-coöperatie van het Nederlandse onderwijs en onderzoek, waarin instellingen samen digitale diensten ontwikkelen, inkopen en vernieuwen.',
    },
  },
  {
    name: 'GÉANT',
    url: 'https://geant.org/',
    logo: { file: 'geant.png', width: 407, height: 115 },
    description: {
      en: 'GÉANT is the collaboration of European national research and education networks, and connects researchers, academics and students through a pan-European network.',
      nl: 'GÉANT is het samenwerkingsverband van Europese nationale onderzoeks- en onderwijsnetwerken en verbindt onderzoekers, docenten en studenten via een pan-Europees netwerk.',
    },
  },
  {
    name: 'Toren 7',
    url: 'https://toren7.nl/',
    logo: { file: 'toren-7.png', width: 366, height: 200 },
    description: {
      en: 'Toren 7 provides IT services for small and medium-sized businesses, from cybersecurity and cloud services to digital workplaces.',
      nl: 'Toren 7 levert IT-diensten voor het mkb, van cybersecurity en cloud tot digitale werkplekken.',
    },
  },
];
