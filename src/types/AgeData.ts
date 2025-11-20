import { TurretStats, UnitStats } from './UnitTypes';

export interface SpecialAbility {
  name: string;
  damage: number;
  cooldown: number; // in ms (Base cooldown)
  manaCost: number; // NEW: Cost to cast
  color: string;
  description: string;
}

export interface AgeData {
  ageIndex: number;
  name: string;
  baseHp: number;
  xpRequired: number;
  backgroundGradient: string[];
  specialAbility: SpecialAbility;
  units: UnitStats[];
  turrets: TurretStats[];
}