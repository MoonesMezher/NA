---
name: Ethereal Logic
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#d4c1cc'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#9d8c96'
  outline-variant: '#50434b'
  surface-tint: '#fface8'
  primary: '#fface8'
  on-primary: '#57124d'
  primary-container: '#702963'
  on-primary-container: '#ee96d7'
  inverse-primary: '#8e437e'
  secondary: '#ffabf3'
  on-secondary: '#5b005b'
  secondary-container: '#fe00fe'
  on-secondary-container: '#500050'
  tertiary: '#ffb2bc'
  on-tertiary: '#551e29'
  tertiary-container: '#6e323d'
  on-tertiary-container: '#ed9ca8'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffd7f0'
  primary-fixed-dim: '#fface8'
  on-primary-fixed: '#3a0033'
  on-primary-fixed-variant: '#722b65'
  secondary-fixed: '#ffd7f5'
  secondary-fixed-dim: '#ffabf3'
  on-secondary-fixed: '#380038'
  on-secondary-fixed-variant: '#810081'
  tertiary-fixed: '#ffd9dd'
  tertiary-fixed-dim: '#ffb2bc'
  on-tertiary-fixed: '#3a0915'
  on-tertiary-fixed-variant: '#70343e'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Lexend
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Lexend
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Lexend
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  bento-gap: 24px
  container-padding: 40px
  section-margin: 120px
  glass-padding: 32px
---

## Brand & Style
The design system balances the rigorous structure of technical leadership with the evocative beauty of digital artistry. It caters to a high-end audience looking for a technical polymath who understands both the "how" (Full-Stack/Scrum) and the "why" (Product/Vision).

The aesthetic is a hybrid of **Glassmorphism** and **Bento-style layout**, utilizing frosted surfaces to create depth and sophistication. The visual narrative is driven by "Digital Roses"—geometric, wireframe-inspired floral motifs—symbolizing the growth and organic complexity of software products managed with precision. The atmosphere is high-end, smooth, and intellectual.

## Colors
The palette is rooted in a **Deep Charcoal** foundation to ensure a premium, dark-mode experience. **Royal Purple** serves as the primary brand color, representing authority and luxury. **Magenta** acts as a high-energy accent for calls to action and interactive states, while **Rose Gold** provides a sophisticated, metallic warmth for secondary elements and highlights.

Depth is achieved through the use of **Mesh Gradients**. These are not linear; they are "blurred orbs" of Royal Purple and Rose Gold that sit behind the glass layers, creating a sense of ethereal light moving behind a screen.

## Typography
The system employs a high-contrast typographic pairing. **Playfair Display** is used for all major headings and display text, evoking the "Princess Mood" through its elegant serifs and classic weight. 

**Lexend** is the choice for body copy and UI labels. Its hyper-legible, geometric construction provides the "Tech Professional" counterpoint, ensuring that complex project data and technical specifications remain highly readable. Use `label-caps` for section headers above Bento boxes and metadata tags.

## Layout & Spacing
The design system uses a **Bento Box grid** as its primary structural framework. This allows for disparate technical and creative information to be organized into clean, rectangular modules. 

- **Grid:** 12-column grid on desktop with 24px gutters.
- **Bento Modules:** Content should span 3, 4, 6, or 12 columns.
- **Overlapping:** Occasionally break the grid with "overlapping cards" where a Rose Gold detailed element (like a 3D rose icon) sits 50% outside the container to create 3D depth.
- **Adaptation:** On mobile, Bento boxes stack vertically into a single-column stream, maintaining the 24px gap.

## Elevation & Depth
Depth is the cornerstone of this design system, achieved through a "Stacked Glass" philosophy.
1.  **Base Layer:** Solid Deep Charcoal background with blurred mesh gradients.
2.  **Mid Layer (Bento Boxes):** Frosted glass panels (Backdrop blur: 20px, Opacity: 10%) with a subtle 1px border in a semi-transparent Rose Gold to define the edges.
3.  **Top Layer (Interactive/Pop-over):** Higher opacity glass (20%) with a more pronounced drop shadow (Soft, 40px blur, 0% spread) to indicate active focus.

3D-styled icons should use realistic lighting and "squishy" textures, appearing to sit *inside* or *on top* of the glass layers.

## Shapes
The shape language is primarily "Rounded" (0.5rem base) to maintain a professional, tech-forward feel without becoming overly bubbly. 
- **Bento Boxes:** Use `rounded-xl` (1.5rem) to soften the large containers.
- **Buttons/Chips:** Use `rounded-lg` (1rem).
- **Icon Containers:** May use geometric patterns (hexagons or circles) to contrast the rectangular grid.

## Components
- **Glass Cards:** The primary container. Features a 1px inner border (stroke) on the top and left sides to simulate a light source hitting the glass edge.
- **Bento Buttons:** Primary buttons use a Magenta-to-Purple gradient. Secondary buttons are "Ghost Glass"—transparent with a Rose Gold border.
- **Status Chips:** Small, pill-shaped tags used for Scrum status (e.g., "In Progress") or tech stack (e.g., "React"). High-contrast sans-serif text.
- **3D Icons:** Floating 3D assets (e.g., a shimmering Rose Gold gear, a glass-textured rose) used to anchor the start of each section.
- **Project Cards:** Feature an image background with a glass overlay on the bottom third containing the project title in Playfair Display.
- **Inputs:** Dark, recessed fields with a subtle Magenta glow upon focus.