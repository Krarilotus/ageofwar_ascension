import { AgeData } from '../../../types/AgeData';
import { ProjectileType, UnitType, MovementType, DamageType } from '../../../types/UnitTypes';

export const AGE_2: AgeData = {
  ageIndex: 1,
  name: 'Ancient Age',
  baseHp: 1000,
  xpRequired: 1500,
  backgroundGradient: ['#FFD700', '#FFFACD'],
  specialAbility: {
    name: 'Arrow Storm',
    damage: 350,
    cooldown: 35000,
    manaCost: 200,
    color: '#8B4513',
    description: 'Rains arrows from the sky.',
  },
  units: [
    {
      id: 'ancient_spartan',
      name: 'Spartan',
      type: UnitType.MELEE,
      movementType: MovementType.WALK,
      cost: 40,
      health: 150,
      damage: 18,
      range: 40,
      movementSpeed: 35,
      attackSpeed: 0.9,
      width: 35,
      height: 55,
      trainTime: 2500,
      // Shield blocks 40% of physical (Arrows), but weak to Explosive/Fire
      resistances: { physical: 0.4, knockback: 0.4 } 
    },
    {
      id: 'ancient_skirmisher',
      name: 'Skirmisher',
      type: UnitType.RANGED,
      movementType: MovementType.WALK,
      cost: 50,
      health: 60,
      damage: 15,
      range: 220,
      movementSpeed: 60,
      attackSpeed: 1.2,
      width: 30,
      height: 50,
      trainTime: 2200,
    },
    {
      id: 'ancient_chariot',
      name: 'War Chariot',
      type: UnitType.TANK,
      movementType: MovementType.WALK,
      cost: 150,
      health: 350,
      damage: 20,
      range: 30,
      movementSpeed: 90,
      attackSpeed: 1.5,
      width: 90,
      height: 60,
      trainTime: 5000,
      resistances: { knockback: 0.5 }
    },
  ],
  turrets: [
    // 1. Archer Tower: Basic Arrow.
    { 
      id: 'turret_2_light', name: 'Archer Tower', cost: 250, damage: 25, range: 300, reloadTime: 900, projectileType: ProjectileType.ARROW,
      projectile: { damageType: DamageType.PHYSICAL, arcHeight: 15 }
    },
    // 2. Ballista: The Piercer. No knockback, just cuts through units.
    { 
      id: 'turret_2_med', name: 'Ballista', cost: 500, damage: 60, range: 500, reloadTime: 2000, projectileType: ProjectileType.BOLT,
      projectile: { damageType: DamageType.PHYSICAL, pierce: 2, arcHeight: 5 }
    },
    // 3. Fire Tower: The Elementalist.
    { 
      id: 'turret_2_heavy', name: 'Fire Tower', cost: 1200, damage: 30, range: 350, reloadTime: 2800, projectileType: ProjectileType.POT_FIRE,
      projectile: { 
          damageType: DamageType.FIRE, 
          burnDamage: 15, 
          burnDuration: 4000, 
          splashRadius: 40,
          arcHeight: 40 
      }
    },
  ],
};