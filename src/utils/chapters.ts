export type ChapterId = 'lovelanguage' | 'eyes' | 'together' | 'souls';
export type AppView = 'cover' | ChapterId;

export interface ChapterMeta {
  id: ChapterId;
  indexLabel: string;
  title: string;
  shortTitle: string;
  medium: string;
  durationOrMode: string;
  description: string;
  viewportLocked: boolean;
  previewImage?: string;
  previewAlt?: string;
}

export const CHAPTERS: readonly ChapterMeta[] = [
  {
    id: 'lovelanguage',
    indexLabel: '01',
    title: 'Language of Love',
    shortTitle: 'Love',
    medium: '3D Botanical Bloom',
    durationOrMode: '22,186 phrases · 117 languages',
    description:
      'A blooming rose sculpted in Three.js from twenty-two thousand whispers of "I love you" across every corner of the world.',
    viewportLocked: true,
  },
  {
    id: 'eyes',
    indexLabel: '02',
    title: 'Her Eyes',
    shortTitle: 'Eyes',
    medium: 'Particle Eye Reveal',
    durationOrMode: 'WebGL Stardust · Original Portrait',
    description:
      'Swirling orbital motes draw inward from the dark, crystallizing eye-first into a quiet close-up of Amma’s gaze.',
    viewportLocked: true,
    previewImage: '/assets/aistudio/Screenshot_20261215_105725_Gallery_d3ba1f85.jpg',
    previewAlt: 'Warm candid portrait of Amma smiling outdoors',
  },
  {
    id: 'together',
    indexLabel: '03',
    title: 'Together',
    shortTitle: 'Together',
    medium: 'Scroll Photo Story',
    durationOrMode: 'Three Acts · Scroll or Auto-Play',
    description:
      'A quiet three-act photographic journey from a sunlit solo portrait through a glass letter to standing side by side.',
    viewportLocked: false,
    previewImage: '/assets/aistudio/IMG-20260430-WA0007_4cdc29fb.jpg',
    previewAlt: 'Amma and her son smiling side by side',
  },
  {
    id: 'souls',
    indexLabel: '04',
    title: 'Two Souls',
    shortTitle: 'Two Souls',
    medium: 'Cosmic Experience & Letter',
    durationOrMode: 'Interactive Canvas · Personal Letter',
    description:
      'Draw two luminous souls together in a starry universe to bloom a particle heart, a rose, and a personal letter for Amma.',
    viewportLocked: true,
  },
] as const;

const CHAPTER_ALIASES: Record<string, ChapterId> = {
  lovelanguage: 'lovelanguage',
  love: 'lovelanguage',
  flower: 'lovelanguage',
  '1': 'lovelanguage',
  eyes: 'eyes',
  eye: 'eyes',
  '2': 'eyes',
  together: 'together',
  togetherr: 'together',
  story: 'together',
  '3': 'together',
  souls: 'souls',
  soullss: 'souls',
  letter: 'souls',
  '4': 'souls',
};

export function parseViewFromSearch(search: string): AppView {
  if (!search) return 'cover';
  const params = new URLSearchParams(search);
  const rawChapter = params.get('chapter')?.trim().toLowerCase();
  if (rawChapter && rawChapter in CHAPTER_ALIASES) {
    return CHAPTER_ALIASES[rawChapter];
  }
  if (params.get('autostart') === '1') {
    return 'lovelanguage';
  }
  return 'cover';
}

export function getChapterMeta(id: ChapterId): ChapterMeta {
  return CHAPTERS.find((chapter) => chapter.id === id) ?? CHAPTERS[0];
}

export function getAdjacentChapter(
  current: ChapterId,
  direction: -1 | 1,
): ChapterId | null {
  const index = CHAPTERS.findIndex((chapter) => chapter.id === current);
  if (index < 0) return null;
  const nextIndex = index + direction;
  if (nextIndex < 0 || nextIndex >= CHAPTERS.length) {
    return null;
  }
  return CHAPTERS[nextIndex].id;
}
