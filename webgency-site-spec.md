# Webgency Wedding Invitation — Full Site Specification & Rebuild Prompt

> **Source:** https://webgency.tilda.ws
> **Platform:** Tilda Publishing
> **Type:** Interactive digital wedding invitation (single-page, mobile-first)
> **Example:** "Siham & Nicholas" — Moroccan/Islamic luxury theme, French language
> **Video analyzed:** Screen recording walkthrough of full invitation

---

## Table of Contents

1. [Overall Design Concept](#1-overall-design-concept)
2. [Section-by-Section Breakdown](#2-section-by-section-breakdown)
3. [Design System](#3-design-system)
4. [Animations & Interactions](#4-animations--interactions)
5. [Technical Implementation](#5-technical-implementation)
6. [Full Rebuild Prompt](#6-full-rebuild-prompt)

---

## 1. Overall Design Concept

### Theme
- **Moroccan / Islamic luxury wedding** aesthetic
- Blush pink, rose gold, champagne, and warm gold color palette
- Islamic calligraphy and Moroccan architectural elements (arches, geometric patterns)
- Crystal chandeliers and draped curtains for opulence
- Paper/parchment textures throughout
- Elegant script typography combined with Arabic calligraphy

### Layout
- **Single-page scrolling invitation** (no navigation bar)
- **Mobile-first** design — optimized for portrait phone viewing
- Full-viewport-height sections that scroll vertically
- Decorative flourish dividers between each section
- Floating music player button (bottom-right corner, persistent)

### Language
- French primary content
- Arabic calligraphy for Islamic elements (Bismillah)
- Bilingual capable (Arabic formal invitation + French details)

---

## 2. Section-by-Section Breakdown

### Section 1: Envelope Cover (Landing Screen)
**Purpose:** First impression — an interactive sealed envelope the guest "opens"

- **Background:** Soft pink/blush parchment paper texture, full-screen
- **Visual center:** A realistic pink/cream paper envelope with visible fold lines and edges
- **Wax seal:** Large gold wax seal centered on envelope flap, featuring Arabic calligraphy "Bismillah ar-Rahman ar-Rahim" in ornate circular design
- **Text below seal:** "Appuyez pour ouvrir" (Tap to open) — elegant script font, dark brown/charcoal color
- **Decorative element:** Small ornamental flourish below the text (butterfly/floral motif)
- **Interaction:** Tapping the seal/envelope triggers an opening animation

**Visual specs:**
- Envelope color: Light pink/cream (#F5E6E0 to #F0D5CE)
- Wax seal: Warm gold/champagne (#C9A96E to #D4A574)
- Text color: Dark brown (#3D2B1F)
- Font: Elegant calligraphic script

---

### Section 2: Envelope Opening Animation
**Purpose:** Theatrical reveal transition

- The envelope flap animates upward/open
- The wax seal lifts away
- Content slides up from behind the envelope
- The pink paper background continues seamlessly
- Transition reveals the main hero section beneath

---

### Section 3: Hero / Title Card
**Purpose:** Grand reveal of the couple's names and wedding date

- **Top corners:** Gold Islamic geometric lattice/arabesque pattern ornaments (left and right)
- **Background illustration:** Moroccan palace scene with:
  - Luxurious gold/champagne draped curtains framing the sides
  - Swag curtain valances with tassels at the top
  - Large crystal chandelier hanging center
  - Palm trees and Moroccan palace/riad architecture below
  - Warm blush/pink sky gradient
- **Couple names:** "Siham & Nicholas" — large elegant script/calligraphic font, dark brown color, centered
  - "Siham" on first line
  - "&" smaller, centered
  - "Nicholas" on second line
- **Date text below names:** "30 Mai 2026" — serif font, slightly smaller
- **Time:** "a partir de 16h" — lighter weight, below date
- **Overall feel:** Like looking through ornate curtains into a Moroccan palace

**Visual specs:**
- Curtain color: Warm gold/champagne (#D4A574 to #C9A87C) with sparkle/glitter texture
- Chandelier: Crystal/gold tones with detailed illustration
- Palace: Warm beige/sandstone (#E8D5C0) with Moroccan arched doorways
- Palm trees: Muted green/gold
- Sky gradient: Soft pink to warm peach (#F5D5D5 to #F0C5B5)

---

### Section 4: Moroccan Arch Transition
**Purpose:** Visual bridge between hero and formal invitation

- **Shape:** Islamic/Moroccan pointed arch (ogee arch) outline
- Drawn with thin gold/brown line art
- The arch frames the transition to the formal invitation section
- Background continues soft pink gradient
- Creates depth and cultural authenticity

---

### Section 5: Formal Arabic Invitation
**Purpose:** Traditional formal wedding invitation text in Arabic

- **Frame:** Decorative rectangular border with Moroccan arch (pointed/ogee) at the top, thin gold/brown lines
- **Top of frame:** Arabic calligraphy "Bismillah ar-Rahman ar-Rahim" — ornate calligraphic style
- **Decorative divider:** Small ornamental flourish below Bismillah
- **Body text (Arabic, right-to-left):**
  - Parents' names and formal invitation language
  - Traditional Arabic wedding invitation wording
  - Invitation to attend the wedding celebration
  - Bride and groom names mentioned formally
- **Date in Arabic:** Saturday 30 May 2026
- **Time in Arabic:** At 4 PM
- **Venue label:** Arabic text for "at the hall of"
- **Venue name:** "Himmi Palace" — elegant Latin script, centered
- **Bottom flourish:** Small decorative ornament

**Visual specs:**
- Background: Continues soft pink (#F8E0DA)
- Text color: Dark brown/charcoal (#3D2B1F)
- Arabic font: Traditional Naskh or Thuluth calligraphic style
- Frame border: Thin lines, warm brown (#8B7355)
- Ornamental dividers: Matching brown with floral/geometric motifs

---

### Section 6: Countdown Timer
**Purpose:** Build anticipation with a live countdown to the wedding

- **Heading:** "La Celebration Commence" — elegant script font, centered
- **Decorative divider:** Ornamental flourish line below heading
- **Timer display:** Four large number groups in a horizontal row:
  - `180 : 08 : 46 : 25`
  - Labels below each: "Days" / "Hours" / "Minutes" / "Seconds"
- **Typography:** Large bold serif numbers, colon separators
- **Spacing:** Generous whitespace above and below

**Visual specs:**
- Number size: ~40-48px equivalent (large, bold)
- Label size: ~12-14px, lighter weight
- Color: Dark brown (#3D2B1F)
- Separator colons: Same color, slightly smaller
- Background: Soft pink continues

---

### Section 7: Lieu (Venue / Location)
**Purpose:** Show where the wedding takes place

- **Heading:** "Lieu" — elegant script font, centered
- **Decorative divider:** Ornamental flourish line below heading
- **Location pin icon:** Warm brown/gold map pin icon, centered
- **Venue name:** "Himmi Palace" — serif/script font, centered, prominent
- **Address:** "Temara, Maroc" — smaller text below venue name
- **Venue illustration:** Large detailed watercolor-style illustration of Himmi Palace:
  - Moroccan palace architecture with grand arched entrance
  - Palm trees flanking the building
  - Garden pathway leading to entrance
  - Warm evening lighting with lanterns
  - Watercolor/soft painted style
  - Full-width image

**Visual specs:**
- Pin icon color: Warm brown (#6B4C3B)
- Venue name font: Script/serif, ~24px
- Address font: Regular serif, ~14px
- Illustration style: Watercolor, warm tones (gold, peach, green)

---

### Section 8: RSVP Form — "Confirmez Votre Presence"
**Purpose:** Collect guest attendance confirmations

- **Heading:** "Confirmez Votre Presence" — elegant script font, centered
- **Decorative divider:** Ornamental flourish line below heading
- **Form fields:**

  1. **Nom (Name)**
     - Label: "Nom" — small text above input
     - Input: Rectangular bordered text field
     - Border: Thin dark brown/charcoal lines
     - Background: Slightly lighter pink or white

  2. **Nombre de personnes (Number of people)**
     - Label: "Nombre de personnes"
     - Input: Rectangular bordered text field (number input)

  3. **Serez-vous present? (Will you be present?)**
     - Label: "Serez-vous present?" — regular text
     - Radio buttons (two options):
       - "Oui, je serai present(e)" (Yes, I will be present)
       - "Desole(e), je ne pourrai pas etre present(e)" (Sorry, I won't be able to attend)

  4. **Submit button:**
     - Text: "SOUMETTRE" — uppercase, white/cream text
     - Background: Dark olive/brown (#4A4A3A or #3D3D2D)
     - Shape: Rectangular with slight border-radius
     - Width: ~60% of container
     - Centered

**Visual specs:**
- Form background: Soft pink, same as page
- Input borders: 1-2px solid dark brown (#3D2B1F)
- Input background: Slightly transparent white or matching pink
- Input padding: ~12-16px
- Radio button style: Circle outlines, filled when selected
- Button color: Dark olive/army green-brown (#4A4A3A)
- Button text: Cream/white, uppercase, tracking/letter-spacing

---

### Section 9: Google Maps — "Itineraire Google Maps"
**Purpose:** Help guests navigate to the venue

- **Heading:** "Itineraire Google Maps" — elegant script font, centered
- **Decorative divider:** Ornamental flourish line below heading
- **Map embed:** Google Maps iframe/embed showing:
  - Himmi Palace, Temara, Morocco pinned with red marker
  - "Ouvrir dans Maps" (Open in Maps) link/button in top-left of map
  - Surrounding area visible (streets, nearby landmarks)
  - Map styled with standard Google Maps appearance
  - Rounded corners on the map container
- **Map size:** ~90% width of screen, aspect ratio roughly 4:3

---

### Section 10: Footer / Closing Message
**Purpose:** Warm closing with decorative elements

- **Illustration:** Faded/watermark-style crystal chandelier illustration (same style as hero), centered, semi-transparent
- **Closing text:** "Au plaisir de vous accueillir" (Looking forward to welcoming you) — elegant script font, centered
- **Final decorative flourish:** Ornamental divider/flourish at bottom
- **Background:** Soft pink continues to edge of page

---

### Persistent Element: Floating Music Player
**Purpose:** Background music throughout the invitation experience

- **Position:** Fixed, bottom-right corner of viewport
- **Appearance:** Dark circular button (~44-50px diameter)
- **Icon:** Pause (||) icon when music is playing
- **Color:** Dark olive/brown (#4A4A3A) with slight transparency
- **Behavior:**
  - Music auto-plays when envelope is opened (or on first interaction)
  - Tap toggles play/pause
  - Persists across all sections while scrolling
  - Does not obstruct content

---

## 3. Design System

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `bg-primary` | `#F8E0DA` to `#F5D5CE` | Main background — soft blush/rose pink |
| `bg-envelope` | `#F0D5CE` to `#EBC8BF` | Envelope paper texture |
| `gold-accent` | `#C9A96E` to `#D4A574` | Wax seal, decorative elements, curtain tones |
| `text-primary` | `#3D2B1F` | Headlines, body text — dark warm brown |
| `text-secondary` | `#6B4C3B` | Subtitles, labels — medium brown |
| `button-bg` | `#4A4A3A` | Submit button, music player — dark olive/brown |
| `button-text` | `#F5F0EB` | Button label text — cream white |
| `border` | `#3D2B1F` | Form input borders, decorative frames |
| `white-accent` | `#FFFAF5` | Input backgrounds, highlights |

### Typography

| Role | Font Style | Weight | Size (mobile) |
|------|-----------|--------|---------------|
| Section headings | Elegant calligraphic script (e.g., Great Vibes, Playfair Display SC, or Cormorant) | Regular | 28-36px |
| Couple names | Large calligraphic script | Regular | 48-64px |
| Arabic calligraphy | Traditional Naskh/Thuluth (e.g., Amiri, Scheherazade, Noto Naskh Arabic) | Regular | 24-32px |
| Body text | Clean serif (e.g., Cormorant Garamond, EB Garamond) | Regular | 16-18px |
| Form labels | Clean serif or sans-serif | Regular | 14-16px |
| Countdown numbers | Bold serif | Bold | 40-48px |
| Countdown labels | Light serif/sans | Light | 12-14px |
| Button text | Sans-serif or serif | Medium, uppercase | 14-16px, letter-spacing: 2-3px |

### Decorative Elements

| Element | Description |
|---------|-------------|
| Ornamental flourish dividers | Thin horizontal line with a small diamond/floral motif in the center, matching `text-primary` color |
| Islamic geometric lattice | Gold arabesque corner ornaments in hero section |
| Moroccan arch frame | Ogee/pointed arch outline for section transitions and formal invitation frame |
| Wax seal | Realistic gold circular seal with embossed Arabic calligraphy |
| Crystal chandelier | Detailed illustration used in hero and footer (watermark) |
| Draped curtains | Illustrated gold/champagne fabric with tassels and swags |
| Floral/butterfly motifs | Small ornamental accents near dividers |

### Textures

| Texture | Application |
|---------|-------------|
| Paper/parchment | Subtle paper grain texture on all backgrounds — adds tactile warmth |
| Envelope paper | Slightly more pronounced paper texture with visible fiber/grain |
| Watercolor | Venue illustration rendered in soft watercolor style |
| Sparkle/glitter | Subtle shimmer on curtain fabric |

---

## 4. Animations & Interactions

### Envelope Opening Sequence
1. **Initial state:** Sealed envelope with wax seal, centered on screen
2. **On tap:** Wax seal lifts/floats upward and fades
3. **Envelope flap:** Top triangle unfolds upward (CSS transform: rotateX)
4. **Content reveal:** Main invitation content slides up from behind envelope
5. **Music starts:** Background audio begins playing after user interaction
6. **Transition:** Envelope elements fade out, hero section fades in

### Scroll Animations
- **Fade-in-up:** Each section fades in and slides up slightly as it enters viewport
- **Parallax (subtle):** Background illustrations move at slower scroll speed than text
- **Countdown:** Numbers update in real-time (JavaScript setInterval, 1-second updates)
- **Decorative elements:** Flourishes may have subtle scale-in animation on scroll entry

### Music Player
- Toggle play/pause on tap
- Visual feedback: icon switches between play (triangle) and pause (||)
- Smooth fade-in of audio on first play

### Form Interactions
- Input fields: Border color darkens on focus
- Radio buttons: Fill animation on selection
- Submit button: Subtle scale/shadow change on tap
- Success state: Confirmation message after submission

---

## 5. Technical Implementation

### Platform & Stack
- **Original:** Tilda Publishing (block-based website builder)
- **Rebuild options:** HTML/CSS/JS, Next.js, Astro, or any static site framework
- **Mobile-first:** Design primarily for 375-430px width (iPhone viewport)
- **Responsive:** Should also work on tablets and desktop (content centered, max-width ~500px)

### Key Components

```
project/
├── index.html
├── css/
│   ├── styles.css          # Main styles
│   ├── animations.css      # Envelope & scroll animations
│   └── arabic.css          # RTL text & Arabic typography
├── js/
│   ├── envelope.js         # Envelope open interaction
│   ├── countdown.js        # Live countdown timer
│   ├── music-player.js     # Audio play/pause control
│   ├── scroll-reveal.js    # Intersection Observer animations
│   └── form-handler.js     # RSVP form -> Google Sheets
├── assets/
│   ├── images/
│   │   ├── envelope-bg.png        # Paper texture
│   │   ├── wax-seal.png           # Gold seal with calligraphy
│   │   ├── curtains-chandelier.png # Hero background illustration
│   │   ├── islamic-lattice.png    # Corner ornaments
│   │   ├── moroccan-arch.svg      # Arch frame
│   │   ├── venue-illustration.png # Himmi Palace watercolor
│   │   ├── chandelier-watermark.png # Footer chandelier
│   │   └── flourish-divider.svg   # Ornamental divider
│   ├── fonts/
│   │   ├── script-heading.woff2   # Calligraphic script font
│   │   ├── arabic-calligraphy.woff2
│   │   └── serif-body.woff2
│   └── audio/
│       └── background-music.mp3   # Wedding background song
└── api/
    └── rsvp.js             # Form submission handler
```

### RSVP Form Backend
- Submit to Google Sheets via Google Apps Script webhook
- Or use Tilda's built-in form handling
- Fields: `nom`, `nombre_personnes`, `presence` (oui/non)
- Response: Show success message in-page

### Google Maps Integration
- Embed via `<iframe>` with Google Maps Embed API
- Center on venue coordinates (Himmi Palace, Temara, Morocco)
- Include "Open in Maps" link for native app navigation

### Countdown Timer Logic
```
Target date: May 30, 2026, 16:00 (local time)
Update every 1 second
Display: Days : Hours : Minutes : Seconds
When reached: Show celebration message
```

### Music Player
- HTML5 `<audio>` element with custom UI
- Auto-play after first user interaction (envelope tap) to comply with browser autoplay policies
- Persistent fixed-position button

### Performance
- Optimize all illustration images (WebP format, compressed)
- Lazy-load venue illustration and map
- Preload envelope assets and hero background
- Total page weight target: under 3MB
- Font subsetting for Arabic (only needed glyphs)

### SEO & Sharing
- **Title:** "Siham & Nicholas — 30 Mai 2026" (or couple's names)
- **OG Image:** Hero section screenshot showing couple names + date
- **OG Description:** "Vous etes cordialement invites au mariage de Siham & Nicholas"
- **Favicon:** Small wedding-related icon or couple's initials

---

## 6. Full Rebuild Prompt

Use this prompt to recreate the site from scratch with an AI tool or manually:

---

> **Build an interactive digital wedding invitation website as a single-page, mobile-first design with the following sections in order:**
>
> **1. ENVELOPE COVER (Landing Screen):**
> Full-screen soft blush pink paper-textured background. A realistic paper envelope centered on screen with fold lines visible. A large circular gold wax seal in the center with Arabic "Bismillah" calligraphy embossed on it. Below the seal: "Appuyez pour ouvrir" (Tap to open) in elegant script. Small ornamental flourish below the text. On tap, the envelope opens with an animation — the flap lifts, the seal floats away, and the content reveals beneath. Background music starts playing.
>
> **2. HERO / TITLE CARD:**
> Revealed after envelope opens. Background is a rich illustrated Moroccan palace scene: gold/champagne draped curtains with tassels framing the sides, a crystal chandelier hanging from center top, palm trees and a Moroccan palace/riad at the bottom. Gold Islamic geometric lattice ornaments in top corners. Center: couple names "Siham & Nicholas" in large elegant calligraphic script (dark brown). Below: "30 Mai 2026" and "a partir de 16h" in serif font.
>
> **3. MOROCCAN ARCH TRANSITION:**
> A thin-lined Islamic ogee/pointed arch shape serving as a visual transition. Drawn in warm brown on the pink background.
>
> **4. FORMAL ARABIC INVITATION:**
> Framed in a decorative rectangle with a Moroccan arch top. "Bismillah ar-Rahman ar-Rahim" calligraphy at top. Formal Arabic wedding invitation text (RTL). Date in Arabic. Venue: "Himmi Palace" in Latin script at bottom. Ornamental flourishes throughout.
>
> **5. COUNTDOWN TIMER:**
> Heading: "La Celebration Commence" in script. Live countdown to May 30, 2026 at 16:00. Four large numbers: Days : Hours : Minutes : Seconds. Labels below each unit. Dark brown on pink background.
>
> **6. VENUE / LOCATION:**
> Heading: "Lieu" in script. Map pin icon. "Himmi Palace" name + "Temara, Maroc" address. Large watercolor-style illustration of the palace with palm trees and garden pathway.
>
> **7. RSVP FORM:**
> Heading: "Confirmez Votre Presence" in script. Form with: Name (text input), Number of guests (number input), "Serez-vous present?" with two radio buttons (Yes/No in French). Dark olive/brown "SOUMETTRE" submit button. Data saves to Google Sheets.
>
> **8. GOOGLE MAPS:**
> Heading: "Itineraire Google Maps" in script. Embedded Google Map centered on Himmi Palace, Temara, Morocco with red pin and "Ouvrir dans Maps" link.
>
> **9. CLOSING:**
> Faded chandelier watermark illustration. "Au plaisir de vous accueillir" in script. Final ornamental flourish.
>
> **PERSISTENT ELEMENT:** Floating dark circular music play/pause button, fixed bottom-right.
>
> **DESIGN SYSTEM:** Soft blush pink backgrounds (#F8E0DA), gold accents (#C9A96E), dark warm brown text (#3D2B1F), dark olive buttons (#4A4A3A). Paper/parchment textures throughout. Elegant calligraphic script for headings. Arabic Naskh/Thuluth for Islamic text. Clean serif for body text. Ornamental flourish dividers between every section. Mobile-first (375-430px primary), centered content, max-width 500px on desktop.
>
> **ANIMATIONS:** Envelope opening sequence (seal lift, flap unfold, content slide-up), scroll-triggered fade-in-up for each section, real-time countdown, parallax on illustrations.

---

## Appendix: Content Customization Guide

To adapt this template for a different couple/wedding:

| Field | Current Value | Replace With |
|-------|---------------|--------------|
| Couple names | Siham & Nicholas | Your names |
| Date | 30 Mai 2026 | Your date |
| Time | a partir de 16h | Your time |
| Venue | Himmi Palace | Your venue |
| Location | Temara, Maroc | Your city/country |
| Arabic invitation text | Custom formal text | Your family's formal invitation |
| Background music | (selected song) | Your chosen song |
| Venue illustration | Himmi Palace watercolor | Custom illustration of your venue |
| Google Maps coordinates | Himmi Palace, Temara | Your venue coordinates |
| RSVP fields | Name, count, attendance | Add dietary preferences, message, etc. |
| Language | French + Arabic | Any language combination |
| Theme | Moroccan/Islamic luxury | Any cultural/aesthetic theme |
| Color palette | Blush pink + gold | Match your wedding colors |

---

*Document generated from frame-by-frame analysis of webgency.tilda.ws screen recording*
*Covers all 10 sections + floating music player + all design details*
