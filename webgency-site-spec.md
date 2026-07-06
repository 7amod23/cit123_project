# Webgency Invitations — Full Site Specification

> **Purpose:** Complete specification to rebuild the Webgency digital wedding invitation service website from scratch.
> **Original URL:** https://webgency.tilda.ws / https://webgencyinvitations.com
> **Platform:** Originally built on Tilda Publishing
> **Company:** Webgency Invitations OÜ (Estonia, reg. code 17475003)

---

## Table of Contents

1. [Brand Identity](#1-brand-identity)
2. [Site Architecture & Pages](#2-site-architecture--pages)
3. [Homepage — Section-by-Section](#3-homepage--section-by-section)
4. [Pricing Page](#4-pricing-page)
5. [Order Page](#5-order-page)
6. [Template Showcase Pages](#6-template-showcase-pages)
7. [Legal Pages](#7-legal-pages)
8. [Design System](#8-design-system)
9. [Interactive Features Catalog](#9-interactive-features-catalog)
10. [Content & Copywriting](#10-content--copywriting)
11. [Technical Requirements](#11-technical-requirements)
12. [SEO & Social](#12-seo--social)

---

## 1. Brand Identity

### Brand Name
- **Primary:** Webgency Invitations
- **Short:** Webgency

### Brand Voice
- Elegant, warm, personal
- Modern yet romantic
- Luxury positioning at accessible price point
- Signature branding element: white heart emoji (🤍) used across all channels

### Tagline / Value Proposition
- "Premium Digital Invitations"
- "Invite guests to your wedding with a personalized website made for you and your loved one"
- "Digital invitations that are as one-of-a-kind as your celebration"

### Social Accounts
- **Instagram:** @webgency_invitations
- **TikTok:** @webgency_invitations

---

## 2. Site Architecture & Pages

```
/ (Homepage - main landing page)
├── /price (Pricing page)
├── /order (Order / Get Your Digital Invitation)
├── /termsconditions (Terms & Conditions)
├── /privacy (Privacy Policy)
├── /priceold (Legacy pricing page — can be excluded)
│
├── Template Demo Pages (subpages):
│   ├── / (Template 1 — default demo)
│   ├── /karishmanaveed (Client example: Karishma & Naveed)
│   ├── /williamgrantivvanessagrant (Client example: Lisa & Billy)
│   └── ... (additional client invitation pages)
```

---

## 3. Homepage — Section-by-Section

### 3.1 Navigation Bar
- **Style:** Sticky/fixed top navigation, transparent background that becomes solid on scroll
- **Logo:** "Webgency" or "Webgency Invitations" (left-aligned)
- **Nav Items:**
  - Templates / Examples
  - Features
  - How It Works
  - Pricing
  - FAQ
  - Order / Get Started (CTA button, highlighted)
- **Behavior:** Smooth scroll to sections on click

---

### 3.2 Hero Section
- **Layout:** Full-viewport height, centered content
- **Background:** Elegant image or video of a wedding invitation on a phone/device mockup, or a romantic lifestyle photo with overlay
- **Headline:** "Premium Digital Invitations"
- **Subheadline:** "Beautiful, personalized website invitations for weddings, birthdays, and celebrations. Send to 10 or 10,000 guests — one link, one price."
- **CTA Button:** "Get Your Invitation" → links to /order
- **Secondary CTA:** "See Examples" → scrolls to templates section
- **Optional:** Subtle scroll-down indicator animation

---

### 3.3 What Are Digital Invitations? (Intro/About Section)
- **Layout:** Text-left, image/mockup-right (or centered text block)
- **Headline:** "What Are Digital Wedding Invitations?"
- **Body Text:**
  - A modern alternative or complement to traditional paper invitations
  - More than just wedding details — they let you collect guest responses, show interactive maps, play meaningful songs, share your love story, display a countdown, and much more
  - Every invitation is personally made for each couple
  - Available in any language, anywhere in the world
- **Visual:** Phone mockup showing an invitation example, or animated scroll preview

---

### 3.4 Features / What's Included Section
- **Layout:** Grid of feature cards (2-3 columns) with icons
- **Headline:** "Everything You Need in One Link"
- **Feature Cards:**

| Icon | Feature | Description |
|------|---------|-------------|
| 📅 | Date & Location | Event details with date, time, and venue information |
| ⏰ | Countdown Timer | Live countdown to the wedding day |
| 📝 | Smart RSVP | Collect guest responses, food/drink preferences, attendance — all organized automatically in a Google Sheet |
| 🗺️ | Interactive Map | Ensure guests find the right venue with embedded maps |
| 🎵 | Music Player | Play a meaningful song to set the wedding atmosphere |
| 📸 | Photo Gallery | Showcase engagement photos or couple's story |
| 💑 | Love Story | Share your journey as a couple |
| 👗 | Dress Code | Visual dress code guide for guests |
| 🏨 | Hotel & Transport | Accommodation and travel information for guests |
| 🎬 | Video | Embed proposal videos or couple highlights |
| 📊 | Event Timeline | Full schedule (ceremony, cocktails, dinner, party, etc.) |
| ✨ | Custom Animations | Moving animations tailored to your theme |

---

### 3.5 Template Showcase / Gallery Section
- **Layout:** Horizontal scrolling carousel or grid of template previews
- **Headline:** "Choose Your Style"
- **Subheadline:** "5 beautiful templates customized with your colors, photos, and text"
- **Templates displayed as phone mockup previews:**
  - Template 1 — (Classic/Elegant style)
  - Template 2 — (Modern/Minimalist style)
  - Template 3 — (Romantic/Floral style)
  - Template 4 — (Bold/Contemporary style)
  - Template 5 — (Soft/Pastel style)
- **Each template card:**
  - Phone mockup screenshot
  - Template name
  - "Preview" button → opens live demo link
- **Note at bottom:** "Or get a completely custom design created from scratch"

---

### 3.6 How It Works Section
- **Layout:** 3-step horizontal process with numbered circles and connecting lines
- **Headline:** "From Idea to Invitation in 3 Easy Steps"

| Step | Title | Description |
|------|-------|-------------|
| 1 | Choose & Pay | Select your preferred design and features. Place your order in just a few clicks with secure payment. |
| 2 | Share Event Details | We send you a short questionnaire — add your event details, photos, and design preferences. Takes under 10 minutes. |
| 3 | Get Your Invitation | Receive the first version to review. We refine everything until it's perfect. Share via message, email, WhatsApp, or QR code. |

---

### 3.7 Why Digital vs Paper? (Comparison Section)
- **Layout:** Side-by-side comparison or info cards
- **Headline:** "Why Go Digital?"
- **Key Points:**
  - Paper invitations for 50 guests: €150–€400 | Digital: starts at €65 for unlimited guests
  - No per-guest pricing, no extra fees, one-time payment
  - Share instantly via social media, email, WhatsApp, text, or QR code
  - No app, no download, no account needed — just a web link
  - Track RSVPs in real time
  - Eco-friendly — no paper waste
  - Last-minute changes? No problem — update anytime

---

### 3.8 Testimonials Section
- **Layout:** Auto-sliding carousel or card grid
- **Headline:** "What Our Couples Say"
- **Testimonial cards include:**
  - Quote text
  - Couple name
  - Event type / date
  - Star rating (optional)
- **Example testimonial themes:**
  - "Modern alternative to paper invitations, very beautiful, with important information and musical accompaniment"
  - Praise for personalization and support quality
  - Ease of sharing and guest experience

---

### 3.9 Pricing Preview Section
- **Layout:** 2 pricing cards side by side
- **Headline:** "Simple, Transparent Pricing"

| Plan | Price | Description |
|------|-------|-------------|
| Template Design | €65 | Choose from 5 beautiful pre-made styles. Customized with your colors, photos, and text. Includes all essentials. |
| Unique Custom Design | €135 | A brand-new design created from scratch, exclusively for you. Completely unique and tailored to your vision. |

- **Shared benefits listed below both cards:**
  - Unlimited guests — one link for everyone
  - Unlimited revisions included
  - One-time payment, no hidden fees
  - Standard delivery: 4–7 days
  - Express option: under 24–48 hours
- **CTA Button:** "See Full Pricing" → /price or "Order Now" → /order

---

### 3.10 FAQ Section
- **Layout:** Accordion/collapsible items
- **Headline:** "Frequently Asked Questions"
- **FAQ Items:**

1. **How much does a digital invitation cost?**
   Template Design starts at €65, Custom Design at €135. One price for unlimited guests.

2. **How long does it take?**
   Standard delivery is 4–7 days. Express option available for under 24–48 hours.

3. **Can I make changes after I receive it?**
   Yes — unlimited revisions are included. Adjustments are made within 1–2 days.

4. **How do guests access the invitation?**
   It's a simple web link — no app, download, or account needed. Share via WhatsApp, email, text, social media, or QR code.

5. **How does RSVP work?**
   All responses are automatically collected and organized in a Google Sheet. You get access as soon as the invitation is ready.

6. **Can I add custom features?**
   Yes — custom animations, proposal videos, favorite songs, couple illustrations, pet photos, and more.

7. **What languages are supported?**
   Invitations can be created in any language, for events anywhere in the world.

8. **Is it just for weddings?**
   No — we create invitations for weddings, birthdays, corporate celebrations, and any event.

9. **Do I need a designer?**
   No — we handle everything. Just fill out a short questionnaire and we take care of the rest. Your personal designer is available from start to finish.

---

### 3.11 CTA / Final Call to Action Section
- **Layout:** Full-width section with background image or gradient
- **Headline:** "Ready to Impress Your Guests?"
- **Subheadline:** "Get your personalized digital invitation today"
- **CTA Button:** "Get Started" → /order
- **Secondary:** "Contact Us" → WhatsApp or Instagram DM link

---

### 3.12 Footer
- **Layout:** Multi-column footer
- **Columns:**
  - **Brand:** Webgency Invitations logo, short tagline
  - **Pages:** Home, Templates, Pricing, Order, FAQ
  - **Legal:** Terms & Conditions, Privacy Policy
  - **Contact / Social:** Instagram, TikTok icons with links
- **Bottom bar:** "© 2024 Webgency Invitations OÜ. All rights reserved."

---

## 4. Pricing Page (/price)

### Full Pricing Breakdown

**Template Design — €65**
- Choose from 5 pre-made template styles
- Personalized with your colors, photos, and text
- All essentials included (date, location, timeline, RSVP, event details)
- Add optional features (interactive map, countdown, music, video, dress code, hotel info, etc.)
- Unlimited guests
- Unlimited revisions
- Standard delivery: 4–7 days

**Unique Custom Design — €135**
- Completely new design created from scratch
- Exclusively designed for you
- Tailored to your vision, style, and wedding theme
- All features available
- Unlimited guests
- Unlimited revisions
- Standard delivery: 4–7 days

**Express Delivery Add-on**
- Under 24–48 hours (price TBD or included in consultation)

**Key Selling Points (displayed prominently):**
- Send to 10 or 10,000 guests — same price
- One link, no per-guest pricing
- No extra fees, one-time payment
- No app, no download, no account needed

---

## 5. Order Page (/order)

### Page Title: "Get Your Digital Invitation"

### Order Flow:
1. **Select Design Type:**
   - Template Design (€65) — with template preview thumbnails
   - Unique Custom Design (€135)

2. **Select Additional Features** (checkboxes or toggles):
   - Interactive map
   - Countdown timer
   - Music player
   - Photo gallery
   - Love story section
   - Dress code visuals
   - Hotel & transportation info
   - Video embed
   - Custom animations
   - Custom illustrations

3. **Event Type Selection:**
   - Wedding
   - Birthday
   - Corporate celebration
   - Other

4. **Contact Information:**
   - Name
   - Email
   - WhatsApp / Phone (preferred contact method)

5. **Payment:**
   - Secure payment integration
   - After payment → short questionnaire sent to collect event details

---

## 6. Template Showcase Pages

Each template lives at its own URL (e.g., webgency.tilda.ws/) and serves as both a demo and a delivered product for clients.

### Template Structure (Wedding Invitation):

**Sections in order:**
1. **Cover/Hero** — Couple names, wedding date, romantic background image or illustration
2. **Countdown Timer** — Live countdown to the event
3. **Event Details** — Date, time, venue name and address
4. **Event Timeline:**
   - 12:00 — Wedding ceremony
   - 13:30 — Transfer
   - 14:00 — Cocktail hour
   - 15:00 — First dance
   - 15:30 — Dinner
   - 17:00 — Party
   - 21:00 — Closing
5. **Venue / Interactive Map** — Embedded map with venue location
6. **Love Story** — Timeline or gallery of the couple's journey
7. **Photo Gallery** — Engagement photos or couple photos
8. **Dress Code** — Visual guide showing appropriate attire
9. **Hotel & Transportation** — Accommodation recommendations, transport info
10. **Music Player** — Background song that plays on the page
11. **RSVP Form** — Guest name, attendance confirmation, food/drink preferences, plus-one, message to couple
12. **Footer** — "Made with love by Webgency Invitations"

---

## 7. Legal Pages

### Terms & Conditions (/termsconditions)
- Company: Webgency Invitations OÜ
- Registration: Republic of Estonia, code 17475003
- Address: A. Puškini tn 25-25, Narva, Ida-Viru maakond, 20303, Estonia
- Age requirement: 18+ or legal majority
- Intellectual property: All designs remain IP of Webgency Invitations OÜ; payment does not transfer IP rights unless separate written agreement
- Unlimited revisions included
- Refund/cancellation policies

### Privacy Policy (/privacy)
- Data collection and usage
- GDPR compliance (EU-based company)
- Cookie policy

---

## 8. Design System

### Typography
- **Headings:** Elegant serif or modern sans-serif (e.g., Playfair Display, Cormorant Garamond, or similar wedding-appropriate font)
- **Body text:** Clean sans-serif (e.g., Inter, DM Sans, Montserrat)
- **Accent/Script:** Optional script font for romantic elements (e.g., Great Vibes, Dancing Script)

### Color Palette

| Role | Color | Usage |
|------|-------|-------|
| Primary | Soft white / Ivory (#FFFFF0 or #FAFAFA) | Backgrounds, clean sections |
| Secondary | Warm blush / Rose gold (#D4A574 or #C9A87C) | Accents, buttons, highlights |
| Text Primary | Dark charcoal (#2D2D2D or #1A1A1A) | Headlines, body text |
| Text Secondary | Warm gray (#6B6B6B) | Subtitles, descriptions |
| Accent | Soft gold or champagne (#C9A96E) | CTA buttons, pricing highlights |
| Background Alt | Light cream (#F5F0EB) or soft gray (#F8F8F8) | Alternating sections |

### Spacing & Layout
- **Max content width:** 1200px
- **Section padding:** 80–120px vertical
- **Grid:** 12-column responsive grid
- **Card border-radius:** 12–16px
- **Shadows:** Subtle, warm-toned box shadows

### Animations
- **Scroll-triggered:** Fade-in-up on section entry
- **Hover:** Subtle scale (1.02–1.05) on cards and buttons
- **Carousel:** Auto-sliding testimonials with manual navigation
- **Page transitions:** Smooth, elegant

### Responsive Breakpoints
- Desktop: 1200px+
- Tablet: 768px–1199px
- Mobile: < 768px
- All sections must be fully mobile-optimized (most guests view invitations on phones)

---

## 9. Interactive Features Catalog

These are the features offered to clients for their invitation pages:

| Feature | Description | Implementation |
|---------|-------------|----------------|
| Countdown Timer | Live countdown to event date/time | JavaScript timer, updating days/hours/minutes/seconds |
| Smart RSVP | Form collecting attendance, food preferences, plus-ones, messages | Form → Google Sheets API integration |
| Interactive Map | Venue location with directions | Google Maps or Mapbox embed |
| Music Player | Background audio with play/pause control | HTML5 audio player, custom styled |
| Photo Gallery | Swipeable/scrollable couple photos | Lightbox gallery or carousel |
| Love Story Timeline | Chronological milestones of the couple | Vertical timeline component |
| Video Embed | Proposal or couple highlight video | YouTube/Vimeo embed or self-hosted |
| Dress Code | Visual cards showing appropriate attire | Image cards with labels |
| Event Timeline | Schedule of wedding day events | Vertical timeline with times and descriptions |
| Hotel & Transport | Accommodation and travel details | Cards with links and map pins |
| Custom Animations | Floating elements, parallax, entrance animations | CSS animations + JS scroll triggers |
| Custom Illustrations | Hand-drawn couple portraits or decorative elements | SVG or high-res PNG illustrations |
| QR Code | Shareable QR code for the invitation URL | Generated QR code image |
| Multi-language | Invitation available in multiple languages | Language switcher component |

---

## 10. Content & Copywriting

### Key Messaging Themes
1. **Personalization:** "Every invitation is made personally for each couple"
2. **Simplicity:** "No app, no download, no account — just a link"
3. **Value:** "Send to 10 or 10,000 guests. Same price."
4. **Support:** "From the first message to the morning of your wedding, your personal designer is available"
5. **Speed:** "Standard delivery: 4–7 days. Express: under 24–48 hours"
6. **Flexibility:** "Unlimited revisions included"
7. **Universality:** "Any language, any event, anywhere in the world"

### Tone Guidelines
- Warm and inviting, never salesy
- Use "we" and "you" — personal and conversational
- Emphasize emotion and experience over technical features
- Short paragraphs, scannable content
- End sections with clear CTAs

---

## 11. Technical Requirements

### Platform Options
- **Recommended:** Tilda Publishing (original platform), Webflow, Framer, or custom HTML/CSS/JS
- **CMS needed for:** Blog (optional), template gallery
- **Forms:** Tilda forms, Typeform, or custom form → Google Sheets integration
- **Payment:** Stripe, PayPal, or Tilda's built-in payment
- **Analytics:** Google Analytics, Meta Pixel
- **Performance:** Fast loading (< 3s), optimized images, lazy loading

### Hosting
- Tilda hosting (if using Tilda) or custom domain hosting
- SSL certificate required
- CDN for global performance (guests access from worldwide)

### Domain
- Primary: webgencyinvitations.com
- Template demos: webgency.tilda.ws (or subdomain of main domain)

---

## 12. SEO & Social

### Meta Tags
- **Title:** "Webgency Invitations — Premium Digital Wedding Invitations"
- **Description:** "Beautiful, personalized digital wedding invitations. Interactive maps, RSVP, countdown, music & more. Starting at €65 for unlimited guests."
- **Keywords:** digital wedding invitations, online wedding invitations, website invitations, digital invites, wedding RSVP, interactive wedding invitation

### Open Graph / Social Sharing
- OG image: Elegant mockup of invitation on phone
- OG title: "Premium Digital Invitations | Webgency"
- OG description: "Personalized website invitations for weddings & celebrations. One link, unlimited guests."

### Content Strategy (Social)
- TikTok/Instagram Reels: Template walkthroughs, before/after customizations
- Hashtags: #weddinginvitations #digitalinvitation #luxuryinvitations #websiteinvitations #modernwedding #digitalinvite
- Posting style: Screen recordings scrolling through invitation pages

---

## Appendix: Quick-Start Prompt for AI Site Builder

If you want to generate this site using an AI tool or website builder, use this prompt:

> **Build a premium digital wedding invitation service website. The brand is "Webgency Invitations" — elegant, modern, warm. The site needs: (1) Hero section with headline "Premium Digital Invitations" and CTA to order, (2) Explainer section about what digital invitations are, (3) Feature grid showing countdown timer, RSVP, interactive map, music player, photo gallery, love story, dress code, video embed, (4) Template showcase with 5 phone mockup previews, (5) 3-step "How It Works" process (Choose & Pay → Share Details → Get Invitation), (6) Comparison section: digital vs paper invitations, (7) Testimonials carousel, (8) Pricing section with two tiers: Template Design €65 and Custom Design €135, (9) FAQ accordion with 8-9 questions, (10) Final CTA section, (11) Footer with links and social. Color palette: ivory/white backgrounds, warm gold/champagne accents, dark charcoal text. Typography: elegant serif headings + clean sans-serif body. Mobile-first responsive design. Smooth scroll animations.**

---

*Document generated from analysis of webgency.tilda.ws and webgencyinvitations.com*
*Last updated: July 2026*
