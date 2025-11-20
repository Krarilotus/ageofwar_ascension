export interface TrainingQueueItem {
  uniqueId: string;
  unitId: string;
  progress: number;
  totalTrainTime: number;
}

export interface PlayerState {
  gold: number;
  xp: number;
  currentAge: number;
  currentHp: number;
  maxHp: number;
}

export interface EconomyState {
  // The README specifically mentions Worker Slots are bought.
  // We track the count here.
  workerCount: number; 
  
  // Upgrade Levels (0 = no upgrade)
  ecoLevel: number;     // Affects Income Rate
  factoryLevel: number; // Affects Train Time
  
  // Calculated values (derived from levels)
  incomeRate: number; 
  trainSpeedMultiplier: number; // e.g., 1.0 is normal, 1.5 is 50% faster
}

export interface QueueState {
  queue: TrainingQueueItem[];
  maxQueueSize: number; // Configurable limit (README says 6)
}

export interface GameState extends PlayerState, EconomyState, QueueState {
  // Actions will be added in Phase 2
}