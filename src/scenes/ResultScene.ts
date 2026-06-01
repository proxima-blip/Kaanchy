import Phaser from 'phaser';
import { COLORS, GAME_WIDTH, GAME_HEIGHT, SCENES } from '../config';
import { createButton } from '../ui/Button';

interface ResultData {
  won?: boolean;
}

/**
 * ResultScene — shown after a daav ends.
 *
 * Phase 0 just reports Jeet/Haar and offers a route back. Phase 2 fills in
 * the real marbles-won/lost tally and match flow.
 */
export default class ResultScene extends Phaser.Scene {
  constructor() {
    super(SCENES.RESULT);
  }

  create(data: ResultData): void {
    const cx = GAME_WIDTH / 2;
    const won = data?.won ?? true;

    this.cameras.main.setBackgroundColor(COLORS.background);

    this.add
      .text(cx, GAME_HEIGHT * 0.32, won ? 'JEET! 🎉' : 'HAAR', {
        fontFamily: 'sans-serif',
        fontSize: '88px',
        color: won ? '#3fae6b' : '#d94a6a',
        fontStyle: 'bold',
      })
      .setOrigin(0.5);

    this.add
      .text(
        cx,
        GAME_HEIGHT * 0.32 + 80,
        won ? 'Pakka nishana!' : 'Agli baar, ustaad.',
        {
          fontFamily: 'sans-serif',
          fontSize: '32px',
          color: '#b9a98a',
        },
      )
      .setOrigin(0.5);

    createButton(this, cx, GAME_HEIGHT * 0.6, 'Phir Khelo', () => {
      this.scene.start(SCENES.GAME);
    });

    createButton(
      this,
      cx,
      GAME_HEIGHT * 0.6 + 130,
      'Menu',
      () => this.scene.start(SCENES.MENU),
      { width: 240, height: 80, fontSize: 32 },
    );
  }
}
