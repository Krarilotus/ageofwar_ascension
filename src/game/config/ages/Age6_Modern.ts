import { AgeData } from '../../../types/AgeData';
import { ProjectileType, UnitType, MovementType, DamageType } from '../../../types/UnitTypes';

export const AGE_6: AgeData = {
  ageIndex: 5,
  name: 'Modern Age',
  baseHp: 12000,
  xpRequired: 40000,
  backgroundGradient: ['#191970', '#000080'], // Deep Navy Blue
  specialAbility: {
    name: 'Tactical Airstrike',
    damage: 4000,
    cooldown: 60000,
    manaCost: 800,
    color: '#FF0000',
    description: 'Precision bombing run.',
  },
  units: [
    {
      id: 'mod_marine',
      name: 'Spec Ops',
      type: UnitType.MELEE,
      movementType: MovementType.WALK,
      cost: 400,
      health: 700,
      damage: 120,
      range: 180, // Assault rifle range
      movementSpeed: 60,
      attackSpeed: 3.0, // 3-round burst
      width: 40,
      height: 60,
      trainTime: 4200,
      resistances: { 
        physical: 0.3, // Kevlar
        chemical: 0.8, // Gas Mask
        fire: 0.2 
      }
    },
    {
      id: 'mod_rocket',
      name: 'Rocket Truck',
      type: UnitType.RANGED,
      movementType: MovementType.WALK,
      cost: 650,
      health: 350, // Glass cannon
      damage: 400,
      range: 700, // Outranges light turrets
      movementSpeed: 50,
      attackSpeed: 0.3,
      width: 80,
      height: 60,
      trainTime: 6000,
      resistances: {
        chemical: 1.0, // Sealed cabin
        physical: 0.1
      }
    },
    {
      id: 'mod_tank',
      name: 'Abrams Tank',
      type: UnitType.TANK,
      movementType: MovementType.WALK,
      cost: 1500,
      health: 2500,
      damage: 500,
      range: 400,
      movementSpeed: 40,
      attackSpeed: 0.7,
      width: 120,
      height: 70,
      trainTime: 9500,
      resistances: { 
        physical: 0.8, // Composite armor
        explosive: 0.5, 
        chemical: 1.0, // NBC Protection (Nuclear/Bio/Chem)
        fire: 0.7,     // Hard to burn a tank
        knockback: 0.9 // Heavy tread traction
      }
    },
    {
      id: 'mod_engineer',
      name: 'Combat Engineer',
      type: UnitType.SUPPORT,
      movementType: MovementType.WALK,
      cost: 900,
      health: 500,
      damage: 60,
      range: 50,
      movementSpeed: 45,
      attackSpeed: 1.0,
      width: 40,
      height: 60,
      trainTime: 6000,
      resistances: { chemical: 0.5, explosive: 0.4 } // Flak jacket
    },
    {
      id: 'mod_heli',
      name: 'Apache',
      type: UnitType.FLYING,
      movementType: MovementType.FLY,
      cost: 1800,
      health: 1000,
      damage: 200,
      range: 500,
      movementSpeed: 110,
      attackSpeed: 4.0,
      width: 100,
      height: 60,
      trainTime: 8500,
      resistances: { 
        knockback: 1.0, // Air unit ignores ground tremors
        explosive: 0.2,
        chemical: 1.0 // High altitude
      }
    },
  ],
  turrets: [
    // 1. C-RAM: Anti-Air specialist.
    // High rate of fire, shreds light units.
    { 
      id: 'turret_6_light', name: 'C-RAM', cost: 10000, damage: 60, range: 700, reloadTime: 40, projectileType: ProjectileType.BULLET,
      projectile: { damageType: DamageType.PHYSICAL, arcHeight: 0 }
    },
    // 2. Napalm Mortar: Area Denial.
    // Leaves burning ground. Good vs grouped Infantry.
    { 
      id: 'turret_6_napalm', name: 'Napalm Mortar', cost: 15000, damage: 100, range: 600, reloadTime: 5000, projectileType: ProjectileType.POT_FIRE,
      projectile: { 
          damageType: DamageType.FIRE, 
          splashRadius: 150, 
          burnDamage: 150, // High DoT
          burnDuration: 6000,
          groundEffectId: 'napalm_fire',
          arcHeight: 200 
      }
    },
    // 3. Missile Silo: Tracking & Burst.
    // Effective against Tanks.
    { 
      id: 'turret_6_med', name: 'Missile Silo', cost: 25000, damage: 2500, range: 1200, reloadTime: 7000, projectileType: ProjectileType.MISSILE,
      projectile: { 
          damageType: DamageType.EXPLOSIVE, 
          splashRadius: 100, 
          arcHeight: 400, // Launches vertical
          speedAcceleration: 1.1 // Accelerates towards target
      }
    },
    // 4. Rail Turret: Penetration.
    // Instant hit, pierces multiple units.
    { 
      id: 'turret_6_heavy', name: 'Rail Turret', cost: 40000, damage: 6000, range: 1200, reloadTime: 9000, projectileType: ProjectileType.BEAM,
      projectile: { 
          damageType: DamageType.PHYSICAL, 
          pierce: 5, // Cuts through 5 units
          knockback: 200 // Massive kinetic impact
      }
    },
  ],
};