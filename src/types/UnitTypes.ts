export enum UnitType {
  MELEE = 'MELEE',
  RANGED = 'RANGED',
  TANK = 'TANK',
  SUPPORT = 'SUPPORT',
  FLYING = 'FLYING',
  GOD = 'GOD'
}

// Added to support Arbiter teleportation vs standard walking
export enum MovementType {
  WALK = 'WALK',
  FLY = 'FLY',
  HOVER = 'HOVER',
  TELEPORT = 'TELEPORT' // Specific for The Arbiter
}

export enum ProjectileType {
  ARROW = 'ARROW',
  BULLET = 'BULLET',
  SHELL = 'SHELL',
  LASER = 'LASER',
  BEAM = 'BEAM',
  MISSILE = 'MISSILE',
  EGG = 'EGG',
  NONE = 'NONE'
}

export interface UnitStats {
  id: string;
  name: string;
  type: UnitType;
  movementType: MovementType; // New field
  cost: number;
  health: number;
  damage: number;
  range: number;
  movementSpeed: number;
  attackSpeed: number; // Attacks per second
  width: number;
  height: number;
  trainTime: number;
}

export interface TurretStats {
  id: string;
  name: string;
  cost: number;
  damage: number;
  range: number;
  reloadTime: number;
  projectileType: ProjectileType;
}