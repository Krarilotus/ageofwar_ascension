# Age of Conflict: Reforged

**Age of Conflict: Reforged** is a high-fidelity, browser-based Real-Time Strategy (RTS) game. It is a modern re-imagining of classic side-scrolling strategy games like *Age of War*, built on a professional web stack designed for performance and scalability.

## 🚀 Tech Stack

* **Build Tool:** Vite (Fast HMR & Bundling)
* **Core Engine:** Phaser 3 (Arcade Physics, WebGL Rendering)
* **UI Layer:** React 18 + TypeScript (HUD, Menus, State Display)
* **State Management:** Zustand (Bridge between React & Phaser)
* **Styling:** SCSS / CSS Modules

---

## 📂 Project Structure

```bash
src/
├── assets/          # Sprites, Audio, Backgrounds
├── game/            # Phaser Game Logic
│   ├── config/      # Game Configuration
│   │   ├── ages/    # Modular Age Definitions (Age1_Stone.ts, etc.)
│   │   ├── AgeConfig.ts
│   │   ├── GlobalConfig.ts
│   │   └── UpgradeData.ts
│   ├── scenes/      # Phaser Scenes (MainScene.ts)
│   └── utils/       # EventBus & Helpers
├── store/           # Zustand State Stores (Economy, Queue, Workers)
├── types/           # Strict TypeScript Interfaces (Units, Projectiles)
└── ui/              # React Components (HUD, Queue, Menus)
```

---

## 🎮 Gameplay Overview

### The 8 Ages (Mechanics)
Players progress through 8 distinct eras of history. Evolution requires XP gained from combat.
1.  **Stone Age:** Focus on **Knockback**. Features the iconic **Eggomat**.
2.  **Ancient Age:** Focus on **Piercing** projectiles and Fire.
3.  **Medieval Age:** Focus on **Ground Control** (Boiling Oil) and Siege arcs.
4.  **Renaissance:** Focus on **Blind Spots** (Cannons cannot hit melee range).
5.  **Industrial:** Focus on **Chemical Warfare** (Gas clouds).
6.  **Modern Age:** Focus on **Tracking** missiles and Air units.
7.  **Cyber Age:** Focus on **Gravity** (Black Holes) and Energy Shields.
8.  **Ascension Age:** Divine entities and **Screen-Wiping** beams.

### The God Unit (The Arbiter)
In Age 8, players can summon **The Arbiter**.
* **Cost:** 2,500,000 Gold.
* **Stats:** 1,000,000 HP. 90% Resistance to all damage.
* **Behavior:** Teleports to enemy clusters and unleashes AoE devastation.

### Economy & Production
* **Dual Currency:**
    * **Gold:** Used for Units and Turrets.
    * **Mana:** Used for Special Abilities (Meteors, Airstrikes).
* **Worker Assignment:** Players must actively assign workers to Gold Mines or Mana Crystals.
* **Base Evolution:** The base is a single tower that grows vertically. Upgrades unlock 5 distinct turret slots.

### Combat Physics
We utilize a detailed resistance system, not just HP/Damage:
* **Resistances:** Units have specific resistance to **Physical, Explosive, Fire, Chemical, Energy, and Void** damage.
* **Projectiles:** Bullets travel in arcs, Beams pierce instantly, and Missiles accelerate over time.

---

## 🛠️ Setup & Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Build for Production
```bash
npm run build
```

---

## 🗺️ Roadmap

* [x] **Phase 1:** Type Definitions & Data Architecture.
* [x] **Phase 2:** Engine Bridge, Advanced Economy, & Content Definition (Ages 1-8).
* [ ] **Phase 3:** Unit Logic (State Machines, Movement, Combat, Hitboxes).
* [ ] **Phase 4:** UI Implementation (Queue, HUD, Upgrade Menu).
* [ ] **Phase 5:** AI Director & Assets.
* [ ] **Phase 6:** Multiplayer Refactor (Deterministic Lockstep).