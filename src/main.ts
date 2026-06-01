import Phaser from 'phaser';
import './styles/main.css';
import { COLORS, GAME_WIDTH, GAME_HEIGHT } from './config';
import BootScene from './scenes/BootScene';
import PreloadScene from './scenes/PreloadScene';
import MenuScene from './scenes/MenuScene';
import GameScene from './scenes/GameScene';
import ResultScene from './scenes/ResultScene';

/**
 * Phaser game bootstrap.
 *
 * - Fixed portrait design resolution (720x1280), FIT-scaled to any device.
 * - Matter physics enabled globally — the marble physics is the whole game.
 * - Scene order defines the boot flow: Boot → Preload → Menu → Game → Result.
 */
const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: 'game-root',
  backgroundColor: COLORS.backgroundCss,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
  },
  physics: {
    default: 'matter',
    matter: {
      gravity: { x: 0, y: 1 },
      debug: false,
    },
  },
  render: {
    antialias: true,
    roundPixels: false,
  },
  fps: {
    target: 60,
    forceSetTimeOut: false,
  },
  scene: [BootScene, PreloadScene, MenuScene, GameScene, ResultScene],
};

// eslint-disable-next-line no-new
new Phaser.Game(config);
