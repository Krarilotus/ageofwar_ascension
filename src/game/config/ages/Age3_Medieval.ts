import { AgeData } from '../../../types/AgeData';
import { ProjectileType, UnitType, MovementType, DamageType } from '../../../types/UnitTypes';

export const AGE_3: AgeData = {
  ageIndex: 2,
  name: 'Medieval Age',
  baseHp: 2000,
  xpRequired: 4000,
  backgroundGradient: ['#2E8B57', '#8FBC8F'],
  specialAbility: {
    name: 'Catapult Volley',
    damage: 600,
    cooldown: 40000,
    manaCost: 300,
    color: '#696969',
    description: 'Launches flaming rocks.',
  },
  units: [
    {
      id: 'med_swordsman',
      name: 'Broadsword',
      type: UnitType.MELEE,
      movementType: MovementType.WALK,
      cost: 65,
      health: 180,
      damage: 30,
      range: 30,
      movementSpeed: 40,
      attackSpeed: 1.0,
      width: 40,
      height: 60,
      trainTime: 3000,
      resistances: { physical: 0.2 }
    },
    {
      id: 'med_archer',
      name: 'Longbowman',
      type: UnitType.RANGED,
      movementType: MovementType.WALK,
      cost: 90,
      health: 80,
      damage: 25,
      range: 350,
      movementSpeed: 35,
      attackSpeed: 0.6,
      width: 35,
      height: 55,
      trainTime: 3500,
    },
    {
      id: 'med_knight',
      name: 'Armored Knight',
      type: UnitType.TANK,
      movementType: MovementType.WALK,
      cost: 250,
      health: 500,
      damage: 45,
      range: 35,
      movementSpeed: 55,
      attackSpeed: 0.9,
      width: 80,
      height: 70,
      trainTime: 6500,
      resistances: { physical: 0.5, knockback: 0.5 } // Heavy Plate
    },
  ],
  turrets: [
    // 1. Boiling Oil: Ground Zone Denial.
    // Best placed in slot 1 (bottom).
    { 
      id: 'turret_3_light', name: 'Boiling Oil', cost: 600, damage: 10, range: 100, reloadTime: 5000, projectileType: ProjectileType.POT_OIL,
      projectile: { 
          damageType: DamageType.FIRE, 
          groundEffectId: 'oil_slick', 
          burnDuration: 6000, 
          burnDamage: 25, // High DoT if they stand in it
          splashRadius: 80, 
          arcHeight: 60 
      }
    },
    // 2. Crossbow Post: Armor Piercing.
    { 
      id: 'turret_3_med', name: 'Crossbow Post', cost: 1200, damage: 90, range: 400, reloadTime: 1500, projectileType: ProjectileType.BOLT,
      projectile: { damageType: DamageType.PHYSICAL, pierce: 1, arcHeight: 5 }
    },
    // 3. Trebuchet: Splash + Knockback.
    { 
      id: 'turret_3_heavy', name: 'Trebuchet', cost: 2500, damage: 250, range: 700, reloadTime: 5000, projectileType: ProjectileType.BOULDER,
      projectile: { 
          damageType: DamageType.EXPLOSIVE, 
          splashRadius: 120, 
          arcHeight: 300, 
          knockback: 80 
      }
    },
  ],
};