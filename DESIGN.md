---
name: Savor & Spice
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e4e2e1'
  on-surface: '#1b1c1c'
  on-surface-variant: '#5b403d'
  inverse-surface: '#303030'
  inverse-on-surface: '#f3f0f0'
  outline: '#8f6f6c'
  outline-variant: '#e4beba'
  surface-tint: '#ba1a20'
  primary: '#af101a'
  on-primary: '#ffffff'
  primary-container: '#d32f2f'
  on-primary-container: '#fff2f0'
  inverse-primary: '#ffb3ac'
  secondary: '#964900'
  on-secondary: '#ffffff'
  secondary-container: '#fc820c'
  on-secondary-container: '#5e2c00'
  tertiary: '#705300'
  on-tertiary: '#ffffff'
  tertiary-container: '#8e6a00'
  on-tertiary-container: '#fff3e1'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad6'
  primary-fixed-dim: '#ffb3ac'
  on-primary-fixed: '#410003'
  on-primary-fixed-variant: '#930010'
  secondary-fixed: '#ffdcc6'
  secondary-fixed-dim: '#ffb786'
  on-secondary-fixed: '#311300'
  on-secondary-fixed-variant: '#723600'
  tertiary-fixed: '#ffdf9e'
  tertiary-fixed-dim: '#fabd00'
  on-tertiary-fixed: '#261a00'
  on-tertiary-fixed-variant: '#5b4300'
  background: '#fcf9f8'
  on-background: '#1b1c1c'
  surface-variant: '#e4e2e1'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '800'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-sm:
    fontFamily: Montserrat
    fontSize: 20px
    fontWeight: '700'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  price-tag:
    fontFamily: Montserrat
    fontSize: 22px
    fontWeight: '700'
    lineHeight: 22px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 48px
---

## Brand & Style

The design system is built to evoke the warmth of a traditional hearth blended with the efficiency of a modern urban eatery. It targets a diverse audience—from busy professionals grabbing a quick lunch to families ordering a weekend feast. The emotional response is centered on hunger-stimulation, reliability, and warmth.

The aesthetic leans into **Modern Corporate with Tactile accents**, utilizing high-quality food photography as the primary atmospheric driver. We use a "Clean-to-Edge" approach where whitespace is generous but structured, allowing the vibrant colors of fresh ingredients to stand out. Surfaces are soft and inviting, avoiding the coldness of pure minimalism while maintaining a professional, easy-to-navigate interface.

## Colors

This design system utilizes a high-energy palette designed to stimulate appetite and drive action. 

- **Primary (Deep Red):** Used for critical actions, branding, and price highlights. It conveys passion and the heat of the grill.
- **Secondary (Vibrant Orange):** Used for interactive elements like secondary buttons, hover states, and navigational accents.
- **Accent (Gold):** Specifically reserved for ratings, badges, and "Special Offer" highlights.
- **Neutral (Charcoal):** Provides a solid, grounded anchor for typography to ensure maximum legibility against the warm beige background.
- **Surface (Warm Beige):** A softer alternative to pure white, creating a more "baked" and inviting atmosphere that feels like parchment or a clean countertop.

## Typography

The typography strategy balances the bold, impactful nature of **Montserrat** for appetite-whetting headlines with the clinical precision of **Inter** for menu descriptions and nutritional info.

- **Headlines:** Use Montserrat Bold or ExtraBold. Letter spacing is slightly tightened on Display sizes to create a "compact" and modern feel.
- **Body:** Inter is used for all long-form text. We use a slightly higher line height (1.5x) to ensure descriptions of ingredients are easy to scan.
- **Labels:** Small caps or uppercase styling is used for category labels (e.g., "VEGETARIAN", "SPICY") to distinguish them from descriptive text.

## Layout & Spacing

This design system employs a **Fluid Grid** model with a 12-column structure for desktop and a 4-column structure for mobile. 

- **Grid:** On desktop, we use a 24px gutter to give food photography room to "breathe." On mobile, margins are reduced to 16px to maximize screen real estate for item cards.
- **Spacing Rhythm:** We use an 8px base unit. Component internal padding should always be a multiple of 8 (e.g., 16px for card padding, 24px for section headers).
- **Vertical Rhythm:** Elements are stacked using "Stack" variables to ensure consistent white space between menu categories and item details.

## Elevation & Depth

To create a tactile feel that mimics physical menus and tables, the design system uses **Ambient Shadows** and **Tonal Layers**.

- **Level 1 (Cards):** Low-offset, high-diffusion shadow. `0px 4px 20px rgba(45, 45, 45, 0.08)`. This makes the food cards appear slightly lifted from the beige background.
- **Level 2 (Active States/Modals):** More pronounced shadow to indicate focus. `0px 12px 32px rgba(45, 45, 45, 0.15)`.
- **Interaction:** On hover, cards should subtly lift (translate -4px Y-axis) and the shadow should deepen slightly to provide physical feedback to the user.

## Shapes

The shape language is consistently **Rounded (Level 2)** to convey friendliness and mimic the natural shapes found in food (pizzas, pita, plates).

- **Standard Elements:** 0.5rem (8px) for input fields and small buttons.
- **Large Elements:** 1rem (16px) for Menu Cards and Image Containers.
- **Specialty Elements:** Full-pill shapes (3rem+) are reserved for "Add to Cart" buttons and Discount Badges to make them feel distinct and touch-friendly.

## Components

### Buttons
- **Primary:** Deep Red background with White text. Bold, 16px rounded corners or full pill. High contrast is essential for "Order Now."
- **Secondary:** Transparent background with Vibrant Orange border and text. Used for "Customize" or "View Details."

### Cards
- **Food Cards:** 16px corner radius. Image takes the top 60% of the card. Content area uses the Warm Beige surface with a subtle border.
- **Hover State:** Image scales slightly (1.05x) within its container to create a "zoom" effect on the food.

### Tab Navigation
- Fixed to the top during scroll. Uses Vibrant Orange for the active underline indicator. Text is Montserrat Bold to ensure category names are prominent.

### Badges & Ratings
- **Offer Badge:** Slanted or "sticker" style placement in the top-right of cards using Vibrant Orange.
- **Rating:** Tertiary Gold for stars, placed adjacent to the item title.

### Input Fields
- Underlined or softly outlined with Charcoal at 20% opacity. Focus state uses a 2px Deep Red bottom border.

### Visual Badges
- **Dietary Icons:** Small, circular icons (e.g., a green leaf for vegetarian) with 2px borders, placed at the bottom left of food images.