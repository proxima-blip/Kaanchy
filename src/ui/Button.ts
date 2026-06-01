import Phaser from 'phaser';
import { COLORS } from '../config';

export interface ButtonOptions {
  width?: number;
  height?: number;
  fontSize?: number;
}

/**
 * A simple rounded rectangle button with a label and tap feedback.
 *
 * Returns a Container so callers can position/animate it as one unit.
 * Built with the Graphics API so Phase 0 needs no image assets.
 */
export function createButton(
  scene: Phaser.Scene,
  x: number,
  y: number,
  label: string,
  onClick: () => void,
  opts: ButtonOptions = {},
): Phaser.GameObjects.Container {
  const width = opts.width ?? 320;
  const height = opts.height ?? 96;
  const fontSize = opts.fontSize ?? 40;
  const radius = height / 2;

  const bg = scene.add.graphics();
  const draw = (color: number) => {
    bg.clear();
    bg.fillStyle(color, 1);
    bg.fillRoundedRect(-width / 2, -height / 2, width, height, radius);
  };
  draw(COLORS.accent);

  const text = scene.add
    .text(0, 0, label, {
      fontFamily: 'sans-serif',
      fontSize: `${fontSize}px`,
      color: '#1a120b',
      fontStyle: 'bold',
    })
    .setOrigin(0.5);

  const container = scene.add.container(x, y, [bg, text]);
  container.setSize(width, height);
  container.setInteractive({ useHandCursor: true });

  container.on('pointerover', () => draw(COLORS.accentDark));
  container.on('pointerout', () => draw(COLORS.accent));
  container.on('pointerdown', () => {
    draw(COLORS.accentDark);
    scene.tweens.add({
      targets: container,
      scale: 0.95,
      duration: 70,
      yoyo: true,
    });
  });
  container.on('pointerup', () => {
    draw(COLORS.accent);
    onClick();
  });

  return container;
}
