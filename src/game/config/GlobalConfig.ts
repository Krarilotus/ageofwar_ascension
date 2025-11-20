export const GAME_CONFIG = {
  // --- ECONOMY ---
  initialGold: 150,      // Fixed from 250
  initialMana: 0,
  initialBaseHp: 500,
  
  // --- QUEUE & WORKERS ---
  baseQueueSize: 6,
  baseWorkerSlots: 3,    // Fixed from 2
  slotsPerAge: 2,        // +2 slots per age up
  slotsPerEcoUpgrade: 1, // +1 slot per eco upgrade (NEW)
  
  // --- INCOME ---
  baseGoldIncome: 1,     // Passive drip
  workerGoldIncome: 1,   // Per worker per second
  baseManaIncome: 0,     // Mana only comes from workers (usually)
  workerManaIncome: 2,   // Let's say 1 worker = 2 Mana/sec (balance tbd)

  // --- WORLD ---
  worldWidth: 4000,      // The long battlefield
  groundHeight: 50,      // Where units walk (y-offset from bottom)

  // --- ENGINE ---
  fps: 60,
  tickRate: 20, 
  tickStep: 1000 / 20, // 50ms
};