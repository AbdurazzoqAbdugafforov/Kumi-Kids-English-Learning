# 1. Game Overview & Story

Home Builder is a positive English learning game for kids (5–10). The child builds a dream house with Kumi, a friendly little builder bear. Every action teaches English vocabulary and simple A1 sentence patterns.

Story flow:

- Kumi welcomes the child to an empty land.
- Child builds house parts step by step.
- Child decorates rooms and practices words.
- Child unlocks House Tour mode and speaks English lines.

Core sentence patterns:

- This is a \_\_\_
- It is \_\_\_
- Put the **_ in the _**
- I sleep here
- I cook here

---

# 2. Full Feature List

## Must Have

- Build loop: Foundation → Walls → Roof → Door → Windows → Details → Paint
- 4 categories: Structure, Windows & Doors, Roof & Details, Paint & Decor
- Tap-to-place flow with 3-star placement quality
- Item cards with:
  - Big English word
  - Slow/normal pronunciation
  - Simple sentence
- Mini-games before placement:
  - Picture quiz
  - Listen & choose
  - Spell the word
  - Color quiz
- Room mode with 6 rooms:
  - Living Room, Kitchen, Bedroom, Bathroom, Garden, Balcony
- 50+ furniture items
- Gamification:
  - Completion %, Coins, XP, Level, Streak
  - Daily Quest
  - 30+ badges
  - Top-10 friends leaderboard
- Progression:
  - 10 unlockable themes
  - Unlock by words learned thresholds
  - Kumi avatar shop items
- House Tour speaking mode:
  - Click object for model sentence
  - Voice recording and playback compare
- Parents Mode:
  - words learned, accuracy, time spent
  - Uzbek translation toggle helper
- Local save + cloud sync architecture + offline first

## Nice to Have

- Seasonal events
- Class mode for schools
- Printable progress certificates
- Story missions with Kumi

---

# 3. Detailed Game Flow

1. Game Entry

- Child opens Home Builder.
- Kumi appears with welcome line.

2. Build Phase (Outside)

- Child picks current build step.
- Child selects an item card.
- Child completes mini-game.
- Child places item and gets 1–3 stars + XP + coins.

3. Completion Transition

- Outside reaches 100%.
- Confetti and praise.
- “Go to Rooms” CTA.

4. Rooms & Furniture

- Child picks a room.
- Instruction appears: “Put the blue sofa in the living room.”
- Child places furniture and hears sentence audio.

5. House Tour

- Unlocks at total 100%.
- Child taps learned objects, hears full sentence.
- Child records voice and compares.

6. Daily Loop

- Daily quest + streak + badge checks.
- Progress saved locally and synced when online.

---

# 4. All Vocabulary List (80+)

House: foundation, wall, roof, door, window, chimney, balcony, floor, ceiling, stairs

Materials: wood, brick, stone, glass, metal, tile, paint, concrete

Colors: red, blue, yellow, green, orange, purple, pink, brown, black, white, gray, gold

Outside: garden, tree, flower, grass, path, mailbox, lamp, bench, fountain, garage

Living room: sofa, armchair, table, rug, lamp, shelf, TV, clock, picture, curtain

Kitchen: fridge, oven, sink, spoon, plate, cup, kettle, cabinet, chair, table

Bedroom: bed, pillow, blanket, wardrobe, desk, toy, book, mirror, lamp, chair

Bathroom: bathtub, shower, toilet, towel, soap, toothbrush, mirror, tap

Garden/Balcony: plant, pot, watering can, swing, slide, ball, bike, umbrella, flower box, windmill

Actions: build, place, open, close, paint, clean, wash, cook, sleep, sit, stand, water

---

# 5. UI/UX Wireframes Description

Screen A: Home Builder Landing

- Kumi mascot
- Empty plot art
- Start button
- Top HUD (coins, XP, level, streak)

Screen B: Build Workspace

- Left: category tabs + step chips
- Center: house scene + placement zones
- Right: item learning card + audio buttons

Screen C: Mini-Game Panel

- Large prompt and options
- One interaction per task
- Friendly retry language

Screen D: Placement Result

- Star reward 1–3
- Positive Kumi reaction

Screen E: Rooms Map

- 6 room cards with progress
- Select room to decorate

Screen F: Room Decor

- Instruction card
- Furniture cards list
- Tap to place

Screen G: House Tour

- Clickable learned objects
- Subtitle sentence
- Speak-after-Kumi workflow

Screen H: Parents Mode

- Stats cards
- Accuracy and time charts
- Uzbek helper toggle

---

# 6. Gamification & Progression System

Stats:

- Completion % = outside + rooms weighted
- Coins for placements and mini-games
- XP and Level (linear thresholds)
- Daily streak by play date

Daily Quest examples:

- Learn 8 new words
- Use 5 color words
- Decorate 1 room
- Record 3 voice lines

Badges:

- 30+ milestones across building, words, speaking, streak, collection

Unlocks:

- 10 themes: Modern, Forest, Beach, Castle, Space, Snow, Farm, Jungle, City, Magic
- Theme thresholds by total words learned
- Avatar shop cosmetics for Kumi

---

# 7. Technical Architecture

Stack decision:

- Use existing Kumi Eng stack (Next.js + React + TypeScript).
- Game module implemented as client component.

Frontend modules:

- `src/lib/home-builder.ts`:
  - Types, data catalogs, helper calculators
- `src/components/games/HomeBuilder.tsx`:
  - Build loop, mini-games, room mode, tour, parent stats
- `src/app/(dashboard)/games/page.tsx`:
  - Integrates Home Builder card and launcher

Audio:

- SpeechSynthesis for model pronunciation
- Optional prerecorded audio pack extension

Storage:

- localStorage first for instant offline play
- cloud sync adapter layer for Firebase/Supabase
- queued sync on reconnect

Suggested backend entities:

- home_builder_progress
- vocabulary_progress
- daily_quest_state
- badge_unlocks
- leaderboard_entries
- parent_settings

Offline support:

- cache static assets and game bundle
- local event queue for XP/coins/placements
- sync conflict policy: merge by timestamp + max counters

---

# 8. Monetization Ideas (no ads)

Allowed only:

- Coin economy
- Avatar cosmetics

Rules:

- No ads
- No paywall for core learning content
- Purchases only cosmetic or optional speed-up

Ideas:

- Coin bundles for avatar shop
- Premium Kumi outfit packs
- Theme preview tickets (visual only)

---

# 9. Future Updates Roadmap (6 months)

Month 1

- Core build phase + 4 mini-games + base progression

Month 2

- Full 6-room furniture mode + expanded vocab packs

Month 3

- House Tour speaking V1 + leaderboard V1

Month 4

- Theme unlock polish + avatar shop expansion

Month 5

- Adaptive difficulty and pronunciation feedback upgrades

Month 6

- Seasonal content + parent reports V2 + optimization pass
