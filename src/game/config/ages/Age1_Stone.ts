import { AgeData } from '../../../types/AgeData';
import { ProjectileType, UnitType, MovementType, DamageType } from '../../../types/UnitTypes';

export const AGE_1: AgeData = {
  ageIndex: 0,
  name: 'Stone Age',
  baseHp: 500,
  xpRequired: 500,
  backgroundGradient: ['#87CEEB', '#e0f7fa'],
  specialAbility: {
    name: 'Meteor Strike',
    damage: 200,
    cooldown: 30000,
    manaCost: 100,
    color: '#FF4500',
    description: 'Calls down a meteor to crush enemies.',
  },
  units: [
    {
      id: 'stone_clubman',
      name: 'Clubman',
      type: UnitType.MELEE,
      movementType: MovementType.WALK,
      cost: 15,
      health: 70,
      damage: 10,
      range: 20,
      movementSpeed: 45,
      attackSpeed: 1.0,
      width: 30,
      height: 50,
      trainTime: 1500,
      resistances: { physical: 0.0, knockback: 0.1 }
    },
    {
      id: 'stone_slinger',
      name: 'Slinger',
      type: UnitType.RANGED,
      movementType: MovementType.WALK,
      cost: 25,
      health: 40,
      damage: 8,
      range: 160, 
      movementSpeed: 50,
      attackSpeed: 0.8,
      width: 30,
      height: 50,
      trainTime: 2000,
      resistances: { physical: 0.0, knockback: 0.0 }
    },
    {
      id: 'stone_dino',
      name: 'Dino Rider',
      type: UnitType.TANK,
      movementType: MovementType.WALK,
      cost: 100,
      health: 300,
      damage: 25,
      range: 30,
      movementSpeed: 65, 
      attackSpeed: 1.2,
      width: 80,
      height: 70,
      trainTime: 5000,
      resistances: { physical: 0.2, knockback: 0.6 } 
    },
  ],
  turrets: [
    // 1. Rock Pile
    { 
      id: 'turret_1_light', name: 'Rock Pile', cost: 100, damage: 20, range: 200, reloadTime: 1500, projectileType: ProjectileType.ROCK,
      projectile: { damageType: DamageType.PHYSICAL, arcHeight: 20 }
    },
    // 2. THE EGGOMAT
    // Description: A chicken struck by a hammer. Iconic.
    // Stats: Fast fire rate (800ms), decent range.
    { 
      id: 'turret_1_med', name: 'The Eggomat', cost: 200, damage: 35, range: 320, reloadTime: 800, projectileType: ProjectileType.EGG,
      projectile: { damageType: DamageType.PHYSICAL, arcHeight: 10 }
    },
    // 3. Boulder Catapult
    { 
      id: 'turret_1_heavy', name: 'Boulder Catapult', cost: 500, damage: 80, range: 450, reloadTime: 3500, projectileType: ProjectileType.BOULDER,
      projectile: { 
          damageType: DamageType.PHYSICAL, 
          splashRadius: 60, 
          arcHeight: 150, 
          knockback: 60 
      }
    },
  ],
};