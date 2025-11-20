import { UpgradeType } from '../types/UpgradeTypes';

export interface TrainingQueueItem {
  uniqueId: string;
  unitId: string;
  progress: number; // ms completed
  totalTrainTime: number; // ms required
}

export interface PlayerState {
  gold: number;
  mana: number; // NEW
  xp: number;
  currentAge: number;
  currentHp: number;
  maxHp: number;
}

export interface EconomyState {
  // Workers
  totalWorkers: number;
  workerSlots: number;
  goldWorkers: number; // Assigned to Gold
  manaWorkers: number; // Assigned to Mana
  
  // Upgrade Levels
  ecoLevel: number;     
  factoryLevel: number; 
  abilityLevel: number; // NEW
  turretSlotsUnlocked: number;
  
  // Calculated values
  goldIncomeRate: number; 
  manaIncomeRate: number;
  trainSpeedMultiplier: number; 
  abilityCooldownMultiplier: number;
}

export interface QueueState {
  queue: TrainingQueueItem[];
  maxQueueSize: number; 
}

export interface GameActions {
  tick: (deltaMs: number) => void;
  addGold: (amount: number) => void;
  addMana: (amount: number) => void;
  buyUpgrade: (type: any) => void; // Using 'any' temporarily in interface to avoid circular dep issues in snippets
  trainUnit: (unitId: string) => void;
  
  // Worker Management
  hireWorker: () => void;
  assignWorker: (type: 'GOLD' | 'MANA') => void;
  unassignWorker: (type: 'GOLD' | 'MANA') => void;
  
  // Turrets
  sellTurret: (slotIndex: number, refundAmount: number) => void;
}

export type GameState = PlayerState & EconomyState & QueueState & GameActions;