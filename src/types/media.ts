export type MediaAssetKind = 'photo' | 'still' | 'video';

export interface MediaAsset {
  id: string;
  kind: MediaAssetKind;
  title: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  aspectRatio: string;
  /** Duration in seconds for video reels; null for images */
  durationSeconds: number | null;
  posterSrc?: string;
  creatorHandle?: string;
  instagramUrl?: string;
}
