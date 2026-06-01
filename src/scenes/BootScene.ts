import Phaser from 'phaser';
import { COLORS, SCENES } from '../config';

/**
 * BootScene — first scene to run.
 *
 * Responsibilities are intentionally tiny: set the canvas background and
 * load only the bare assets the Preload scene needs (e.g. a loading-bar
 * texture). Everything else is loaded in PreloadScene.
 */
export default class BootScene extends Phaser.Scene {
  constructor() {
    super(SCENES.BOOT);
  }

  create(): void {
    this.cameras.main.setBackgroundColor(COLORS.background);
    this.scene.start(SCENES.PRELOAD);
  }
}
