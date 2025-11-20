export enum UpgradeType {
  ECONOMY = 'ECONOMY',       // +10% Gold Income, +1 Worker Slot
  FACTORY = 'FACTORY',       // -10% Unit Train Time
  WORKER = 'WORKER',         // Hire a worker (must assign to Gold or Mana)
  TURRET = 'TURRET',         // Unlock Turret Slot
  ABILITY_COOLDOWN = 'ABILITY_COOLDOWN' // NEW: -10% Ability Cooldown
}

export interface BaseUpgradeStats {
  id: UpgradeType;
  name: string;
  description: string;
  baseCost: number;    
  costMultiplier: number; 
  valuePerLevel: number;  
  maxLevel: number;       
  customCosts?: number[]; 
}