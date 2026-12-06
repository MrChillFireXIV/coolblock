# CoolBlock: Neighborhood Heat-Risk Map

**Project 3: UI for Good.** CoolBlock is a mobile-first web app that helps people find cool, safe places during a heat wave, block by block and hour by hour.

## The problem
Extreme heat is one of the deadliest weather hazards in the U.S., and it doesn't affect everyone equally. Blocks with little tree cover and lots of pavement (urban heat islands) can feel many degrees hotter than leafy neighborhoods nearby. The people who live there are often older, lower-income, or without air conditioning. Cities open cooling centers during heat emergencies, but residents often don't know where they are, whether they're open right now, or how exposed the walk there will be. (UN SDGs 3, 11 and 13.)

## What the UI does
| Feature | Why it matters |
|---|---|
| **Heat-risk overlay + hourly time slider** (with play button and hourly bar strip) | Shows *where* and *when* it's most dangerous, so people can plan errands for safer hours. |
| **Cooling centers, water and shade layers**: pins gray out when closed at the selected hour | Opening hours stay accurate at whatever hour you're looking at. |
| **"Find the nearest cool place"**: one big button | Picks the closest *open* cooling center and shows walk time, a water stop on the way, and how hot or unshaded the route is. |
| **Crowd-sourced water status**: "Report broken" | Keeps fountain information current. |
| **Stay safe tab**: heat stroke vs. heat exhaustion, one-tap 911 | Clear, scannable emergency guidance. |
| **Heat buddies checklist** | Isolation is a major risk factor; prompts people to check on older neighbors. |
| **English / Español, larger-text mode, keyboard support** | Built for the people most at risk. |

## Design principles applied
- **Visibility of system status:** the alert banner, the live "feels like" reading and open/closed badges.
- **Recognition over recall:** icons and colors are consistent across map, legend, list and filters, and colors are always paired with text labels.
- **Fitts's law:** large primary action button and touch targets of 36px or more.
- **Error prevention:** closed places are clearly marked, and the route recommendation only uses places that are open.
- **Accessibility:** semantic tabs with arrow-key support, ARIA labels, `aria-valuetext` on the slider, focus outlines, and reduced-motion support.

## Tech
A single `index.html` file (HTML/CSS/vanilla JS) with [Leaflet](https://leafletjs.com/), OpenStreetMap/CARTO tiles, and `localStorage` for language, text size and the buddy list.

## Data note
This is a **prototype with sample data** for North Philadelphia. Place names, hours and heat values are illustrative. A real version would use NWS heat-index forecasts, official city cooling-center listings, and tree-canopy / land-surface temperature data. In an emergency, call 911.
