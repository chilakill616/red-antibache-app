const LOCALE = 'es-MX';

const dateFormatter = new Intl.DateTimeFormat(LOCALE, {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const timeFormatter = new Intl.DateTimeFormat(LOCALE, {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

export const formatReportDate = (isoDate: string): string => {
  const formatted = dateFormatter.format(new Date(isoDate));
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
};

export const formatReportTime = (isoDate: string): string => {
  const formatted = timeFormatter.format(new Date(isoDate));
  return `${formatted} hrs`;
};

export const generateReportFolio = (id: string): string => {
  let hash = 0;
  for (let i = 0; i < id.length; i += 1) {
    hash = (hash * 31 + id.charCodeAt(i)) % 1000;
  }
  const folioNumber = (hash + 100) % 900 + 100;
  return `RB-${folioNumber}`;
};
