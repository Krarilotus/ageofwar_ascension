import { UnitType } from './UnitTypes';

export enum AiPersonality {
  RUSH = 'RUSH',       // Spams cheap units fast
  BOOM = 'BOOM',       // Focuses on Eco/Age up, then big units
  BALANCED = 'BALANCED', // Matches player pace
  TURTLE = 'TURTLE',   // High defense, artillery reliance
}

export interface AiAgeBehavior {
  ageIndex: number;
  aggressiveness: number; // 0.0 to 1.0
  spawnIntervalRange: [number, number]; // Min/Max ms between spawn decisions
  preferredUnitTypes: UnitType[]; 
  saveForSpecial: boolean;
}

export interface AiConfig {
  // INDEPENDENT ECONOMY (The "Cheat" System)
  passiveGoldPerSecond: number; // Constant gold drip so AI can always afford units
  passiveXpPerSecond: number;   // Constant XP drip to ensure AI ages up eventually
  unitTrainXpBonus: number;     // Extra XP the AI gets just for training a unit (simulating "practice")
  
  reactionTime: number;       // ms delay before countering player units
  personality: AiPersonality;
  ageBehaviors: Record<number, AiAgeBehavior>;
}