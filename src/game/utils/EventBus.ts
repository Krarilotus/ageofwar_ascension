import Phaser from 'phaser';

// --- EVENT KEYS ---
// Use these constants everywhere instead of raw strings
export const EVENTS = {
  // React -> Phaser
  SPAWN_UNIT: 'SPAWN_UNIT',
  PLACE_TURRET: 'PLACE_TURRET',
  USE_SPECIAL: 'USE_SPECIAL',
  UPDATE_SETTINGS: 'UPDATE_SETTINGS', // e.g. Volume, etc.

  // Phaser -> React
  BASE_DAMAGED: 'BASE_DAMAGED',
  UNIT_DIED: 'UNIT_DIED',
  GAME_OVER: 'GAME_OVER',
  WAVE_COMPLETE: 'WAVE_COMPLETE',
  
  // System
  PHASER_READY: 'PHASER_READY', // Emitted when scene is fully loaded
};

// --- THE BUS ---
// A shared singleton instance of the Phaser Event Emitter
export const EventBus = new Phaser.Events.EventEmitter();

// Helper to log events (Optional, good for debugging Phase 2)
EventBus.on(EVENTS.SPAWN_UNIT, (data: any) => {
  console.log(`[EventBus] SPAWN_UNIT:`, data);
});