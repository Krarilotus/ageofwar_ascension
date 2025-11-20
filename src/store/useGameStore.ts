import { create } from 'zustand';
import { GameState, TrainingQueueItem } from './gameStore.interface';
import { GAME_CONFIG } from '../game/config/GlobalConfig';
import { UPGRADE_DATA } from '../game/config/UpgradeData';
import { AGES } from '../game/config/AgeConfig';
import { EventBus, EVENTS } from '../game/utils/EventBus';
import { UpgradeType } from '../types/UpgradeTypes';

// Helper to generate unique IDs for queue items
const generateId = () => Math.random().toString(36).substr(2, 9);

export const useGameStore = create<GameState>((set, get) => ({
  // --- INITIAL STATE ---
  gold: GAME_CONFIG.initialGold,
  mana: GAME_CONFIG.initialMana, // NEW
  xp: 0,
  currentAge: 0,
  currentHp: GAME_CONFIG.initialBaseHp,
  maxHp: GAME_CONFIG.initialBaseHp,
  
  // Worker Economy
  totalWorkers: 0,
  workerSlots: GAME_CONFIG.baseWorkerSlots,
  goldWorkers: 0,
  manaWorkers: 0,
  
  // Upgrade Levels
  ecoLevel: 0,
  factoryLevel: 0,
  abilityLevel: 0, // NEW
  turretSlotsUnlocked: 0,
  
  // Calculated Rates
  goldIncomeRate: 0, 
  manaIncomeRate: 0,
  trainSpeedMultiplier: 1.0,
  abilityCooldownMultiplier: 1.0, // NEW
  
  queue: [],
  maxQueueSize: GAME_CONFIG.baseQueueSize,

  // --- ACTIONS ---

  addGold: (amount: number) => set((state) => ({ gold: state.gold + amount })),
  addMana: (amount: number) => set((state) => ({ mana: state.mana + amount })),
  
  addXp: (amount: number) => set((state) => {
    return { xp: state.xp + amount };
  }),

  takeDamage: (amount: number) => set((state) => {
    const newHp = state.currentHp - amount;
    if (newHp <= 0) {
        EventBus.emit(EVENTS.GAME_OVER);
        return { currentHp: 0 };
    }
    EventBus.emit(EVENTS.BASE_DAMAGED, { current: newHp, max: state.maxHp });
    return { currentHp: newHp };
  }),

  buyUpgrade: (type: UpgradeType) => {
    const state = get();
    const upgradeData = UPGRADE_DATA[type];
    
    // 1. Determine Current Level for Cost Calc
    let currentLevel = 0;
    if (type === UpgradeType.ECONOMY) currentLevel = state.ecoLevel;
    if (type === UpgradeType.FACTORY) currentLevel = state.factoryLevel;
    if (type === UpgradeType.ABILITY_COOLDOWN) currentLevel = state.abilityLevel;
    if (type === UpgradeType.TURRET) currentLevel = state.turretSlotsUnlocked;
    if (type === UpgradeType.WORKER) currentLevel = state.totalWorkers;

    // 2. Check Max Level
    if (upgradeData.maxLevel > 0 && currentLevel >= upgradeData.maxLevel && type !== UpgradeType.WORKER) {
        return; 
    }

    // 3. Calculate Cost
    let cost = 0;
    if (upgradeData.customCosts) {
        cost = upgradeData.customCosts[currentLevel] || 999999;
    } else {
        cost = Math.floor(upgradeData.baseCost * Math.pow(upgradeData.costMultiplier, currentLevel));
    }

    // 4. Special Checks
    if (type === UpgradeType.WORKER) {
       if (state.totalWorkers >= state.workerSlots) return; // No room
    }

    // 5. Transaction
    if (state.gold >= cost) {
        set((prev) => {
            const newState: Partial<GameState> = { gold: prev.gold - cost };
            
            // Apply Upgrade Effects
            switch (type) {
                case UpgradeType.ECONOMY:
                    newState.ecoLevel = prev.ecoLevel + 1;
                    // Logic: +1 Worker Slot per Eco Level (as per your request)
                    // Formula: Base + (Age * 2) + (EcoLevel * 1)
                    newState.workerSlots = GAME_CONFIG.baseWorkerSlots + 
                                           (prev.currentAge * GAME_CONFIG.slotsPerAge) + 
                                           (newState.ecoLevel * GAME_CONFIG.slotsPerEcoUpgrade);
                    break;
                case UpgradeType.FACTORY:
                    newState.factoryLevel = prev.factoryLevel + 1;
                    // Cap at 50% reduction (0.1 per level * 5 levels)
                    newState.trainSpeedMultiplier = Math.max(0.5, 1.0 - (newState.factoryLevel * upgradeData.valuePerLevel));
                    break;
                case UpgradeType.ABILITY_COOLDOWN:
                    newState.abilityLevel = prev.abilityLevel + 1;
                    newState.abilityCooldownMultiplier = Math.max(0.5, 1.0 - (newState.abilityLevel * upgradeData.valuePerLevel));
                    break;
                case UpgradeType.TURRET:
                    newState.turretSlotsUnlocked = prev.turretSlotsUnlocked + 1;
                    // Fire event so Phaser knows to draw the new tower slot visual
                    EventBus.emit(EVENTS.UPDATE_SETTINGS, { type: 'TURRET_SLOT', level: newState.turretSlotsUnlocked });
                    break;
                case UpgradeType.WORKER:
                    newState.totalWorkers = prev.totalWorkers + 1;
                    // Auto-assign new workers to Gold for convenience
                    newState.goldWorkers = prev.goldWorkers + 1;
                    break;
            }
            return newState;
        });
    }
  },

  // Worker Management
  hireWorker: () => {
      get().buyUpgrade(UpgradeType.WORKER);
  },

  assignWorker: (type: 'GOLD' | 'MANA') => set((state) => {
      if (type === 'MANA' && state.goldWorkers > 0) {
          return { goldWorkers: state.goldWorkers - 1, manaWorkers: state.manaWorkers + 1 };
      }
      if (type === 'GOLD' && state.manaWorkers > 0) {
          return { manaWorkers: state.manaWorkers - 1, goldWorkers: state.goldWorkers + 1 };
      }
      return {};
  }),
  
  unassignWorker: (type: 'GOLD' | 'MANA') => { 
      // Simplified: Just toggle to the other type using assignWorker logic
      const state = get();
      if (type === 'GOLD') state.assignWorker('MANA');
      if (type === 'MANA') state.assignWorker('GOLD');
  },

  trainUnit: (unitId: string) => {
    const state = get();
    if (state.queue.length >= state.maxQueueSize) return;

    const currentAgeData = AGES[state.currentAge];
    const unitStats = currentAgeData.units.find(u => u.id === unitId);
    
    if (!unitStats) return;

    if (state.gold >= unitStats.cost) {
        set((prev) => ({
            gold: prev.gold - unitStats.cost,
            queue: [
                ...prev.queue, 
                {
                    uniqueId: generateId(),
                    unitId: unitId,
                    progress: 0,
                    totalTrainTime: unitStats.trainTime * prev.trainSpeedMultiplier
                }
            ]
        }));
    }
  },

  sellTurret: (slotIndex: number, refundAmount: number) => {
      set((state) => ({ gold: state.gold + refundAmount }));
      // Note: Phaser handles the removal of the sprite
  },

  // --- CORE LOOP (Called by Phaser Fixed Timestep) ---
  tick: (deltaMs: number) => {
    set((state) => {
        const changes: Partial<GameState> = {};

        // 1. Income Calculation
        const ecoMult = 1.0 + (state.ecoLevel * UPGRADE_DATA[UpgradeType.ECONOMY].valuePerLevel);
        
        // Gold: Base + (Workers * 1) * EcoMultiplier
        // Using deltaMs / 1000 because rates are per second
        const currentGoldRate = (GAME_CONFIG.baseGoldIncome + (state.goldWorkers * GAME_CONFIG.workerGoldIncome)) * ecoMult;
        changes.gold = state.gold + (currentGoldRate * (deltaMs / 1000));
        changes.goldIncomeRate = currentGoldRate;

        // Mana: Base + (Workers * 2) * EcoMultiplier
        const currentManaRate = (GAME_CONFIG.baseManaIncome + (state.manaWorkers * GAME_CONFIG.workerManaIncome)) * ecoMult;
        changes.mana = state.mana + (currentManaRate * (deltaMs / 1000));
        changes.manaIncomeRate = currentManaRate;

        // 2. Queue Processing
        if (state.queue.length > 0) {
            const newQueue = [...state.queue];
            const activeUnit = newQueue[0];

            activeUnit.progress += deltaMs;

            if (activeUnit.progress >= activeUnit.totalTrainTime) {
                EventBus.emit(EVENTS.SPAWN_UNIT, { unitId: activeUnit.unitId });
                newQueue.shift(); 
            }

            changes.queue = newQueue;
        }

        return changes;
    });
  }
}));