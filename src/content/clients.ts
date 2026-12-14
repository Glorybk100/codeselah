// Client photos for testimonials, keyed by the person's name.
//
// The same person is shown with the same photo everywhere, even when they have
// more than one quote (e.g. Arthur Dick). A client with no photo here falls
// back to their initial — see the Avatar component.
//
// Files live in /public/photos/clients/. Keys are lower-cased and trimmed so a
// name is matched regardless of its casing or surrounding spaces.

const PHOTOS: Record<string, string> = {
  "davide petruzzi": "/photos/clients/davide-petruzzi.jpg",
  "james greene": "/photos/clients/james-greene.jpg",
  "lucy heskins": "/photos/clients/lucy-heskins.webp",
  "philippe tinawi": "/photos/clients/philippe-tinawi.webp",
  "steve ferris": "/photos/clients/steve-ferris.jpg",
};

/** The photo path for a client, or null when there's no photo yet. */
export const clientPhoto = (name: string): string | null =>
  PHOTOS[name.trim().toLowerCase()] ?? null;
