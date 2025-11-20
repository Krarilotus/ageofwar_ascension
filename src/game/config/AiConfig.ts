import { AiConfig, AiPersonality } from '../../types/AiTypes';
import { UnitType } from '../../types/UnitTypes';

export const AI_SETTINGS: AiConfig = {
  // CHEAT SETTINGS
  passiveGoldPerSecond: 25,  
  passiveXpPerSecond: 10,    
  unitTrainXpBonus: 50,      
  
  reactionTime: 1000,      
  personality: AiPersonality.BALANCED,
  
  ageBehaviors: {
    // Age 1: Stone Age
    0: {
      ageIndex: 0,
      aggressiveness: 0.8,
      spawnIntervalRange: [2000, 4000], 
      preferredUnitTypes: [UnitType.MELEE, UnitType.RANGED],
      saveForSpecial: false,
    },
    // Age 2: Ancient
    1: {
      ageIndex: 1,
      aggressiveness: 0.6,
      spawnIntervalRange: [3000, 6000],
      preferredUnitTypes: [UnitType.TANK, UnitType.RANGED],
      saveForSpecial: true, 
    },
    // Age 3: Medieval
    2: {
      ageIndex: 2,
      aggressiveness: 0.5,
      spawnIntervalRange: [4000, 8000],
      preferredUnitTypes: [UnitType.TANK, UnitType.SUPPORT],
      saveForSpecial: true,
    },
    // Age 4: Renaissance
    3: {
      ageIndex: 3,
      aggressiveness: 0.7,
      spawnIntervalRange: [2000, 5000],
      preferredUnitTypes: [UnitType.RANGED], 
      saveForSpecial: false,
    },
    // Age 5: Industrial
    4: {
      ageIndex: 4,
      aggressiveness: 0.6,
      spawnIntervalRange: [5000, 9000],
      preferredUnitTypes: [UnitType.TANK, UnitType.SUPPORT],
      saveForSpecial: true, 
    },
    // Age 6: Modern
    5: {
      ageIndex: 5,
      aggressiveness: 0.8,
      spawnIntervalRange: [3000, 6000],
      preferredUnitTypes: [UnitType.FLYING, UnitType.MELEE],
      saveForSpecial: true, 
    },
    // Age 7: Cyber
    6: {
      ageIndex: 6,
      aggressiveness: 0.7,
      spawnIntervalRange: [5000, 10000],
      preferredUnitTypes: [UnitType.RANGED, UnitType.TANK],
      saveForSpecial: true,
    },
    // Age 8: Ascension
    7: {
      ageIndex: 7,
      aggressiveness: 1.0, 
      spawnIntervalRange: [1000, 3000],
      preferredUnitTypes: [UnitType.GOD, UnitType.FLYING],
      saveForSpecial: true,
    },
  }
};