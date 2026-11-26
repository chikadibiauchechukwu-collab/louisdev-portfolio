/**
 * Featured YouTube Shorts from Viscerion Labs.
 *
 * Only the video ID is required. Thumbnails come from YouTube itself:
 *   https://img.youtube.com/vi/VIDEO_ID/hqdefault.jpg
 *
 * No titles, view counts or dates are shown unless you add a verified `title` here.
 * Without one, cards are labelled "Featured Short 01", "Featured Short 02", and so on.
 */
export type Short = {
  /** The 11-character ID from the Shorts URL: youtube.com/shorts/<id> */
  id: string;
  /** Optional. Add only the exact title as it appears on YouTube. */
  title?: string;
};

export const featuredShorts: Short[] = [
  { id: "mGtFNjAH1WQ" },
  { id: "82lroF6Kqlo" },
  { id: "SIPYMSrlJHs" },
  { id: "tqQJ-v6kAcs" },
].filter((s: Short) => /^[\w-]{11}$/.test(s.id));

export const shortUrl = (id: string) => `https://www.youtube.com/shorts/${id}`;

/** Primary thumbnail first, then equivalent YouTube hosts as fallbacks. */
export const shortThumbs = (id: string) => [
  `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
  `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
  `https://i.ytimg.com/vi/${id}/sddefault.jpg`,
];
