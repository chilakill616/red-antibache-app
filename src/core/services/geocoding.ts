export interface GeoCoordinates {
  lat: number;
  lng: number;
}

const FORWARD_GEO_DELAY_MS = 500;
const REVERSE_GEO_DELAY_MS = 800;

/**
 * Simula una llamada a la API de Google Maps Reverse Geocoding o Mapbox.
 */
export const simulateReverseGeocoding = async (
  latitude: number,
  longitude: number,
): Promise<string> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (latitude > 19.045) {
        resolve('Blvd. Héroes del 5 de Mayo, Zona Histórica, Puebla, Pue.');
      } else if (longitude < -98.2) {
        resolve('Av. Juárez 2901, La Paz, Puebla, Pue.');
      } else if (latitude < 19.035 && longitude < -98.22) {
        resolve('Blvd. del Niño Poblano, Angelópolis, Puebla, Pue.');
      } else {
        resolve('Av. Juan de Palafox y Mendoza 14, Centro, Puebla, Pue.');
      }
    }, REVERSE_GEO_DELAY_MS);
  });
};

const normalizeSearchText = (text: string): string =>
  text
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

/**
 * Simula Forward Geocoding a partir de texto (colonias/calles de Puebla).
 */
export const simulateForwardGeocoding = async (
  searchText: string,
): Promise<GeoCoordinates | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const query = normalizeSearchText(searchText);

      if (!query) {
        resolve(null);
        return;
      }

      if (query.includes('angelopolis')) {
        resolve({ lat: 19.0305, lng: -98.2343 });
        return;
      }

      if (query.includes('zocalo')) {
        resolve({ lat: 19.0414, lng: -98.1963 });
        return;
      }

      if (query.includes('la paz')) {
        resolve({ lat: 19.0485, lng: -98.2238 });
        return;
      }

      resolve(null);
    }, FORWARD_GEO_DELAY_MS);
  });
};
