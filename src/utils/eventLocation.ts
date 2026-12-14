const urlRegex = /https?:\/\/[^\s<>"]+/i;

export interface LocationLink {
  url: string;
  isWebLink: boolean;
}

// URL in the location (e.g. Zoom/Meet) if there is one, otherwise a Google Maps search
export function locationLink(location: string): LocationLink | null {
  const text = location.trim();
  if (!text) return null;

  const url = urlRegex.exec(text)?.[0].replace(/[.,;)]+$/, '');
  if (url) return { url, isWebLink: true };

  return { url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(text)}`, isWebLink: false };
}
