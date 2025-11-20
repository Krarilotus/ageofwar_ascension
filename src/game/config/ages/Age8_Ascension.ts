import { AgeData } from '../../../types/AgeData';
import { ProjectileType, UnitType, MovementType, DamageType } from '../../../types/UnitTypes';

export const AGE_8: AgeData = {
  ageIndex: 7,
  name: 'Ascension Age',
  baseHp: 100000,
  xpRequired: 9999999,
  backgroundGradient: ['#FFD700', '#FFFFFF', '#FFD700'], // Golden Radiance
  specialAbility: {
    name: 'The Rapture',
    damage: 99999,
    cooldown: 120000,
    manaCost: 5000,
    color: '#FFFF00',
    description: 'Annihilates almost everything.',
  },
  units: [
    {
      id: 'asc_angel',
      name: 'Archangel',
      type: UnitType.MELEE,
      movementType: MovementType.FLY,
      cost: 3000,
      health: 8000,
      damage: 1000,
      range: 100,
      movementSpeed: 90,
      attackSpeed: 2.5,
      width: 70,
      height: 100,
      trainTime: 6500,
      resistances: { 
        physical: 0.5, 
        explosive: 0.5, 
        chemical: 1.0, // Divine beings don't breathe
        void: 0.5 
      }
    },
    {
      id: 'asc_demigod',
      name: 'Demigod',
      type: UnitType.RANGED,
      movementType: MovementType.HOVER,
      cost: 5000,
      health: 6000,
      damage: 3000,
      range: 1000,
      movementSpeed: 60,
      attackSpeed: 1.0,
      width: 70,
      height: 110,
      trainTime: 9000,
      resistances: { physical: 0.5, energy: 0.5 }
    },
    {
      id: 'asc_titan',
      name: 'Celestial Titan',
      type: UnitType.TANK,
      movementType: MovementType.WALK,
      cost: 15000,
      health: 60000,
      damage: 5000,
      range: 300,
      movementSpeed: 35,
      attackSpeed: 0.8,
      width: 200,
      height: 200,
      trainTime: 18000,
      resistances: { 
        physical: 0.8, 
        energy: 0.8, 
        explosive: 0.8, 
        fire: 0.8,
        chemical: 1.0,
        knockback: 1.0 
      }
    },
    {
      id: 'asc_oracle',
      name: 'Oracle',
      type: UnitType.SUPPORT,
      movementType: MovementType.HOVER,
      cost: 10000,
      health: 8000,
      damage: 0,
      range: 1500,
      movementSpeed: 50,
      attackSpeed: 0.5,
      width: 60,
      height: 90,
      trainTime: 11000,
      resistances: { void: 0.8 } // Prophetic vision avoids traps
    },
    {
      id: 'asc_seraphim',
      name: 'Seraphim',
      type: UnitType.FLYING,
      movementType: MovementType.FLY,
      cost: 15000,
      health: 15000,
      damage: 2000,
      range: 800,
      movementSpeed: 130,
      attackSpeed: 4.0,
      width: 120,
      height: 120,
      trainTime: 14000,
      resistances: { knockback: 1.0, chemical: 1.0 }
    },
    // --- THE ARBITER (GOD UNIT) ---
    {
      id: 'asc_god_arbiter',
      name: 'The Arbiter',
      type: UnitType.GOD,
      movementType: MovementType.TELEPORT,
      cost: 2500000,  
      health: 1000000, 
      damage: 5000,   
      range: 800,
      splashRadius: 400,
      movementSpeed: 0,
      attackSpeed: 0.1, // 10 attacks/sec
      width: 300,
      height: 400,
      trainTime: 120000, 
      resistances: { 
          physical: 0.9, 
          energy: 0.9, 
          void: 0.9, 
          knockback: 1.0, 
          chemical: 1.0,
          fire: 0.9,
          explosive: 0.9
      } 
    },
  ],
  turrets: [
    // 1. Divine Light: Continuous Beam.
    { 
      id: 'turret_8_light', name: 'Divine Light', cost: 25000, damage: 2000, range: 1000, reloadTime: 200, projectileType: ProjectileType.BEAM,
      projectile: { 
          damageType: DamageType.ENERGY, 
          beamDuration: 200, 
          arcHeight: 0 
      }
    },
    // 2. Judgement Spire: Tank Killer.
    { 
      id: 'turret_8_med', name: 'Judgement Spire', cost: 60000, damage: 30000, range: 1800, reloadTime: 4000, projectileType: ProjectileType.LASER,
      projectile: { damageType: DamageType.ENERGY, arcHeight: 0, pierce: 2 }
    },
    // 3. Chrono-Nova: Defensive Reset.
    // Deals moderate damage but flings enemies back massive distances.
    { 
      id: 'turret_8_nova', name: 'Chrono Nova', cost: 80000, damage: 5000, range: 1500, reloadTime: 8000, projectileType: ProjectileType.SHELL,
      projectile: { 
          damageType: DamageType.VOID, 
          splashRadius: 600, 
          knockback: 600, // Throws units half a screen away
          arcHeight: 0 
      }
    },
    // 4. Omega Cannon: The End.
    { 
      id: 'turret_8_heavy', name: 'Omega Cannon', cost: 100000, damage: 20000, range: 3000, reloadTime: 10000, projectileType: ProjectileType.BEAM,
      projectile: { 
          damageType: DamageType.VOID, 
          splashRadius: 800, 
          knockback: 300,
          burnDamage: 5000,
          burnDuration: 5000
      }
    },
  ],
};