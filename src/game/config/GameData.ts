import { AgeData } from '../../types/AgeData';
import { ProjectileType, UnitType, MovementType } from '../../types/UnitTypes';
import { UpgradeType, BaseUpgradeStats } from '../../types/UpgradeTypes';
import { AiConfig, AiPersonality } from '../../types/AiTypes';

// --- GLOBAL CONFIGURATION ---
export const GAME_CONFIG = {
  initialGold: 250,
  initialBaseHp: 500,
  baseQueueSize: 6,
  baseWorkerSlots: 2, 
  slotsPerAge: 2,     
  workerIncome: 8,    
  fps: 60,
};

export const AGES: AgeData[] = [
  // --- AGE 1: STONE AGE ---
  // Theme: Crude, slow, but sturdy.
  {
    ageIndex: 0,
    name: 'Stone Age',
    baseHp: 500,
    xpRequired: 500,
    backgroundGradient: ['#87CEEB', '#e0f7fa'],
    specialAbility: {
      name: 'Meteor Strike',
      damage: 200,
      cooldown: 30000,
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
        range: 15, // Very short range
        movementSpeed: 45,
        attackSpeed: 1.0,
        width: 30,
        height: 50,
        trainTime: 1500,
      },
      {
        id: 'stone_slinger',
        name: 'Slinger',
        type: UnitType.RANGED,
        movementType: MovementType.WALK,
        cost: 25,
        health: 40,
        damage: 8,
        range: 140, 
        movementSpeed: 50, // Faster than clubman (light armor)
        attackSpeed: 0.8,
        width: 30,
        height: 50,
        trainTime: 2000,
      },
      {
        id: 'stone_dino',
        name: 'Dino Rider',
        type: UnitType.TANK,
        movementType: MovementType.WALK,
        cost: 100,
        health: 300, // Huge HP jump for early game
        damage: 25,
        range: 25,
        movementSpeed: 65, // Fast! It's a raptor.
        attackSpeed: 1.2, // Bites fast
        width: 80,
        height: 70,
        trainTime: 5000,
      },
    ],
    turrets: [
      { id: 'turret_1_light', name: 'Rock Pile', cost: 100, damage: 15, range: 200, reloadTime: 1500, projectileType: ProjectileType.EGG },
      { id: 'turret_1_med', name: 'Slingshot Nest', cost: 250, damage: 30, range: 250, reloadTime: 1200, projectileType: ProjectileType.EGG },
      { id: 'turret_1_heavy', name: 'Boulder Catapult', cost: 500, damage: 80, range: 350, reloadTime: 3500, projectileType: ProjectileType.EGG },
    ],
  },

  // --- AGE 2: ANCIENT AGE ---
  // Theme: Organized warfare. Shield walls and speed.
  {
    ageIndex: 1,
    name: 'Ancient Age',
    baseHp: 1000,
    xpRequired: 1500,
    backgroundGradient: ['#FFD700', '#FFFACD'],
    specialAbility: {
      name: 'Arrow Storm',
      damage: 350,
      cooldown: 35000,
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
        health: 150, // Shield gives high effective HP
        damage: 18,
        range: 35, // Spear range
        movementSpeed: 35, // Slow (heavy armor)
        attackSpeed: 0.9,
        width: 35,
        height: 55,
        trainTime: 2500,
      },
      {
        id: 'ancient_skirmisher',
        name: 'Skirmisher',
        type: UnitType.RANGED,
        movementType: MovementType.WALK,
        cost: 50,
        health: 60,
        damage: 15,
        range: 190,
        movementSpeed: 60, // Very agile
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
        movementSpeed: 90, // Speed quirk: Fastest ground unit until modern age
        attackSpeed: 1.5, // Trample damage simulation
        width: 90,
        height: 60,
        trainTime: 5000,
      },
    ],
    turrets: [
      { id: 'turret_2_light', name: 'Archer Tower', cost: 200, damage: 25, range: 250, reloadTime: 900, projectileType: ProjectileType.ARROW },
      { id: 'turret_2_med', name: 'Ballista', cost: 450, damage: 60, range: 350, reloadTime: 2200, projectileType: ProjectileType.ARROW },
      { id: 'turret_2_heavy', name: 'Fire Tower', cost: 900, damage: 120, range: 300, reloadTime: 2800, projectileType: ProjectileType.ARROW },
    ],
  },

  // --- AGE 3: MEDIEVAL AGE ---
  // Theme: Heavy armor and siege.
  {
    ageIndex: 2,
    name: 'Medieval Age',
    baseHp: 2000,
    xpRequired: 4000,
    backgroundGradient: ['#2E8B57', '#8FBC8F'],
    specialAbility: {
      name: 'Catapult Volley',
      damage: 600,
      cooldown: 40000,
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
        range: 25,
        movementSpeed: 40,
        attackSpeed: 1.0,
        width: 40,
        height: 60,
        trainTime: 3000,
      },
      {
        id: 'med_archer',
        name: 'Longbowman',
        type: UnitType.RANGED,
        movementType: MovementType.WALK,
        cost: 90,
        health: 80,
        damage: 25,
        range: 280, // Quirk: Extreme range for early ages
        movementSpeed: 35,
        attackSpeed: 0.6, // Quirk: Slow draw speed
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
        range: 30,
        movementSpeed: 55, // Decent speed (horse)
        attackSpeed: 0.9,
        width: 80,
        height: 70,
        trainTime: 6500,
      },
    ],
    turrets: [
      { id: 'turret_3_light', name: 'Crossbow Post', cost: 400, damage: 45, range: 320, reloadTime: 800, projectileType: ProjectileType.ARROW },
      { id: 'turret_3_med', name: 'Trebuchet', cost: 900, damage: 150, range: 500, reloadTime: 4000, projectileType: ProjectileType.SHELL },
      { id: 'turret_3_heavy', name: 'Keep Cannon', cost: 1800, damage: 250, range: 400, reloadTime: 4500, projectileType: ProjectileType.SHELL },
    ],
  },

  // --- AGE 4: RENAISSANCE AGE ---
  // Theme: Gunpowder. High damage, slow reload.
  {
    ageIndex: 3,
    name: 'Renaissance Age',
    baseHp: 3500,
    xpRequired: 8000,
    backgroundGradient: ['#4B0082', '#9370DB'],
    specialAbility: {
      name: 'Artillery Barrage',
      damage: 1200,
      cooldown: 45000,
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
        range: 50, // Long reach for melee
        movementSpeed: 35,
        attackSpeed: 0.8,
        width: 40,
        height: 60,
        trainTime: 3200,
      },
      {
        id: 'ren_musket',
        name: 'Musketeer',
        type: UnitType.RANGED,
        movementType: MovementType.WALK,
        cost: 150,
        health: 120,
        damage: 70, // High damage per shot
        range: 220,
        movementSpeed: 30,
        attackSpeed: 0.4, // Quirk: Very slow reload
        width: 35,
        height: 60,
        trainTime: 4000,
      },
      {
        id: 'ren_cannon',
        name: 'Field Cannon',
        type: UnitType.TANK, // Acts as siege unit
        movementType: MovementType.WALK,
        cost: 400,
        health: 300, // Low HP for a tank unit
        damage: 200, // Massive damage
        range: 350,
        movementSpeed: 15, // Quirk: Extremely slow
        attackSpeed: 0.25, // 1 shot every 4 seconds
        width: 90,
        height: 50,
        trainTime: 7000,
      },
      {
        id: 'ren_standard',
        name: 'Standard Bearer',
        type: UnitType.SUPPORT,
        movementType: MovementType.WALK,
        cost: 500,
        health: 400,
        damage: 0,
        range: 0, // Passive aura unit
        movementSpeed: 40,
        attackSpeed: 0,
        width: 40,
        height: 60,
        trainTime: 6000,
      },
    ],
    turrets: [
      { id: 'turret_4_light', name: 'Rifle Post', cost: 800, damage: 90, range: 350, reloadTime: 1000, projectileType: ProjectileType.BULLET },
      { id: 'turret_4_med', name: 'Cannon Tower', cost: 1800, damage: 300, range: 450, reloadTime: 3500, projectileType: ProjectileType.SHELL },
      { id: 'turret_4_heavy', name: 'Mortar Battery', cost: 3500, damage: 600, range: 550, reloadTime: 6000, projectileType: ProjectileType.SHELL },
    ],
  },

  // --- AGE 5: INDUSTRIAL AGE ---
  // Theme: Mass production. Machine guns and steel.
  {
    ageIndex: 4,
    name: 'Industrial Age',
    baseHp: 6000,
    xpRequired: 18000,
    backgroundGradient: ['#708090', '#B0C4DE'],
    specialAbility: {
      name: 'Mustard Gas',
      damage: 2000,
      cooldown: 50000,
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
        range: 100, // Shotgun range
        movementSpeed: 45,
        attackSpeed: 1.2,
        width: 40,
        height: 60,
        trainTime: 3800,
      },
      {
        id: 'ind_gatling',
        name: 'Gatling Gun',
        type: UnitType.RANGED,
        movementType: MovementType.WALK,
        cost: 350,
        health: 250,
        damage: 10, // Quirk: Low damage...
        range: 260,
        movementSpeed: 20, // Heavy to carry
        attackSpeed: 10.0, // Quirk: ...but 10 shots per second!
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
        range: 200,
        movementSpeed: 25, // Clunky
        attackSpeed: 0.6,
        width: 110,
        height: 70,
        trainTime: 8500,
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
        attackSpeed: 1.0, // Heal tick rate
        width: 35,
        height: 55,
        trainTime: 5000,
      },
    ],
    turrets: [
      { id: 'turret_5_light', name: 'MG Nest', cost: 2500, damage: 25, range: 450, reloadTime: 100, projectileType: ProjectileType.BULLET },
      { id: 'turret_5_med', name: 'Howitzer', cost: 5000, damage: 800, range: 700, reloadTime: 5000, projectileType: ProjectileType.SHELL },
      { id: 'turret_5_heavy', name: 'Bunker', cost: 10000, damage: 200, range: 400, reloadTime: 400, projectileType: ProjectileType.BULLET },
    ],
  },

  // --- AGE 6: MODERN AGE ---
  // Theme: Air superiority and precision.
  {
    ageIndex: 5,
    name: 'Modern Age',
    baseHp: 12000,
    xpRequired: 40000,
    backgroundGradient: ['#191970', '#000080'],
    specialAbility: {
      name: 'Tactical Airstrike',
      damage: 4000,
      cooldown: 60000,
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
        movementSpeed: 60, // Very fit
        attackSpeed: 3.0, // Burst fire
        width: 40,
        height: 60,
        trainTime: 4200,
      },
      {
        id: 'mod_rocket',
        name: 'Rocket Truck',
        type: UnitType.RANGED,
        movementType: MovementType.WALK,
        cost: 650,
        health: 350, // Glass cannon
        damage: 400,
        range: 600, // Quirk: Outranges turrets
        movementSpeed: 50,
        attackSpeed: 0.3,
        width: 80,
        height: 60,
        trainTime: 6000,
      },
      {
        id: 'mod_tank',
        name: 'Abrams Tank',
        type: UnitType.TANK,
        movementType: MovementType.WALK,
        cost: 1500,
        health: 2500,
        damage: 500,
        range: 350,
        movementSpeed: 40, // Surprisingly fast
        attackSpeed: 0.7,
        width: 120,
        height: 70,
        trainTime: 9500,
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
      },
      {
        id: 'mod_heli',
        name: 'Apache',
        type: UnitType.FLYING,
        movementType: MovementType.FLY, // First flyer!
        cost: 1800,
        health: 1000,
        damage: 200,
        range: 450,
        movementSpeed: 110, // Fastest unit so far
        attackSpeed: 4.0,
        width: 100,
        height: 60,
        trainTime: 8500,
      },
    ],
    turrets: [
      { id: 'turret_6_light', name: 'C-RAM', cost: 6000, damage: 60, range: 550, reloadTime: 40, projectileType: ProjectileType.BULLET },
      { id: 'turret_6_med', name: 'Missile Silo', cost: 14000, damage: 2500, range: 900, reloadTime: 7000, projectileType: ProjectileType.MISSILE },
      { id: 'turret_6_heavy', name: 'Rail Turret', cost: 30000, damage: 6000, range: 1200, reloadTime: 9000, projectileType: ProjectileType.BEAM },
    ],
  },

  // --- AGE 7: CYBER AGE ---
  // Theme: Neon, Shields, Sci-Fi.
  {
    ageIndex: 6,
    name: 'Cyber Age',
    baseHp: 30000,
    xpRequired: 90000,
    backgroundGradient: ['#000000', '#00FF00'],
    specialAbility: {
      name: 'Orbital Laser',
      damage: 9000,
      cooldown: 80000,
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
        health: 2000,
        damage: 400,
        range: 60, // Melee lunge
        movementSpeed: 75, // Enhanced speed
        attackSpeed: 2.0,
        width: 45,
        height: 70,
        trainTime: 5500,
      },
      {
        id: 'cyb_railgun',
        name: 'Rail Sniper',
        type: UnitType.RANGED,
        movementType: MovementType.WALK,
        cost: 1500,
        health: 1000,
        damage: 2000, // Massive single shot
        range: 1000, // Screens away
        movementSpeed: 40,
        attackSpeed: 0.2, // 5 second reload
        width: 45,
        height: 70,
        trainTime: 7000,
      },
      {
        id: 'cyb_mech',
        name: 'Titan Mech',
        type: UnitType.TANK,
        movementType: MovementType.WALK,
        cost: 4000,
        health: 8000,
        damage: 1200,
        range: 300,
        movementSpeed: 35,
        attackSpeed: 1.0,
        width: 140,
        height: 120,
        trainTime: 12000,
      },
      {
        id: 'cyb_hacker',
        name: 'Netrunner',
        type: UnitType.SUPPORT,
        movementType: MovementType.WALK,
        cost: 2500,
        health: 1200,
        damage: 150,
        range: 500,
        movementSpeed: 55,
        attackSpeed: 1.5,
        width: 40,
        height: 60,
        trainTime: 7500,
      },
      {
        id: 'cyb_drone',
        name: 'Swarm Drone',
        type: UnitType.FLYING,
        movementType: MovementType.FLY,
        cost: 2000, // Cheap for this age
        health: 800,
        damage: 300,
        range: 400,
        movementSpeed: 130, // Very fast
        attackSpeed: 5.0,
        width: 50,
        height: 30,
        trainTime: 4000, // Fast build
      },
    ],
    turrets: [
      { id: 'turret_7_light', name: 'Laser Grid', cost: 20000, damage: 300, range: 650, reloadTime: 50, projectileType: ProjectileType.LASER },
      { id: 'turret_7_med', name: 'Plasma Cannon', cost: 45000, damage: 5000, range: 900, reloadTime: 3000, projectileType: ProjectileType.BEAM },
      { id: 'turret_7_heavy', name: 'Black Hole', cost: 85000, damage: 20000, range: 700, reloadTime: 12000, projectileType: ProjectileType.BEAM },
    ],
  },

  // --- AGE 8: ASCENSION AGE ---
  // Theme: Godlike. Overpowered. Gold/White aesthetic.
  {
    ageIndex: 7,
    name: 'Ascension Age',
    baseHp: 100000,
    xpRequired: 9999999,
    backgroundGradient: ['#FFD700', '#FFFFFF', '#FFD700'],
    specialAbility: {
      name: 'The Rapture',
      damage: 99999,
      cooldown: 120000,
      color: '#FFFF00',
      description: 'Annihilates almost everything.',
    },
    units: [
      {
        id: 'asc_angel',
        name: 'Archangel',
        type: UnitType.MELEE,
        movementType: MovementType.FLY, // Flying Melee!
        cost: 3000,
        health: 6000,
        damage: 1000,
        range: 80,
        movementSpeed: 90,
        attackSpeed: 2.5,
        width: 70,
        height: 100,
        trainTime: 6500,
      },
      {
        id: 'asc_demigod',
        name: 'Demigod',
        type: UnitType.RANGED,
        movementType: MovementType.HOVER, // Floats above ground
        cost: 5000,
        health: 4500,
        damage: 3000,
        range: 900,
        movementSpeed: 60,
        attackSpeed: 1.0,
        width: 70,
        height: 110,
        trainTime: 9000,
      },
      {
        id: 'asc_titan',
        name: 'Celestial Titan',
        type: UnitType.TANK,
        movementType: MovementType.WALK,
        cost: 15000,
        health: 35000,
        damage: 5000,
        range: 250,
        movementSpeed: 35,
        attackSpeed: 0.8,
        width: 200, // Massive sprite
        height: 200,
        trainTime: 18000,
      },
      {
        id: 'asc_oracle',
        name: 'Oracle',
        type: UnitType.SUPPORT,
        movementType: MovementType.HOVER,
        cost: 10000,
        health: 5000,
        damage: 0,
        range: 1200, // Full screen aura
        movementSpeed: 50,
        attackSpeed: 0.5,
        width: 60,
        height: 90,
        trainTime: 11000,
      },
      {
        id: 'asc_seraphim',
        name: 'Seraphim',
        type: UnitType.FLYING,
        movementType: MovementType.FLY,
        cost: 15000,
        health: 10000,
        damage: 2000,
        range: 700,
        movementSpeed: 130,
        attackSpeed: 4.0,
        width: 120,
        height: 120,
        trainTime: 14000,
      },
      // GOD UNIT
      {
        id: 'asc_god_arbiter',
        name: 'The Arbiter',
        type: UnitType.GOD,
        movementType: MovementType.TELEPORT, // Unique mechanic
        cost: 250000,
        health: 250000,
        damage: 25000, // One shots most things
        range: 500,
        movementSpeed: 0, // It doesn't walk, it warps
        attackSpeed: 0.5, // Slow, deliberate attacks
        width: 300,
        height: 400,
        trainTime: 60000, // 1 Minute build time
      },
    ],
    turrets: [
      { id: 'turret_8_light', name: 'Divine Light', cost: 60000, damage: 3000, range: 900, reloadTime: 200, projectileType: ProjectileType.BEAM },
      { id: 'turret_8_med', name: 'Judgement Spire', cost: 180000, damage: 25000, range: 1500, reloadTime: 4000, projectileType: ProjectileType.LASER },
      { id: 'turret_8_heavy', name: 'Omega Cannon', cost: 600000, damage: 150000, range: 2500, reloadTime: 15000, projectileType: ProjectileType.BEAM },
    ],
  },
];


// --- BASE UPGRADES CONFIGURATION ---
export const UPGRADES: Record<UpgradeType, BaseUpgradeStats> = {
  [UpgradeType.ECONOMY]: {
    id: UpgradeType.ECONOMY,
    name: 'Economy Tier',
    description: 'Increases Gold Income by 10% and unlocks +1 Worker Slot.',
    baseCost: 300,       
    costMultiplier: 1.5, 
    valuePerLevel: 0.10, // +10%
    maxLevel: 0,         
  },
  [UpgradeType.FACTORY]: {
    id: UpgradeType.FACTORY,
    name: 'Industrialization',
    description: 'Reduces Unit Training time.',
    baseCost: 400,
    costMultiplier: 1.6,
    valuePerLevel: 0.05, 
    maxLevel: 10,        
  },
  [UpgradeType.WORKER]: {
    id: UpgradeType.WORKER,
    name: 'Hire Worker',
    description: 'Hires a worker to fill an available slot.',
    baseCost: 100,
    costMultiplier: 1.1, 
    valuePerLevel: 1,    
    maxLevel: 0,         
  }
};

// --- AI CONFIGURATION ---
export const AI_CONFIG: AiConfig = {
  // CHEAT SETTINGS
  // Designed to let the AI "feed" the player units without running out of money.
  passiveGoldPerSecond: 25,  // Gives AI ~1500 gold/minute for free
  passiveXpPerSecond: 10,    // AI will reach Age 2 in ~50 seconds even if it does nothing
  unitTrainXpBonus: 50,      // AI levels up faster the more it fights
  
  reactionTime: 1000,      
  personality: AiPersonality.BALANCED,
  
  ageBehaviors: {
    // Age 1: Stone Age - Aggressive Feeder
    0: {
      ageIndex: 0,
      aggressiveness: 0.8,
      spawnIntervalRange: [2000, 4000], // Spams units frequently
      preferredUnitTypes: [UnitType.MELEE, UnitType.RANGED],
      saveForSpecial: false,
    },
    // Age 2: Ancient - Tactical
    1: {
      ageIndex: 1,
      aggressiveness: 0.6,
      spawnIntervalRange: [3000, 6000],
      preferredUnitTypes: [UnitType.TANK, UnitType.RANGED],
      saveForSpecial: true, 
    },
    // Age 3: Medieval - Siege Push
    2: {
      ageIndex: 2,
      aggressiveness: 0.5,
      spawnIntervalRange: [4000, 8000],
      preferredUnitTypes: [UnitType.TANK, UnitType.SUPPORT],
      saveForSpecial: true,
    },
    // Age 4: Renaissance - Ranged Spam
    3: {
      ageIndex: 3,
      aggressiveness: 0.7,
      spawnIntervalRange: [2000, 5000],
      preferredUnitTypes: [UnitType.RANGED], 
      saveForSpecial: false,
    },
    // Age 5: Industrial - Mixed Arms
    4: {
      ageIndex: 4,
      aggressiveness: 0.6,
      spawnIntervalRange: [5000, 9000],
      preferredUnitTypes: [UnitType.TANK, UnitType.SUPPORT],
      saveForSpecial: true, 
    },
    // Age 6: Modern - Air & Fast
    5: {
      ageIndex: 5,
      aggressiveness: 0.8,
      spawnIntervalRange: [3000, 6000],
      preferredUnitTypes: [UnitType.FLYING, UnitType.MELEE],
      saveForSpecial: true, 
    },
    // Age 7: Cyber - Heavy Hitters
    6: {
      ageIndex: 6,
      aggressiveness: 0.7,
      spawnIntervalRange: [5000, 10000],
      preferredUnitTypes: [UnitType.RANGED, UnitType.TANK],
      saveForSpecial: true,
    },
    // Age 8: Ascension - End Game
    7: {
      ageIndex: 7,
      aggressiveness: 1.0, // Relentless
      spawnIntervalRange: [1000, 3000],
      preferredUnitTypes: [UnitType.GOD, UnitType.FLYING],
      saveForSpecial: true,
    },
  }
};