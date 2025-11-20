import { AgeData } from '../../../types/AgeData';
import { ProjectileType, UnitType, MovementType, DamageType } from '../../../types/UnitTypes';

export const AGE_4: AgeData = {
  ageIndex: 3,
  name: 'Renaissance Age',
  baseHp: 3500,
  xpRequired: 8000,
  backgroundGradient: ['#4B0082', '#9370DB'],
  specialAbility: {
    name: 'Artillery Barrage',
    damage: 1200,
    cooldown: 45000,
    manaCost: 450,
    color: '#2F4F4F',
    description: 'Heavy cannon fire.',
  },
  units: [
    {
      id: 'ren_halberd',
      name: 'Halberdier',
      type: UnitType.MELEE,
      movementType: MovementType.WALK,
      cost: 100,
      health: 250,
      damage: 45,
      range: 55,
      movementSpeed: 35,
      attackSpeed: 0.8,
      width: 40,
      height: 60,
      trainTime: 3200,
      resistances: { physical: 0.1, knockback: 0.3 }
    },
    {
      id: 'ren_musket',
      name: 'Musketeer',
      type: UnitType.RANGED,
      movementType: MovementType.WALK,
      cost: 150,
      health: 120,
      damage: 70,
      range: 280,
      movementSpeed: 30,
      attackSpeed: 0.4,
      width: 35,
      height: 60,
      trainTime: 4000,
    },
    {
      id: 'ren_cannon',
      name: 'Field Cannon',
      type: UnitType.TANK,
      movementType: MovementType.WALK,
      cost: 400,
      health: 300,
      damage: 200,
      range: 400,
      movementSpeed: 15,
      attackSpeed: 0.25,
      width: 90,
      height: 50,
      trainTime: 7000,
      resistances: { knockback: 0.9, physical: 0.5 } // Heavy machine
    },
    {
      id: 'ren_standard',
      name: 'Standard Bearer',
      type: UnitType.SUPPORT,
      movementType: MovementType.WALK,
      cost: 500,
      health: 400,
      damage: 0,
      range: 0,
      movementSpeed: 40,
      attackSpeed: 0,
      width: 40,
      height: 60,
      trainTime: 6000,
    },
  ],
  turrets: [
    // 1. Rifle Post: Fast Bullet.
    { 
      id: 'turret_4_light', name: 'Rifle Post', cost: 1500, damage: 90, range: 450, reloadTime: 1000, projectileType: ProjectileType.BULLET,
      projectile: { damageType: DamageType.PHYSICAL, arcHeight: 0 }
    },
    // 2. Cannon Tower: Blind Spot + Knockback.
    { 
      id: 'turret_4_med', name: 'Cannon Tower', cost: 3000, damage: 300, range: 600, reloadTime: 3500, projectileType: ProjectileType.SHELL,
      projectile: { 
          damageType: DamageType.EXPLOSIVE, 
          minRange: 150, // Requires protection!
          splashRadius: 50,
          knockback: 120,
          arcHeight: 20 
      }
    },
    // 3. Mortar Battery: High Arc splash.
    { 
      id: 'turret_4_heavy', name: 'Mortar Battery', cost: 6000, damage: 600, range: 800, reloadTime: 6000, projectileType: ProjectileType.SHELL,
      projectile: { 
          damageType: DamageType.EXPLOSIVE, 
          splashRadius: 150, 
          arcHeight: 250,
          knockback: 40
      }
    },
  ],
};