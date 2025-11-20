import React, { useEffect, useRef } from 'react';
import Phaser from 'phaser';
import { PhaserConfig } from './config/PhaserConfig';
import { EventBus, EVENTS } from './utils/EventBus';

// Add this import at the top
import { useGameStore } from '../store/useGameStore';

export const PhaserGame = () => {
  const gameRef = useRef<Phaser.Game | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 1. Initialize Game
    if (!gameRef.current && containerRef.current) {
      // Assign the specific parent ID expected by PhaserConfig
      // Note: We ignore the 'parent' field in Config if we pass the container directly,
      // but for consistency we ensure the ID matches.
      gameRef.current = new Phaser.Game(PhaserConfig);
      
      // Listen for the engine being ready
      EventBus.emit(EVENTS.PHASER_READY);
    }

    // 2. Cleanup on Unmount
    return () => {
      if (gameRef.current) {
        gameRef.current.destroy(true); // true = destroy textures too
        gameRef.current = null;
      }
    };
  }, []);  

  // Inside the PhaserGame component, before return:
  const store = useGameStore();
  (window as any).gameStore = store; // EXPOSE TO CONSOLE

  return (
    <div 
      id="phaser-container" 
      ref={containerRef} 
      style={{ width: '100vw', height: '100vh', overflow: 'hidden' }}
    />
  );
};