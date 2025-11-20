// src/types/UnitTypes.ts

export enum UnitType {
  MELEE = 'MELEE',
  RANGED = 'RANGED',
  TANK = 'TANK',
  SUPPORT = 'SUPPORT',
  FLYING = 'FLYING',
  GOD = 'GOD'
}

export enum MovementType {
  WALK = 'WALK',
  FLY = 'FLY',
  HOVER = 'HOVER',
  TELEPORT = 'TELEPORT' 
}

export enum ProjectileType {
  // Primitive
  ROCK = 'ROCK',
  BOULDER = 'BOULDER',
  EGG = 'EGG',
  ARROW = 'ARROW',
  BOLT = 'BOLT',
  POT_OIL = 'POT_OIL',
  POT_FIRE = 'POT_FIRE',
  
  // Modern/Sci-Fi
  BULLET = 'BULLET',     
  SHELL = 'SHELL',       
  MISSILE = 'MISSILE',   
  LASER = 'LASER',       
  BEAM = 'BEAM',        
  PLASMA = 'PLASMA',
  SINGULARITY = 'SINGULARITY', 
  NONE = 'NONE'
}

export enum DamageType {
  PHYSICAL = 'PHYSICAL', 
  EXPLOSIVE = 'EXPLOSIVE', 
  FIRE = 'FIRE',         
  ENERGY = 'ENERGY',     
  CHEMICAL = 'CHEMICAL', 
  VOID = 'VOID'          
}

// Detailed behavior for bullets/impacts
export interface ProjectileBehavior {
  damageType: DamageType;
  
  // Trajectory
  arcHeight?: number;      
  minRange?: number;       
  speedAcceleration?: number; 
  
  // Impact
  pierce?: number;         
  knockback?: number;      
  splashRadius?: number;   
  
  // Status Effects
  burnDuration?: number;   
  burnDamage?: number;     
  groundEffectId?: string; 
  pullRadius?: number;     
  pullForce?: number;      
  beamDuration?: number;   
}

// Resistances (0.0 = Full Damage, 1.0 = Immune)
export interface ResistanceStats {
  physical?: number;   
  explosive?: number;  
  fire?: number;       
  energy?: number; 
  chemical?: number; 
  void?: number;     
  knockback?: number;  
}

export interface UnitStats {
  id: string;
  name: string;
  type: UnitType;
  movementType: MovementType;
  
  cost: number;
  health: number;
  damage: number;
  range: number; 
  
  movementSpeed: number;
  attackSpeed: number; 
  width: number;
  height: number;
  trainTime: number;
  
  // --- NEW FIXES ---
  // Defines Area of Effect damage for the unit itself (e.g. God Unit stomp, Mech cleave)
  splashRadius?: number; 

  // Defines what this unit shoots (if Ranged/Tank/God)
  projectileType?: ProjectileType; 

  // Optional: If the unit has complex projectile logic (like the Turrets)
  projectileBehavior?: ProjectileBehavior;

  // Resistances
  resistances?: ResistanceStats;
}

export interface TurretStats {
  id: string;
  name: string;
  cost: number;
  damage: number;
  range: number;
  reloadTime: number;
  projectileType: ProjectileType;
  projectile: ProjectileBehavior;
}