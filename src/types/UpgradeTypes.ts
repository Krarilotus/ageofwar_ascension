export enum UpgradeType {
  ECONOMY = 'ECONOMY', // Increases gold generation
  FACTORY = 'FACTORY', // Reduces unit train time
  WORKER = 'WORKER',   // Adds a worker slot
}

export interface BaseUpgradeStats {
  id: UpgradeType;
  name: string;
  description: string;
  baseCost: number;    // Cost of Level 1
  costMultiplier: number; // How much cost increases per level (e.g., 1.5x)
  valuePerLevel: number;  // e.g., +10 gold/sec or -5% train time
  maxLevel: number;       // 0 for infinite
}