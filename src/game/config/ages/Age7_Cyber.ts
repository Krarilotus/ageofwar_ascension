import { AgeData } from '../../../types/AgeData';
import { ProjectileType, UnitType, MovementType, DamageType } from '../../../types/UnitTypes';

export const AGE_7: AgeData = {
  ageIndex: 6,
  name: 'Cyber Age',
  baseHp: 30000,
  xpRequired: 90000,
  backgroundGradient: ['#000000', '#00FF00'], // Matrix Rain Aesthetic
  specialAbility: {
    name: 'Orbital Laser',
    damage: 9000,
    cooldown: 80000,
    manaCost: 1200,
    color: '#00FFFF',
    description: 'Devastating beam from space.',
  },
  units: [
    {
      id: 'cyb_cyborg',
      name: 'Cyber-Katana',
      type: UnitType.MELEE,
      movementType: MovementType.WALK,
      cost: 1000,
      health: 2500,
      damage: 400,
      range: 60,
      movementSpeed: 75,
      attackSpeed: 2.0,
      width: 45,
      height: 70,
      trainTime: 5500,
      resistances: { 
        physical: 0.6, // Metal skin
        chemical: 1.0, // No lungs
        energy: 0.2    // Weak to EMP/Lasers
      }
    },
    {
      id: 'cyb_railgun',
      name: 'Rail Sniper',
      type: UnitType.RANGED,
      movementType: MovementType.WALK,
      cost: 1500,
      health: 1200,
      damage: 2500,
      range: 1200, // Screens away
      movementSpeed: 40,
      attackSpeed: 0.2,
      width: 45,
      height: 70,
      trainTime: 7000,
      resistances: { chemical: 1.0 }
    },
    {
      id: 'cyb_mech',
      name: 'Titan Mech',
      type: UnitType.TANK,
      movementType: MovementType.WALK,
      cost: 4000,
      health: 12000,
      damage: 1200,
      range: 350,
      movementSpeed: 35,
      attackSpeed: 1.0,
      width: 140,
      height: 120,
      trainTime: 12000,
      resistances: { 
        physical: 0.9, // Near immunity to bullets
        fire: 0.8, 
        chemical: 1.0,
        energy: 0.3,   // Overheats easily
        knockback: 1.0 
      }
    },
    {
      id: 'cyb_hacker',
      name: 'Netrunner',
      type: UnitType.SUPPORT,
      movementType: MovementType.WALK,
      cost: 2500,
      health: 1500,
      damage: 150,
      range: 600,
      movementSpeed: 55,
      attackSpeed: 1.5,
      width: 40,
      height: 60,
      trainTime: 7500,
      resistances: { energy: 0.8 } // Energy shields
    },
    {
      id: 'cyb_drone',
      name: 'Swarm Drone',
      type: UnitType.FLYING,
      movementType: MovementType.FLY,
      cost: 2000,
      health: 800,
      damage: 300,
      range: 450,
      movementSpeed: 130,
      attackSpeed: 5.0,
      width: 50,
      height: 30,
      trainTime: 4000,
      resistances: { knockback: 1.0, chemical: 1.0 }
    },
  ],
  turrets: [
    // 1. Laser Grid: Rapid Fire.
    { 
      id: 'turret_7_light', name: 'Laser Grid', cost: 25000, damage: 400, range: 700, reloadTime: 200, projectileType: ProjectileType.LASER,
      projectile: { damageType: DamageType.ENERGY, arcHeight: 0 }
    },
    // 2. Arc Tower: Chain Lightning (Simulated by wide splash radius).
    // Effect: hits multiple units near the target.
    { 
      id: 'turret_7_arc', name: 'Arc Tower', cost: 40000, damage: 1500, range: 600, reloadTime: 1500, projectileType: ProjectileType.BEAM,
      projectile: { 
          damageType: DamageType.ENERGY, 
          splashRadius: 200, // Chains to nearby units
          arcHeight: 0 
      }
    },
    // 3. Plasma Cannon: Melting Power.
    { 
      id: 'turret_7_med', name: 'Plasma Cannon', cost: 50000, damage: 6000, range: 900, reloadTime: 3000, projectileType: ProjectileType.PLASMA,
      projectile: { 
          damageType: DamageType.ENERGY, 
          splashRadius: 80, 
          burnDamage: 300, // Plasma burn
          burnDuration: 3000 
      }
    },
    // 4. BLACK HOLE: The Ultimate Crowd Control.
    // Pulls units in.
    { 
      id: 'turret_7_heavy', name: 'Black Hole', cost: 85000, damage: 4000, range: 1200, reloadTime: 12000, projectileType: ProjectileType.SINGULARITY,
      projectile: { 
          damageType: DamageType.VOID, 
          splashRadius: 300, 
          pullRadius: 450, 
          pullForce: 6.0, 
          groundEffectId: 'singularity_zone',
          burnDuration: 5000, 
          burnDamage: 500 
      }
    },
  ],
};