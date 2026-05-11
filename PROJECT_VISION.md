# Desktop Pet App - Project Vision

## Core Concept
A charming desktop companion app that lives in the corner of your screen. Users care for a virtual pet through simple daily interactions without it being intrusive or annoying.

## Technical Stack
- **Electron** (cross-platform: Windows/Mac/Linux)
- HTML/CSS/JavaScript for UI
- Local JSON storage for persistence
- Transparent, always-on-top window for pet

## Design Philosophy
- **Low pressure, high charm** — like Animal Crossing, not Tamagotchi
- **Respectful of user's attention** — visual cues over notifications
- **Quick interactions** — feeding/petting takes seconds, not minutes
- **Progressive enhancement** — start simple, add polish over time

## Core Features (Phase 1 - MVP)

### Pet Behavior
- Idle animations (bouncing, blinking, breathing)
- Random movement along screen edge/corner
- State changes based on stats (happy/neutral/sad)
- Basic stats: Hunger, Happiness, Energy

### Interaction System
- **Click to pet** — increases happiness, shows heart animation
- **Right-click menu** — opens context menu with options:
  - Feed
  - Play  
  - Stats
  - Settings

### Feed System
- Window expands to show food inventory
- Food items have different effects (basic kibble vs. premium treats)
- Drag/click food to feed pet
- Inventory persists, replenishes via daily login rewards

### Persistence
- Save pet state to JSON (stats, inventory, last interaction time)
- Load state on app launch
- Graceful handling of missed days (pet doesn't die, just gets sad)

### Window Behavior
- Transparent background (only pet visible)
- Always-on-top by default
- Draggable to reposition
- Remembers last position
- Can minimize to system tray

## Future Features (Later Phases)

### Art & Animation
- Replace geometric placeholder with pixel art sprites
- Multiple animation states (walk, eat, sleep, play)
- Sprite sheet implementation

### Progression System
- Daily login rewards (food, toys, cosmetics)
- Achievement tracking (care streak, interactions)
- Level/growth system
- Pet aging/evolution

### Customization
- Accessories (hats, collars, backgrounds)
- Color variations
- Multiple pet species/types
- Name your pet

### Enhanced Interactions
- Mini-games (fetch, tug-of-war)
- Toy system (ball, yarn, etc.)
- Pet tricks/behaviors unlock over time
- Sound effects (optional, user toggle)

### Smart Behavior
- Detect fullscreen apps and go dormant
- Detect system idle and have pet sleep
- Time-of-day awareness (pet sleeps at night)
- Gentle system tray notifications (max once daily)

## UI/UX Principles

### Non-Invasive Design
- Default position: bottom-right corner
- No popup spam — visual cues only
- Pet window expands/contracts for menus (don't spawn new windows)
- Click-through option for when user needs to focus

### Visual Feedback
- Immediate animation response to interactions
- Stat bars update visually
- Particle effects for actions (hearts, sparkles, etc.)
- Expression changes based on mood

### Accessibility
- Keyboard shortcuts for common actions
- Pause/hide option for presentations
- Customizable update frequency
- Low resource usage (< 100MB RAM target)

## Development Approach
- Build in small, testable increments
- Prioritize core loop (pet exists → gets hungry → user feeds → pet happy)
- Placeholder art early, polish later
- Test cross-platform as features are added

## Success Metrics (Subjective)
- Is it fun to check in daily?
- Does it feel alive, not robotic?
- Can you use your computer normally with it running?
- Do interactions feel rewarding?

---

## Phase Breakdown (Suggested Order)

**Phase 1:** Basic window + geometric pet + click to pet  
**Phase 2:** Stats system + state persistence  
**Phase 3:** Right-click menu + feed system  
**Phase 4:** Inventory + daily rewards  
**Phase 5:** Replace art with sprites  
**Phase 6:** Polish + additional features

---

## Notes for Development
This document serves as a reference for the project vision and goals. Build incrementally rather than attempting to implement everything at once. Each phase should result in a working, testable version of the app that can be refined before moving to the next phase.
