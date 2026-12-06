# CoolBlock: Neighborhood Heat-Risk Map

**Project 3: UI for Good.** CoolBlock is a mobile-first web app that helps people find cool, safe places during a heat wave, block by block and hour by hour.

**Live site:** https://mrchillfirexiv.github.io/coolblock/

## The problem
Extreme heat is one of the deadliest weather hazards in the U.S., and it doesn't affect everyone equally. Blocks with little tree cover and lots of pavement (urban heat islands) can feel many degrees hotter than leafy neighborhoods nearby. The people who live there are often older, lower-income, or without air conditioning. Cities open cooling centers during heat emergencies, but residents often don't know where they are, whether they're open right now, or how exposed the walk there will be. (UN SDGs 3, 11 and 13.)

## Who it's for and their main goal
- **Primary user:** a resident during a heat emergency, often on a phone, often stressed or already overheating.
  **Goal:** *"Where can I cool down right now, and how do I get there safely?"*
- **Secondary user:** a neighbor or family member checking on someone at risk.

Because people learn an interface by trying to reach their goal, not by reading instructions, the whole UI is built around one primary action: **Find the nearest cool place**.

## Features
| Feature | What it does |
|---|---|
| Heat-risk map + time bar | The block-by-block "feels like" temperature for any hour today. Drag the bars or slider, use ← → keys, or press play. |
| Cooling centers, water, shade | Pins gray out with a red × when they are closed at the selected hour or a fountain is reported broken. |
| Find the nearest cool place | Picks the closest *open* cooling center and shows walk time, a water stop on the way, how hot the route is, and step-by-step directions. You can switch to one of two other open options. |
| Neighbor fountain reports | "Report not working" on any fountain, with Undo. |
| Stay safe | Heat stroke vs. heat exhaustion signs, one-tap 911, a "heat buddies" check-in list, and quick tips. |
| Help | A three-step how-to, keyboard shortcuts, why the project matters, and the test-session ratings. |
| Accessibility | English/Español, larger-text mode, full keyboard support, screen-reader labels, reduced-motion support. |

## How the course's design principles shaped the UI
| Course concept (lecture) | Where it shows up in CoolBlock |
|---|---|
| **Learnability: learn by doing** (Learning) | One big primary button for the main goal. Help is available but not required. |
| **Affordances & signifiers** | The "You · drag me" tag on the location dot (it disappears after the first drag). The time-bar bars use a resize cursor and can be scrubbed. Clickable titles are underlined. |
| **Constraints** | The "Add" button is disabled until a name is typed, so there's no error message to show. Route choices only include places that are open. |
| **Mapping** | The hourly bars sit directly above the slider they control. Each map-key row uses the same symbol as its pins. |
| **Feedback** | The map recolors instantly as the hour changes, the "Finding you…" location state, toasts after every report or edit, and a highlighted destination pin. |
| **Consistency / regularity** | One icon set is shared by pins, key and lists. There is exactly one style each for primary, secondary, ghost and text-link buttons. |
| **Simplicity: reduction** | The open-centers list hides once a route exists, and Places shows the nearest 3 per type behind "Show all". |
| **Simplicity: double duty** | The map key is both the legend and the layer toggles. The hourly bars are both a chart and a control. |
| **Icons need labels** | Every header button has a text label (short labels on phones), and the map key shows names, not just color squares. |
| **Color: 60-30-10 rule** | 60% warm neutral surfaces, 30% dark ink, 10% teal accent used only for actions. Heat colors (yellow → dark red, no pure red) are used only for data. |
| **Color blindness: don't rely on color alone** | Pins differ by shape (teardrop / circle / rounded square), status uses a dot plus words, closed places get a × badge, and risk levels are always written out. |
| **Contrast for calls to action** | The teal primary button is the highest-contrast element in the panel. |
| **Errors: mode errors** | The selected hour is a mode, so it's labeled **Now** or **Forecast** in the conditions card and time bar. When you're viewing another hour, a banner at the top of the map says so and offers "Back to now". |
| **Errors: description slips** | "Report not working" is a quiet text link placed apart from the big "Directions" button. The remove (×) button is set apart from the check-in checkbox. |
| **Errors: undo instead of confirmation dialogs** | Reporting a fountain, removing a buddy and starting a new day can each be undone from a toast. There are no "Are you sure?" pop-ups. |
| **Error messages** | Location errors are polite and plain, say what went wrong, and suggest a fix ("…or drag the black dot to where you are"). |
| **User control & freedom (clearly marked exits)** | "Clear route", "Back to now", dialog close/Esc and collapsible map key. |
| **Heuristic: flexibility & efficiency** | Hidden keyboard shortcuts (← → N F ?) for expert users, listed in Help. |
| **Heuristic: help & documentation** | A short, skimmable Help dialog with three steps and icons. |
| **Working memory under stress** (People) | Route steps are written out and stay on screen, so nobody has to remember them. |
| **Progressive disclosure & choice overload** (People) | One recommended destination, two alternatives, and nothing more. Lists expand on request. |
| **Motivation: highlight what's left** (People) | The check-in list says "2 left to check on today" rather than "1 of 3 done". |
| **Mental models / plain language** (People) | "Feels like" has a ? that explains it in one sentence. Reading is kept short and scannable. |
| **Direct manipulation** (Interaction styles) | Drag the "you" dot, scrub the hourly bars, and pinch or drag the map, all with continuous, reversible feedback. |
| **Self-reported metrics** (Evaluation) | After each "Find", a 1–5 ease rating (Likert). Help shows the count, average and top-2-box % for user testing. |

## Tech
- **Svelte 5 + Vite** (course framework), with components in `src/components/` and shared state in `src/lib/state.svelte.js` (runes).
- **Leaflet** + OpenStreetMap tiles.
- `npm install`, then `npm run dev` to develop and `npm run build` to build into `docs/`, which GitHub Pages serves.
- `legacy/index.html` is the first single-file prototype, kept for comparing before and after.

## Data note
This is a **prototype with sample data** for North Philadelphia. Place names, hours, reports and heat values are illustrative. A real version would use National Weather Service heat-index forecasts, official city cooling-center listings, and tree-canopy / land-surface temperature data. In an emergency, call 911.
