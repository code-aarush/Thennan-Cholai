export type MediaAssetKind = 'photo' | 'still' | 'video';

export type GalleryCategory =
  | 'ambience-garden'
  | 'private-tents'
  | 'food-drinks'
  | 'video-reels';

export interface MediaAsset {
  id: string;
  kind: MediaAssetKind;
  title: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  aspectRatio: string;
  durationSeconds: number | null;
  posterSrc?: string;
  creatorHandle?: string;
  instagramUrl?: string;
}

export interface GalleryItem {
  id: string;
  assetId: string;
  category: GalleryCategory;
  caption: string;
  featuredOnHome?: boolean;
}

export interface YoutubeFeature {
  id: string;
  title: string;
  channel: string;
  durationLabel: string;
  publishedDate: string;
  url: string;
  thumbnailSrc?: string;
}
