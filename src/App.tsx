import React from 'react';
import { PhaserGame } from './game/PhaserGame';
import { useGameStore } from './store/useGameStore';

function App() {
  // Optional: Subscribe to store just to see values change in UI later
  const gold = useGameStore((state) => state.gold);

  return (
    <div className="app">
      {/* 1. The Game Layer (Phaser) */}
      <PhaserGame />

      {/* 2. The UI Layer (React) - Overlay */}
      <div style={{ position: 'absolute', top: 10, left: 10, color: 'white', fontFamily: 'monospace', pointerEvents: 'none' }}>
        <h1>Age of Conflict: Reforged</h1>
        <p>Gold: {Math.floor(gold)}</p>
        <p>Use Console to test logic!</p>
      </div>
    </div>
  );
}

export default App;