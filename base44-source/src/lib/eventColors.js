// Esemény színkódoló rendszer
// Két dimenzió: eseményforma (event_type) és tanfolyamkategória (category)

export const EVENT_TYPE_COLORS = {
  'Jelenléti tanfolyam': {
    primary: '#F97316',
    bg: '#FFF7ED',
    border: '#FDBA74',
    text: '#C2410C',
    label: 'Jelenléti',
    dot: '#F97316',
  },
  'Online tanfolyam': {
    primary: '#0EA5E9',
    bg: '#F0F9FF',
    border: '#7DD3FC',
    text: '#0369A1',
    label: 'Online',
    dot: '#0EA5E9',
  },
  'Webinár': {
    primary: '#A855F7',
    bg: '#FAF5FF',
    border: '#D8B4FE',
    text: '#7E22CE',
    label: 'Webinár',
    dot: '#A855F7',
  },
};

export const CATEGORY_COLORS = {
  'Google tanfolyam': {
    primary: '#3A7BF7',
    secondary: '#E84D4F',
    accent: '#F3BE35',
    success: '#34A86A',
    bar: 'linear-gradient(90deg, #3A7BF7, #E84D4F, #F3BE35, #34A86A)',
    label: 'Google',
  },
  'Canva képzés': {
    primary: '#18BFD6',
    secondary: '#7D5CFF',
    accent: '#E85CC8',
    bar: 'linear-gradient(90deg, #18BFD6, #7D5CFF, #E85CC8)',
    label: 'Canva',
  },
  'AI képzés': {
    primary: '#6B35D8',
    secondary: '#9B5CFF',
    accent: '#2E145C',
    bar: 'linear-gradient(90deg, #6B35D8, #9B5CFF)',
    label: 'AI',
  },
  'Okostelefon': {
    primary: '#1E6FD9',
    secondary: '#3AA7FF',
    accent: '#DCEEFF',
    bar: 'linear-gradient(90deg, #1E6FD9, #3AA7FF)',
    label: 'Okostelefon',
  },
  'Számítógépes alapismeretek': {
    primary: '#1E6FD9',
    secondary: '#3AA7FF',
    accent: '#DCEEFF',
    bar: 'linear-gradient(90deg, #1E6FD9, #3AA7FF)',
    label: 'Számítógép',
  },
  'UNAS / Webshop kihívás': {
    primary: '#26313D',
    secondary: '#66BCEB',
    accent: '#EAF7FF',
    bar: 'linear-gradient(90deg, #26313D, #66BCEB)',
    label: 'Webshop kihívás',
  },
  'Shoprenter': {
    primary: '#174F3A',
    secondary: '#66D38A',
    accent: '#E7F8EC',
    bar: 'linear-gradient(90deg, #174F3A, #66D38A)',
    label: 'Shoprenter',
  },
  'Weboldal kihívás': {
    primary: '#FF7A1A',
    secondary: '#6F3DFF',
    accent: '#FFF1E6',
    bar: 'linear-gradient(90deg, #FF7A1A, #6F3DFF)',
    label: 'Weboldal kihívás',
  },
  'Vállalkozói digitális alapok': {
    primary: '#24517F',
    secondary: '#D7B66A',
    accent: '#F6F1E5',
    bar: 'linear-gradient(90deg, #24517F, #D7B66A)',
    label: 'Vállalkozói alapok',
  },
};

export function getEventTypeColor(eventType) {
  return EVENT_TYPE_COLORS[eventType] || EVENT_TYPE_COLORS['Jelenléti tanfolyam'];
}

export function getCategoryColor(category) {
  return CATEGORY_COLORS[category] || CATEGORY_COLORS['AI képzés'];
}