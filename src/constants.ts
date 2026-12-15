export const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'cs', label: 'Čeština' },
  { code: 'git', label: 'Git' },
] as const;
export const THEMES = ['auto', 'light', 'dark'] as const;
export const DRAG_PRECISIONS = [15, 30, 60] as const;
export const CALENDAR_VIEWS = ['4d', 'w', 'm'] as const;
// ${location} is replaced with the event's location
export const MAP_PROVIDERS = {
  google: { label: 'Google Maps', url: 'https://www.google.com/maps/search/?api=1&query=${location}' },
  apple: { label: 'Apple Maps', url: 'https://maps.apple.com/?q=${location}' },
  osm: { label: 'OpenStreetMap', url: 'https://www.openstreetmap.org/search?query=${location}' },
  mapy: { label: 'Mapy.com', url: 'https://mapy.com/fnc/v1/search?query=${location}' },
} as const;
