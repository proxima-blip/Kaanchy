import Phaser from 'phaser';
import { COLORS, GAME_WIDTH, GAME_HEIGHT, SCENES } from '../config';

/**
 * PreloadScene — loads game assets and shows a progress bar.
 *
 * Phase 0 ships with no image/audio assets yet, so the loader completes
 * almost instantly. The progress bar + structure are in place so future
 * phases (marbles, gallis, sounds) just add `this.load.*` calls here.
 */
export default class PreloadScene extends Phaser.Scene {
  constructor() {
    super(SCENES.PRELOAD);
  }

  preload(): void {
    this.buildProgressBar();

    // --- Asset loading goes here in later phases ---
    // this.load.image('kancha', 'assets/marbles/kancha.png');
    // this.load.audio('click', 'assets/sfx/click.mp3');
  }

  create(): void {
    this.scene.start(SCENES.MENU);
  }

  /** A minimal, dependency-free loading bar drawn with the Graphics API. */
  private buildProgressBar(): void {
    const cx = GAME_WIDTH / 2;
    const cy = GAME_HEIGHT / 2;
    const barWidth = GAME_WIDTH * 0.6;
    const barHeight = 18;

    const frame = this.add.graphics();
    frame.lineStyle(2, COLORS.textMuted, 1);
    frame.strokeRect(cx - barWidth / 2, cy - barHeight / 2, barWidth, barHeight);

    const fill = this.add.graphics();

    this.add
      .text(cx, cy - 48, 'Loading…', {
        fontFamily: 'sans-serif',
        fontSize: '28px',
        color: '#f4ecd6',
      })
      .setOrigin(0.5);

    this.load.on('progress', (value: number) => {
      fill.clear();
      fill.fillStyle(COLORS.accent, 1);
      fill.fillRect(
        cx - barWidth / 2 + 2,
        cy - barHeight / 2 + 2,
        (barWidth - 4) * value,
        barHeight - 4,
      );
    });
  }
}
