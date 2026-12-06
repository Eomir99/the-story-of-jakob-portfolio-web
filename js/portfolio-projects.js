// Project copy from the supplied designs; screenshots are local relative assets.
export const PROJECTS = [
  {
    "kind": "Multiplayer RPG prototype · Roblox Studio",
    "title": "Roblox Dungeon Crawler",
    "status": "In development · Not released",
    "blurb": "A co-op dungeon crawler built around distinct combat roles and challenging bosses.",
    "body": ["A cooperative dungeon crawler built around distinct combat roles, challenging boss encounters and progression through increasingly complex dungeons. It is my largest game project so far.", "I designed the game and its systems and directed AI coding tools, which wrote all of the code. Key systems include a cinematic system and talent trees built to interact with armor, levels and future progression."],
    "learned": ["How many different systems interact in a real game, and how to keep it optimized", "Planning long term: making systems modular from the start so new content stays compatible", "Taking AI-assisted development from small tools to a complete, working game"],
    "cover": "./assets/portfolio/roblox-class-lineup.webp",
    "shots": [
      {
        "url": "./assets/portfolio/roblox-class-lineup.webp",
        "label": "Class line-up"
      },
      {
        "url": "./assets/portfolio/roblox-striker-talents.webp",
        "label": "Striker talent tree"
      },
      {
        "url": "./assets/portfolio/roblox-cinder-king.webp",
        "label": "The Cinder King boss"
      },
      {
        "url": "./assets/portfolio/roblox-castle-hud.webp",
        "label": "Castle entrance with HUD"
      },
      {
        "url": "./assets/portfolio/roblox-harbour-town.webp",
        "label": "Harbour town overview"
      }
    ],
    "game": false
  },
  {
    "kind": "Interactive CV game · JavaScript",
    "title": "The Story of Jakob",
    "status": "Playable",
    "blurb": "A browser platformer that turns my education and experience into a playable story.",
    "body": ["The game behind this portfolio. A short browser-based platformer that turns my education and experience into a playable story, with combat, bosses, environments and comic-style sequences.", "Every scene started as my own rough sketch. I then worked with AI image tools until the art matched what I had in mind, and directed AI coding tools to build the game."],
    "learned": ["AI asset generation: getting the images I want and combining them into consistent scenes", "What animations need, including editing sprite animations myself in Aseprite", "Generating the game’s music with locally run AI models", "Turning my own vision into a finished, hosted web game"],
    "cover": "./assets/portfolio/story-start.webp",
    "shots": [
      {
        "url": "./assets/portfolio/story-start.webp",
        "label": "Start screen"
      },
      {
        "url": "./assets/portfolio/story-comic.webp",
        "label": "Comic sequence"
      },
      {
        "url": "./assets/portfolio/story-goteborg.webp",
        "label": "Gothenburg level"
      },
      {
        "url": "./assets/portfolio/story-graduation.webp",
        "label": "Graduation boss"
      }
    ],
    "game": true
  },
  {
    "kind": "Modular planning app",
    "title": "Day by Day",
    "status": "Personal tool · Not public",
    "blurb": "Exploring how AI and automation can simplify everyday planning.",
    "body": ["A modular planning app built around a calendar. Projects, meal planning, workouts and other features are modules that plug into the same hub, so new parts can be added without rebuilding the rest.", "It also connects to outside services. For example, ChatGPT builds weekly meal plans from current supermarket deals and sends them straight back into the app. I’m now adding sharing, so calendars and their contents can be shared with family."],
    "learned": ["Designing a modular system that can keep growing into a larger ecosystem", "How much UI design decides whether an app actually feels useful", "Connecting services: a Cloudflare back end with secure login, GitHub Actions automation, a ChatGPT integration and iCloud"],
    "cover": "./assets/portfolio/day-by-day-today.webp",
    "shots": [
      {
        "url": "./assets/portfolio/day-by-day-today.webp",
        "label": "Today view"
      },
      {
        "url": "./assets/portfolio/day-by-day-calendar.webp",
        "label": "Calendar"
      },
      {
        "url": "./assets/portfolio/day-by-day-meals.webp",
        "label": "Meal planner"
      },
      {
        "url": "./assets/portfolio/day-by-day-workout.webp",
        "label": "Workout planner"
      }
    ],
    "game": false
  },
  {
    "kind": "Tower defense game · Godot",
    "title": "Formation Defense",
    "status": "Early prototype · Not released",
    "blurb": "A strategy prototype built around troop formations, classes and abilities.",
    "body": ["A strategy prototype built around troop formations, classes and abilities. At its core is an elemental reaction system: elements from different units interact and trigger a tiered set of effects."],
    "learned": ["Designing a complex elemental reaction system with tiered effects", "Building reusable 2D maps with Tiled and making different terrain types connect", "Working with locally hosted AI models and structured multi-agent workflows, including an AI code reviewer"],
    "cover": "./assets/portfolio/formation-battlefield.webp",
    "shots": [
      {
        "url": "./assets/portfolio/formation-battlefield.webp",
        "label": "Battlefield in a lava map"
      },
      {
        "url": "./assets/portfolio/formation-overworld.webp",
        "label": "Campaign overworld map"
      },
      {
        "url": "./assets/portfolio/formation-equipment.webp",
        "label": "Equipment system"
      },
      {
        "url": "./assets/portfolio/formation-abilities.webp",
        "label": "Ability tree"
      }
    ],
    "game": false
  }
];
