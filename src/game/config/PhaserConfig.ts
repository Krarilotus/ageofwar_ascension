import Phaser from 'phaser';
import { MainScene } from '../scenes/MainScene';
import { GAME_CONFIG } from './GlobalConfig';

export const PhaserConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO, // WebGL if available, Canvas fallback
  parent: 'phaser-container', // The ID of the HTML element to mount into
  backgroundColor: '#000000',
  width: '100%',
  height: '100%',
  
  // Physics settings (Arcade is standard for 2D games)
  physics: {
    default: 'arcade',
    arcade: {
      debug: false, // Set true to see hitboxes
      gravity: { x: 0, y: 0 } // Top-down/Side-scroller RTS doesn't usually need gravity acting on units globally
    }
  },
  
  // Visual settings
  render: {
    pixelArt: false, // Set true if we use pixel art sprites
    antialias: true,
  },
  
  // The list of scenes to run
  scene: [MainScene]
};