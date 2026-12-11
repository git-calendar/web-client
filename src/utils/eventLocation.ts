// An event's location is free text: an address, a place name or a meeting link (Zoom, Meet, ...).
// Same rules as the Android app: a web link in it is opened, anything else is looked up on a map.

const webLink = /https?:\/\/[^\s<>"]+/i;

export interface LocationLink {
  url: string;
  /** true for a web link found in the location, false for a map search */
  isWebLink: boolean;
}

/** The first web link in the location, without punctuation that ends a sentence around it. */
export function findWebLink(location: string): string | null {
  return webLink.exec(location)?.[0].replace(/[.,;)]+$/, '') ?? null;
}

/**
 * Where the location leads: its web link, or else a Google Maps search for the place - a website has no
 * "default maps app" to hand it to, so a concrete provider is used. Null for a blank location.
 */
export function locationLink(location: string): LocationLink | null {
  const text = location.trim();
  if (text === '') return null;

  const link = findWebLink(text);
  if (link) return { url: link, isWebLink: true };

  // Google's documented Maps URL; on phones it opens the Google Maps app when installed
  return { url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(text)}`, isWebLink: false };
}
