# Personal Developer Portfolio — Adrika Sarkar

## Design Choices
- **Dark Glassmorphic Aesthetic:** Built with a deep dark background (`#0b0b14`), subtle translucent cards (`backdrop-filter: blur`), and glowing pink-to-purple accents for high visual contrast and modern appeal.
- **Interactive Motion:** Includes floating CSS ambient orbs, a dynamic JavaScript typing effect in the hero section, an auto-playing project slideshow carousel with manual controls, and IntersectionObserver scroll-reveal animations.

## Layout & Frontend Structure
- `index.html`: Semantic HTML5 structure divided into Hero, About, Skills, Projects Slideshow, and Contact sections.
- `style.css`: Modular styling using CSS custom properties (`:root`), CSS Grid, Flexbox, and keyframe animations.
- `script.js`: Handles mobile menu toggling, hero typing loop, carousel state management, scroll animations, and real-time client-side form validation.

## Responsiveness Approach
- Uses fluid typography (`clamp()`), `auto-fit` CSS grids, and a `@media (max-width: 768px)` breakpoint that collapses the navigation bar into a mobile hamburger menu and stacks highlight cards cleanly on tablets and phones.