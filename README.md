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

+++bash
src/
├── assets/          # Sprites, Audio, Backgrounds
├── game/            # Phaser Game Logic
│   ├── config/      # Game Data (Ages, Units, Upgrades)
│   ├── entities/    # Classes (Unit, Base, Projectile)
│   ├── scenes/      # Phaser Scenes (Boot, Preload, Main)
│   └── systems/     # Managers (Wave, Economy, AI)
├── store/           # Zustand State Stores (Gold, XP, Queue)
├── types/           # Strict TypeScript Interfaces
└── ui/              # React Components (HUD, Queue, Menus)
+++

---

## 🎮 Gameplay Overview

### The 8 Ages
Players progress through 8 distinct eras of history (and the future). Evolution requires XP gained from combat.
1.  **Stone Age:** Primitive melee and slings.
2.  **Ancient Age:** Spartan tactics and chariots.
3.  **Medieval Age:** Knights and siege weaponry.
4.  **Renaissance:** The introduction of Gunpowder and Support units.
5.  **Industrial:** Tanks, machine guns, and Medics.
6.  **Modern Age:** Air superiority (Helicopters) and Airstrikes.
7.  **Cyber Age:** Energy shields, mechs, and lasers.
8.  **Ascension Age:** Divine entities and the "God Unit".

### The God Unit (Arbiter)
In Age 8, players can summon **The Arbiter**.
* **Behavior:** Does not walk. It teleports instantly to the largest cluster of enemies.
* **Power:** Instantly vaporizes targets.
* **Limit:** Cannot attack the enemy base directly; used for board control.

### Economy & Production
* **Queue System:** Units are queued (FIFO). Queue capacity is 6.
* **Workers:** Players buy Worker slots (visualized on the base).
* **Upgrades:**
    * **Eco Tier:** Increases passive Gold/sec.
    * **Factory:** Reduces Unit Train Time by % per level.

---

## 🛠️ Setup & Development

### 1. Install Dependencies
+++bash
npm install
+++

### 2. Run Development Server
+++bash
npm run dev
+++

### 3. Build for Production
+++bash
npm run build
+++

---

## 🗺️ Roadmap

* [x] **Phase 1:** Type Definitions & Data Architecture.
* [ ] **Phase 2:** Engine Bridge (React + Phaser) & Economy Config.
* [ ] **Phase 3:** Unit Logic (State Machines & Physics).
* [ ] **Phase 4:** UI Implementation (Queue & HUD).
* [ ] **Phase 5:** AI Director & Content Injection.
* [ ] **Phase 6:** Multiplayer Refactor (Deterministic Lockstep).