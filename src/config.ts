// Global design constants for Kanchay.
//
// We design against a fixed portrait resolution and let Phaser's Scale
// manager FIT it to any device. 720x1280 is a clean 9:16 that scales well
// on the cheap Android phones we target.
export const GAME_WIDTH = 720;
export const GAME_HEIGHT = 1280;

// Desi colour palette — warm mitti (earth) tones, not generic neon.
export const COLORS = {
  background: 0x1a120b, // deep brown, the "galli" at dusk
  backgroundCss: '#1a120b',
  sand: 0xc8a26a, // chalk-circle ground
  chalk: 0xf4ecd6, // chalk lines
  accent: 0xe0792b, // terracotta orange — buttons / highlights
  accentDark: 0xb35a18,
  text: 0xf4ecd6,
  textMuted: 0xb9a98a,
} as const;

// Scene keys in one place so transitions never rely on magic strings.
export const SCENES = {
  BOOT: 'BootScene',
  PRELOAD: 'PreloadScene',
  MENU: 'MenuScene',
  GAME: 'GameScene',
  RESULT: 'ResultScene',
} as const;
