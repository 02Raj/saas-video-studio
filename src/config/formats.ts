export type FormatPresetId =
  | 'website-landscape'
  | 'instagram-reel'
  | 'facebook-ad'
  | 'square-social';

export interface VideoFormatPreset {
  id: FormatPresetId;
  label: string;
  width: number;
  height: number;
  aspectRatio: string;
  fps: number;
}

export const VIDEO_FORMATS: Record<FormatPresetId, VideoFormatPreset> = {
  'website-landscape': {
    id: 'website-landscape',
    label: 'Website Explainer (16:9)',
    width: 1920,
    height: 1080,
    aspectRatio: '16:9',
    fps: 30,
  },
  'instagram-reel': {
    id: 'instagram-reel',
    label: 'Instagram Reel / Shorts (9:16)',
    width: 1080,
    height: 1920,
    aspectRatio: '9:16',
    fps: 30,
  },
  'facebook-ad': {
    id: 'facebook-ad',
    label: 'Facebook / LinkedIn Feed Ad (4:5)',
    width: 1080,
    height: 1350,
    aspectRatio: '4:5',
    fps: 30,
  },
  'square-social': {
    id: 'square-social',
    label: 'Square Social Post (1:1)',
    width: 1080,
    height: 1080,
    aspectRatio: '1:1',
    fps: 30,
  },
};
