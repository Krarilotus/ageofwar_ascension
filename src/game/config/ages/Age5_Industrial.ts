import { AgeData } from '../../../types/AgeData';
import { ProjectileType, UnitType, MovementType, DamageType } from '../../../types/UnitTypes';

export const AGE_5: AgeData = {
  ageIndex: 4,
  name: 'Industrial Age',
  baseHp: 6000,
  xpRequired: 18000,
  backgroundGradient: ['#708090', '#B0C4DE'],
  specialAbility: {
    name: 'Mustard Gas',
    damage: 2000,
    cooldown: 50000,
    manaCost: 600,
    color: '#ADFF2F',
    description: 'Toxic cloud damage over time.',
  },
  units: [
    {
      id: 'ind_rifle',
      name: 'Trench Gunner',
      type: UnitType.MELEE, 
      movementType: MovementType.WALK,
      cost: 200,
      health: 400,
      damage: 65,
      range: 120,
      movementSpeed: 45,
      attackSpeed: 1.2,
      width: 40,
      height: 60,
      trainTime: 3800,
      resistances: { chemical: 1.0 } // Gas mask immunity!
    },
    {
      id: 'ind_gatling',
      name: 'Gatling Gun',
      type: UnitType.RANGED,
      movementType: MovementType.WALK,
      cost: 350,
      health: 250,
      damage: 10,
      range: 300,
      movementSpeed: 20,
      attackSpeed: 10.0, 
      width: 50,
      height: 50,
      trainTime: 5500,
    },
    {
      id: 'ind_tank',
      name: 'MK1 Landship',
      type: UnitType.TANK,
      movementType: MovementType.WALK,
      cost: 800,
      health: 1200,
      damage: 150,
      range: 250,
      movementSpeed: 25,
      attackSpeed: 0.6,
      width: 110,
      height: 70,
      trainTime: 8500,
      resistances: { physical: 0.6, chemical: 0.9, knockback: 0.8 }
    },
    {
      id: 'ind_medic',
      name: 'Field Medic',
      type: UnitType.SUPPORT,
      movementType: MovementType.WALK,
      cost: 600,
      health: 250,
      damage: 0,
      range: 80,
      movementSpeed: 45,
      attackSpeed: 1.0,
      width: 35,
      height: 55,
      trainTime: 5000,
    },
  ],
  turrets: [
    // 1. MG Nest: Standard kinetic defense.
    { 
      id: 'turret_5_light', name: 'MG Nest', cost: 4000, damage: 25, range: 550, reloadTime: 100, projectileType: ProjectileType.BULLET,
      projectile: { damageType: DamageType.PHYSICAL, arcHeight: 0 }
    },
    // 2. Gas Launcher: Creates Persistent Gas Clouds.
    { 
      id: 'turret_5_med', name: 'Gas Launcher', cost: 8000, damage: 10, range: 600, reloadTime: 4000, projectileType: ProjectileType.POT_OIL,
      projectile: { 
          damageType: DamageType.CHEMICAL, 
          groundEffectId: 'poison_cloud', 
          burnDamage: 50, 
          burnDuration: 8000, 
          splashRadius: 100, 
          arcHeight: 100 
      }
    },
    // 3. Bunker: High Durability (Abstracted as high damage suppression).
    { 
      id: 'turret_5_heavy', name: 'Bunker', cost: 15000, damage: 200, range: 500, reloadTime: 400, projectileType: ProjectileType.BULLET,
      projectile: { damageType: DamageType.PHYSICAL, knockback: 20, arcHeight: 0 }
    },
  ],
};