import { TurretStats, UnitStats } from './UnitTypes';

export interface SpecialAbility {
  name: string;
  damage: number;
  cooldown: number; // in ms
  color: string; // Hex code for visual effect
  description: string;
}

export interface AgeData {
  ageIndex: number; // 0-7
  name: string;
  baseHp: number; // Base HP for the player's base in this age
  xpRequired: number; // XP needed to evolve to the NEXT age
  backgroundGradient: string[]; // Array of hex strings for CSS linear-gradient
  specialAbility: SpecialAbility;
  units: UnitStats[];
  turrets: TurretStats[];
}