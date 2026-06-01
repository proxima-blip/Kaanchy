import Phaser from 'phaser';
import { COLORS, GAME_WIDTH, GAME_HEIGHT, SCENES } from '../config';
import { createButton } from '../ui/Button';

/**
 * MenuScene — the title screen.
 *
 * Phase 0 acceptance: this renders cleanly in portrait at 60fps and the
 * "Khelo" button transitions to the Game scene.
 */
export default class MenuScene extends Phaser.Scene {
  constructor() {
    super(SCENES.MENU);
  }

  create(): void {
    const cx = GAME_WIDTH / 2;

    this.cameras.main.setBackgroundColor(COLORS.background);

    // A few decorative "kanche" so the menu isn't bare.
    this.drawDecorMarbles();

    this.add
      .text(cx, GAME_HEIGHT * 0.28, 'KANCHAY', {
        fontFamily: 'sans-serif',
        fontSize: '96px',
        color: '#f4ecd6',
        fontStyle: 'bold',
      })
      .setOrigin(0.5);

    this.add
      .text(cx, GAME_HEIGHT * 0.28 + 78, 'کانچے  ·  desi marbles', {
        fontFamily: 'sans-serif',
        fontSize: '32px',
        color: '#b9a98a',
      })
      .setOrigin(0.5);

    createButton(this, cx, GAME_HEIGHT * 0.6, 'Khelo', () => {
      this.scene.start(SCENES.GAME);
    });

    this.add
      .text(cx, GAME_HEIGHT - 60, 'v0.1 · Phase 0', {
        fontFamily: 'sans-serif',
        fontSize: '24px',
        color: '#b9a98a',
      })
      .setOrigin(0.5);
  }

  /** Scatter a handful of simple two-tone marbles as background decor. */
  private drawDecorMarbles(): void {
    const palette = [0xe0792b, 0x4a90d9, 0x3fae6b, 0xd94a6a, 0xf4ecd6];
    for (let i = 0; i < 6; i++) {
      const x = Phaser.Math.Between(80, GAME_WIDTH - 80);
      const y = Phaser.Math.Between(GAME_HEIGHT * 0.72, GAME_HEIGHT - 140);
      const r = Phaser.Math.Between(22, 40);
      const color = palette[i % palette.length];

      const g = this.add.graphics();
      g.fillStyle(color, 1);
      g.fillCircle(x, y, r);
      // Glass highlight.
      g.fillStyle(0xffffff, 0.35);
      g.fillCircle(x - r * 0.3, y - r * 0.3, r * 0.28);
    }
  }
}
