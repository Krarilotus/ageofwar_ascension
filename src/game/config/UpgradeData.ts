import { UpgradeType, BaseUpgradeStats } from '../../types/UpgradeTypes';

export const UPGRADE_DATA: Record<UpgradeType, BaseUpgradeStats> = {
  [UpgradeType.ECONOMY]: {
    id: UpgradeType.ECONOMY,
    name: 'Economy Tier',
    description: 'Increases Gold Income by 10% AND adds +1 Worker Slot.',
    baseCost: 100,       
    costMultiplier: 1.5, 
    valuePerLevel: 0.10, 
    maxLevel: 20,         
  },
  [UpgradeType.FACTORY]: {
    id: UpgradeType.FACTORY,
    name: 'Industrialization',
    description: 'Reduces Unit Training time by 10%.',
    baseCost: 500,
    costMultiplier: 2.0,
    valuePerLevel: 0.10, 
    maxLevel: 5,        
  },
  [UpgradeType.ABILITY_COOLDOWN]: {
    id: UpgradeType.ABILITY_COOLDOWN,
    name: 'Arcane Mastery',
    description: 'Reduces Special Ability Cooldown by 10%.',
    baseCost: 600,
    costMultiplier: 1.8,
    valuePerLevel: 0.10,
    maxLevel: 5,
  },
  [UpgradeType.WORKER]: {
    id: UpgradeType.WORKER,
    name: 'Hire Worker',
    description: 'Hires a worker. Must be assigned to Gold or Mana.',
    baseCost: 100,
    costMultiplier: 1.1, 
    valuePerLevel: 1,    
    maxLevel: 0, 
  },
  [UpgradeType.TURRET]: {
    id: UpgradeType.TURRET,
    name: 'Turret Slot',
    description: 'Unlocks a defensive turret slot.',
    baseCost: 0, 
    costMultiplier: 0, 
    valuePerLevel: 1, 
    maxLevel: 4,
    customCosts: [500, 2500, 10000, 50000]
  }
};