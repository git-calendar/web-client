const urlRegex = /https?:\/\/[^\s<>"]+/i;

export interface LocationLink {
  url: string;
  isWebLink: boolean;
}

// URL in the location (e.g. Zoom/Meet) if there is one, otherwise a map search.
// mapURL is a template where ${location} gets replaced with the location.
export function locationLink(location: string, mapURL: string): LocationLink | null {
  const text = location.trim();
  if (!text) return null;

  const url = urlRegex.exec(text)?.[0].replace(/[.,;)]+$/, '');
  if (url) return { url, isWebLink: true };

  return { url: mapURL.replaceAll('${location}', encodeURIComponent(text)), isWebLink: false };
}
