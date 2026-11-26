/**
 * Helpers for images hosted on Uploadcare (ucarecdn.com).
 * Uploadcare resizes, crops and converts images on the fly from URL operations.
 */
const CDN = 'https://ucarecdn.com';

export const photos = {
  logo: 'ad4faf4c-74a0-493f-bd7e-9906c84d8601',
  alvartPortrait: '0464af97-6a33-46dc-b07e-0d2b67404048',
  alvartPerforming: '3d857bae-ebf3-4102-aec1-f201f996430c',
  performance: '17f5c496-f486-45c1-9b44-4f45c8a685e1',
  violinDetail: '47c1e3a3-68b6-430a-9278-b15bae61e2a2',
  collage: '8c949b27-3979-4f4c-9af9-2705c6d77b28',
} as const;

interface Options {
  /** Target height. When set, the image is cropped to width × height. */
  height?: number;
}

/** One URL at a fixed width (and optional cropped height). */
export function ucUrl(uuid: string, width: number, { height }: Options = {}): string {
  const op = height ? `scale_crop/${width}x${height}/smart` : `resize/${width}x`;
  return `${CDN}/${uuid}/-/${op}/-/format/auto/-/quality/smart/`;
}

/** A srcset string at several widths. Height scales with the aspect ratio when given. */
export function ucSrcset(uuid: string, widths: number[], aspect?: number): string {
  return widths
    .map((w) => `${ucUrl(uuid, w, aspect ? { height: Math.round(w / aspect) } : {})} ${w}w`)
    .join(', ');
}

/** The square logo cropped to the gold note mark only. */
export function logoMark(size: number): string {
  return `${CDN}/${photos.logo}/-/crop/300x300/347,265/-/resize/${size}x${size}/-/format/auto/`;
}
