import Phaser from 'phaser';
import { COLORS, GAME_WIDTH, GAME_HEIGHT, SCENES } from '../config';
import { createButton } from '../ui/Button';

/**
 * GameScene — the galli where daav happens.
 *
 * Phase 0 is a placeholder: it draws the chalk circle (ghera) arena and
 * confirms the Matter physics world is wired up, then lets you advance to
 * the Result scene so the full Boot→Preload→Menu→Game→Result chain is
 * verifiable. Phase 1 replaces this body with the real drag-to-flick
 * shooting mechanic.
 */
export default class GameScene extends Phaser.Scene {
  constructor() {
    super(SCENES.GAME);
  }

  create(): void {
    const cx = GAME_WIDTH / 2;
    const cy = GAME_HEIGHT / 2;

    this.cameras.main.setBackgroundColor(COLORS.background);

    this.drawGalli(cx, cy);

    this.add
      .text(cx, GAME_HEIGHT * 0.12, 'Galli', {
        fontFamily: 'sans-serif',
        fontSize: '40px',
        color: '#f4ecd6',
        fontStyle: 'bold',
      })
      .setOrigin(0.5);

    this.add
      .text(cx, cy, 'Phase 1: shooting mechanic\nyahan banega', {
        fontFamily: 'sans-serif',
        fontSize: '28px',
        color: '#b9a98a',
        align: 'center',
      })
      .setOrigin(0.5);

    // Confirm Matter is alive: drop a kancha that falls and settles on a
    // static floor. This is throwaway Phase-0 proof, removed in Phase 1.
    this.proveMatterWorks(cx);

    createButton(
      this,
      cx,
      GAME_HEIGHT - 140,
      'End Daav',
      () => this.scene.start(SCENES.RESULT, { won: true }),
      { width: 280, height: 84, fontSize: 34 },
    );
  }

  /** Draw the chalk circle arena ("ghera") on a sandy patch. */
  private drawGalli(cx: number, cy: number): void {
    const radius = GAME_WIDTH * 0.4;

    const ground = this.add.graphics();
    ground.fillStyle(COLORS.sand, 0.18);
    ground.fillCircle(cx, cy, radius + 30);

    const circle = this.add.graphics();
    circle.lineStyle(6, COLORS.chalk, 0.9);
    circle.strokeCircle(cx, cy, radius);
  }

  /** Temporary Phase-0 physics sanity check. */
  private proveMatterWorks(cx: number): void {
    const floorY = GAME_HEIGHT - 220;
    this.matter.add.rectangle(cx, floorY, GAME_WIDTH, 20, {
      isStatic: true,
    });

    const marble = this.add.graphics();
    marble.fillStyle(COLORS.accent, 1);
    marble.fillCircle(0, 0, 26);
    marble.fillStyle(0xffffff, 0.35);
    marble.fillCircle(-8, -8, 7);

    const body = this.matter.add.gameObject(marble, {
      shape: { type: 'circle', radius: 26 },
      restitution: 0.6,
      friction: 0.05,
    }) as Phaser.Physics.Matter.Image;
    body.setPosition(cx, GAME_HEIGHT * 0.32);
  }
}
