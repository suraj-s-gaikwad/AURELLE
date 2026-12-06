# AURELLE — The Art of Hair · "The Floating Atelier" homepage

This is a luxury, fully animated 3D homepage for a store that sells only hair accessories.
It uses plain HTML, CSS and JavaScript, so there is no build step.

## Run it
The page uses ES modules (Three.js through an import map), so serve it over HTTP. Start the server from the
**project root** (`aurelle-hair-website/`), because the page loads its main campaign image from the sibling folder:

```bash
# from d:\...\SSG\aurelle-hair-website
npx serve .            # or: python -m http.server 5500
# then open http://localhost:5500/new-home-page/
```
VS Code **Live Server** also works: open `new-home-page/index.html` → "Open with Live Server".

### Standalone deploy
Copy `../aurelle-hair-website/assets/img/hero-hair-accessories.png` to `new-home-page/assets/img/aurelle-campaign.png`,
then search and replace `../aurelle-hair-website/assets/img/hero-hair-accessories.png` → `assets/img/aurelle-campaign.png`
in `index.html` and `assets/js/main.js`.

## Files
| File | Purpose |
|---|---|
| `index.html` | All 14 sections, SEO meta, Open Graph and Twitter tags, Organization JSON-LD |
| `assets/css/style.css` | Design tokens, layout, responsive rules (1920 → 360 px), reduced-motion support |
| `assets/js/main.js` | Product data, cursor and pearl trail, magnetic and tilt effects, menu, bag, quick view, 3D ring carousel, studio, reviews, forms |
| `assets/js/animations.js` | Preloader, Lenis smooth scroll, GSAP ScrollTrigger animations, horizontal pinned collections |
| `assets/js/three-scene.js` | Three.js hero: claw clips, satin scrunchie, pearl pins, bow, crystal comb, flower and butterfly clips, ribbons, pearls, dust |
| `assets/img/CREDITS.md` | Image sources |

## Editing
- **Products, prices and descriptions:** the `PRODUCTS` array at the top of `assets/js/main.js`. `crop: [x, y, width]` picks the product's area in the campaign image.
- **Contact details:** the Contact section and the JSON-LD in `index.html` (currently demo details).
- **Statistics:** the `data-count` attributes in the Brand Story section.
- **Colours and fonts:** the CSS variables in `:root` at the top of `style.css`.

## Libraries (CDN)
- Three.js 0.160.0
- GSAP 3.12.5, ScrollTrigger and MotionPathPlugin
- Lenis 1.1.13
- Google Fonts: Cormorant Garamond, Manrope, DM Sans and Playfair Display Italic

## Fallbacks and performance
- **No WebGL:** the hero shows the campaign image with a slow Ken Burns animation.
- **`prefers-reduced-motion`:** smooth scroll, the custom cursor and heavy motion are turned off, and all content stays visible.
- **Rendering:** the hero renders only while it is on screen and the tab is visible. The pixel ratio is capped at 1.5, and mobile gets fewer particles.
- **Custom cursor:** used only on mouse and trackpad devices, never on touch screens.
