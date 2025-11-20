import Phaser from 'phaser';
import { GAME_CONFIG } from '../config/GlobalConfig';
import { useGameStore } from '../../store/useGameStore';
import { EventBus, EVENTS } from '../utils/EventBus';

export class MainScene extends Phaser.Scene {
  private accumulator: number = 0;
  private isDragging: boolean = false;
  private dragStartX: number = 0;

  constructor() {
    super('MainScene');
  }

  preload() {
    // 1x1 White Pixel (The backbone of our procedural graphics)
    this.load.image('pixel', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==');
  }

  create() {
    // 1. Setup World Bounds
    this.physics.world.setBounds(0, 0, GAME_CONFIG.worldWidth, this.scale.height);
    
    // 2. Background (Sky)
    this.add.rectangle(0, 0, GAME_CONFIG.worldWidth, this.scale.height, 0x87CEEB)
      .setOrigin(0, 0);

    // 3. Ground
    const groundY = this.scale.height - GAME_CONFIG.groundHeight;
    const ground = this.add.rectangle(0, groundY, GAME_CONFIG.worldWidth, GAME_CONFIG.groundHeight, 0x2E8B57)
      .setOrigin(0, 0);
    this.physics.add.existing(ground, true); // Static body

    // 4. Camera Setup
    this.cameras.main.setBounds(0, 0, GAME_CONFIG.worldWidth, this.scale.height);
    
    // 5. Mouse Drag Logic
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
        this.isDragging = true;
        this.dragStartX = pointer.x;
    });

    this.input.on('pointerup', () => {
        this.isDragging = false;
    });

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
        if (this.isDragging) {
            const dragX = pointer.x - pointer.prevPosition.x;
            this.cameras.main.scrollX -= dragX;
        }
    });

    // 6. Event Listeners
    EventBus.emit(EVENTS.PHASER_READY);
    this.setupListeners();
  }

  setupListeners() {
    EventBus.on(EVENTS.SPAWN_UNIT, (data: { unitId: string }) => {
        console.log('[MainScene] Spawn Unit:', data.unitId);
        // Temp Visual
        const spawnX = 100 + (Math.random() * 50); // Jitter so they don't stack perfectly
        const spawnY = this.scale.height - GAME_CONFIG.groundHeight - 50;
        this.add.rectangle(spawnX, spawnY, 30, 50, 0xFF0000).setOrigin(0.5, 0.5);
    });
  }

  update(time: number, delta: number) {
    // --- FIXED TIMESTEP LOOP ---
    this.accumulator += delta;
    while (this.accumulator >= GAME_CONFIG.tickStep) {
        useGameStore.getState().tick(GAME_CONFIG.tickStep);
        this.accumulator -= GAME_CONFIG.tickStep;
    }
    
    this.controlsCamera();
  }

  controlsCamera() {
      const cursors = this.input.keyboard?.createCursorKeys();
      const cam = this.cameras.main;
      const speed = 15; // Scroll speed

      if (cursors?.left.isDown || (this.input.keyboard?.addKey('A').isDown)) {
          cam.scrollX -= speed;
      } else if (cursors?.right.isDown || (this.input.keyboard?.addKey('D').isDown)) {
          cam.scrollX += speed;
      }
  }
}