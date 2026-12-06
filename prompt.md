# MASTER PROMPT: AURELLE – Luxury Hair Accessories | Fully Animated 3D E-Commerce Homepage

---

## 1. Role and Goal

You are a world-class creative frontend developer, 3D web designer and creative technologist working at an Awwwards / FWA award-winning agency level.

Build a completely new, visually stunning, premium luxury e-commerce homepage for a hair accessories brand named **AURELLE – The Art of Hair**.

The website must focus exclusively on HAIR ACCESSORIES.

This is a new brand, so create an original brand identity, logo, visual language, colour palette, typography, layout and interactive experience from scratch.

The website must feel like a luxury fashion editorial combined with an immersive 3D digital shopping experience.

**IMPORTANT:**
- Do not create a generic e-commerce template.
- Do not use standard Bootstrap-style layouts.
- Do not create a simple static product grid.
- Do not use a pre-existing website design.
- Do not use jewellery, clothing, cosmetics, skincare or unrelated product categories.
- Every product, visual, animation and section must be related to hair accessories.
- Make the website visually rich, modern, immersive and highly interactive.

The homepage should immediately communicate luxury, elegance, femininity and premium product quality.

## 2. Output Files

Create a complete working website with the following structure:

- `index.html` – Main homepage
- `assets/css/style.css` – All styling and responsive layouts
- `assets/js/main.js` – Main JavaScript
- `assets/js/three-scene.js` – Three.js 3D scenes
- `assets/js/animations.js` – GSAP animations
- `assets/img/` – All website images
- `assets/img/CREDITS.md` – Image sources and credits
- `README.md` – Setup and usage instructions

Do not overwrite existing website files.

All code must be clean, properly structured, reusable and production-oriented.

## 3. Tech Stack

Use the following technologies:

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- Three.js 0.160.0 for 3D scenes
- GSAP 3.12.5
- GSAP ScrollTrigger
- GSAP MotionPathPlugin
- Lenis 1.1.13 for smooth scrolling
- CSS 3D transforms
- Canvas particles
- IntersectionObserver
- Inline SVG icons

Use CDN versions where appropriate.

No React, Vue, Angular or unnecessary frameworks.

No build step should be required.

## 4. Visual Direction: "AURELLE – The Floating Atelier"

**Overall Mood:**

A luxurious fashion studio where hair accessories float in a beautiful cinematic environment.

Imagine an elegant luxury fashion campaign with soft champagne lighting, flowing satin fabrics, floating pearls, crystal reflections and premium hair accessories displayed like art objects.

The website must have depth, movement, beautiful lighting and a sophisticated editorial layout.

### Colour Palette

Use CSS variables:

| Colour | Hex | Purpose |
|---|---|---|
| Espresso | #241711 | Primary dark background |
| Chocolate | #493024 | Secondary background |
| Champagne Gold | #D6B477 | Main accent |
| Ivory | #F8F2E9 | Light sections |
| Blush Pink | #E8B8B3 | Feminine accents |
| Rose Gold | #B98272 | Secondary accent |
| Warm Beige | #DCCDBB | Product backgrounds |
| Soft White | #FFFDF9 | Main text |

Use a mixture of dark luxury sections and light editorial sections.

Avoid making the entire website pink or overly decorative.

### Typography

Use Google Fonts:

- Display: Cormorant Garamond (elegant luxury headlines)
- Modern headings: Manrope
- Body: DM Sans
- Accent italic: Playfair Display Italic

Use oversized typography, elegant italic words, beautiful spacing and responsive `clamp()` sizes.

### Texture and Lighting

- Soft cinematic lighting.
- Animated gradient backgrounds.
- Floating light particles.
- Glass reflections.
- Subtle film grain.
- Golden glow effects.
- Satin fabric textures.
- Smooth shadows.
- Depth-of-field effects.

## 5. Global Interactive Layer

These effects should work throughout the website.

### 1. Animated Preloader

Create a premium animated preloader.

- Dark espresso background.
- AURELLE logo appears through floating golden particles.
- Pearls and small crystal particles rotate around the logo.
- Animated loading percentage.
- Logo slowly becomes visible.
- Screen opens with a smooth curtain-reveal animation.

Maximum duration: 2 seconds.

### 2. Custom Cursor

Desktop only:

- Small champagne-gold cursor dot.
- Large smooth circular cursor ring.
- Cursor leaves a subtle pearl particle trail.
- On hovering over products, the ring expands.
- Display contextual labels like "Explore", "View Product", "Discover".
- Smooth magnetic movement.

Disable on touch devices.

### 3. Magnetic Buttons

All primary buttons should have magnetic hover interactions.

Use GSAP for smooth attraction and spring-back effects.

### 4. Floating Hair Accessories – Three.js

Create a full-screen interactive 3D floating environment.

Model the following objects using Three.js geometry and custom shapes:

- Pearl hair pins
- Golden hair clips
- Butterfly hair clips
- Floral hair clips
- Hair claw clips
- Satin scrunchies
- Hair bows
- Crystal barrettes
- Hair combs
- Decorative hair sticks

Objects should:

- Float slowly in 3D space.
- Rotate naturally.
- Have realistic material reflections.
- React to mouse movement.
- Move away from the cursor.
- Return smoothly to their original positions.
- Respond to scroll velocity.
- Have subtle depth-of-field effects.

Use MeshStandardMaterial, metallic and roughness properties, realistic lighting and environment reflections.

IMPORTANT: Do not use basic cubes or random spheres as the main product models. Create recognisable hair accessory shapes.

### 5. Smooth Scrolling

Use Lenis synced with GSAP ScrollTrigger.

- Smooth scrolling.
- Scroll-based section transitions.
- Reveal animations.
- Parallax effects.
- Animated headings.
- Smooth horizontal product sections.

### 6. Scroll Progress

Create a thin champagne-gold progress line at the top of the viewport.

Add a subtle vertical progress indicator on desktop.

---

## 6. Homepage Sections – In Exact Order

### SECTION 1: Premium Header

Create a minimal luxury header.

Left:
- AURELLE logo.
- Small tagline: "THE ART OF HAIR".

Right:
- Home
- Collections
- Our Story
- Contact
- Shopping Bag icon
- Menu button

Design:
- Transparent header over hero.
- On scroll, change to blurred glass background.
- Hide while scrolling down.
- Reveal while scrolling up.
- Magnetic inquiry/shop button.

Menu interaction:

Create a full-screen animated menu overlay.

Menu links should appear with staggered GSAP animations.

When hovering on collection links, display floating product images following the cursor with 3D tilt.

### SECTION 2: Cinematic 3D Hero

This is the most important section.

Create a full-screen cinematic hero with a premium 3D atmosphere.

Main headline:

"Little Details.
Beautifully You."

Highlight "Beautifully" using elegant italic typography.

Eyebrow:

"DISCOVER THE ART OF HAIR ACCESSORIES"

Description:

"Elevate every hairstyle with thoughtfully designed hair accessories. From everyday essentials to statement pieces, discover beauty in every detail."

Buttons:

- Explore Collection
- Discover Our Story

Visual direction:

- A large floating 3D luxury hair claw clip.
- Pearl pins rotating slowly.
- Satin ribbons floating across the screen.
- Golden particles drifting in the background.
- Scrunchies and hair bows suspended in 3D space.
- Beautiful champagne lighting.
- Soft shadows and reflections.

Animation:

- Headline letters appear one by one.
- Hair accessories enter from different depths.
- Objects float around the hero.
- Ribbons move organically.
- Mouse movement changes camera perspective.
- Clicking creates a subtle pearl and particle burst.
- On scroll, objects move upwards while the headline scales down.

Bottom:
- Scroll indicator with animated pearl.

The hero should look like a premium international fashion brand campaign.

### SECTION 3: Brand Marquee

Create two continuously moving horizontal marquees.

First marquee:

"EFFORTLESS ELEGANCE • EVERYDAY LUXURY • BEAUTY IN DETAILS • MADE TO STYLE"

Second marquee:

"CLAW CLIPS • SCRUNCHIES • HAIR PINS • BARRETTES • HAIR BOWS • HEADBANDS • HAIR COMBS"

Effects:

- Infinite scrolling.
- Alternate directions.
- Slight 3D rotation.
- Scroll velocity changes animation speed.
- Elegant separators.

### SECTION 4: Brand Introduction – Our Philosophy

Create an editorial storytelling section.

Main heading:

"More than an accessory. A little expression of you."

Use oversized typography with scroll-based text colour transitions.

Display two or three large editorial product photographs:

- Luxury hair claw clip styling.
- Pearl hair pins.
- Satin scrunchies.

Use overlapping image cards with 3D rotations.

Copy:

"At AURELLE, we believe the smallest details make the biggest difference. Our collection celebrates individuality, effortless styling and timeless elegance through thoughtfully selected hair accessories."

Add three values:

- Designed for Everyday Beauty.
- Details That Make a Difference.
- Style Without Limits.

Add a beautiful animated quotation:

"Your hair. Your style. Your statement."

### SECTION 5: Shop by Collection – Horizontal Scroll

Create a premium horizontal scrolling collection section.

This section should have six large product cards.

01. Hair Claw Clips
02. Scrunchies
03. Hair Pins
04. Barrettes
05. Hair Bows
06. Headbands & Hair Combs

Every collection card should include:

- Large high-quality product image.
- Collection name.
- Short description.
- Explore collection link.
- Large outlined number behind the image.

Hover effects:

- 3D perspective tilt.
- Image zoom.
- Mouse-following light reflection.
- Floating pearls.
- Accessory-specific particle burst.
- Smooth reveal animations.

Desktop:
Use pinned horizontal scrolling controlled by GSAP ScrollTrigger.

Mobile:
Convert into swipeable horizontal cards or a clean vertical layout.

Do not introduce unrelated products.

### SECTION 6: Interactive 3D Product Showcase

Create a unique 3D product carousel.

Display eight hair accessories:

1. Tortoiseshell Claw Clip
2. Pearl Floral Hair Clip
3. Satin Pink Scrunchie
4. Golden Bow Barrette
5. Crystal Hair Pin
6. Ivory Flower Clip
7. Minimalist Gold Hair Comb
8. Butterfly Hair Clip

Design:

- Products arranged in a rotating 3D circular ring.
- Front product appears larger and sharper.
- Other products appear in perspective.
- Smooth rotation with drag interaction.
- Previous and next arrow controls.
- Keyboard navigation.
- Touch swipe support.

When a product becomes active:

- Update product name.
- Update short description.
- Change background lighting.
- Show product details.
- Display a "View Details" button.

Use realistic product images or properly modelled 3D objects.

### SECTION 7: Best Sellers

Create a premium product shopping section.

Heading:

"Most Loved Pieces"

Display 4 to 8 product cards.

Each card should have:

- HD product image.
- Product name.
- Random demo price in INR.
- Sale price where applicable.
- New / Best Seller label.
- Wishlist heart icon.
- Quick View button.
- Add to Bag button.

Hover:

- Product image switches to an alternate image.
- Image smoothly zooms.
- Background changes subtly.
- Buttons reveal with animation.

Create a functional frontend shopping bag demo using JavaScript.

### SECTION 8: Hair Accessories Styling Studio

Create an interactive styling inspiration section.

Show hair accessory styling ideas:

- Everyday casual hairstyles.
- Elegant bun hairstyles.
- Party hairstyles.
- Bridal-inspired hairstyles.
- Office hairstyles.

Use large editorial photography.

When clicking a styling category:

- Change the featured image.
- Update the title and description.
- Animate the transition.

Keep all styling inspiration related to hair accessories.

### SECTION 9: The Art of Details

Create a cinematic product-detail section.

Use large close-up product photography.

Show:

- Pearl detailing.
- Glossy acetate finishes.
- Satin fabric texture.
- Gold metal finishes.
- Floral decorative elements.
- Crystal detailing.

Use scroll-triggered zoom and reveal effects.

Add animated text:

"Beautifully crafted. Effortlessly styled."

This section should feel like a luxury fashion product advertisement.

### SECTION 10: Brand Story

Create a beautiful light editorial section.

Heading:

"Designed to make every moment a little more beautiful."

Use image-text split layout.

Left:
Large product lifestyle photograph.

Right:
Brand story, mission and values.

Add three animated statistics as demo content:

- 50+ Unique Styles
- 100% Style Inspiration
- Endless Ways to Style

These are sample brand figures and should be easy to edit later.

CTA:

"Discover AURELLE"

### SECTION 11: Testimonials

Create a luxury testimonial section.

Heading:

"Little Pieces. Big Love."

Add 3 to 4 customer review cards.

Use sample customer names and realistic demo testimonials.

Include:

- Star ratings.
- Customer name.
- Review text.
- Product name.

Use smooth horizontal carousel transitions.

### SECTION 12: Newsletter

Create a premium newsletter section.

Heading:

"Stay in Style."

Description:

"Discover new arrivals, styling inspiration and exclusive updates from AURELLE."

Email input.

Subscribe button.

Animated underline and smooth success message.

Use a soft champagne background with floating pearls.

### SECTION 13: Contact

Create a premium contact section.

Heading:

"Let's Make Every Detail Beautiful."

Use sample brand contact information that can be changed later.

Demo details:

Brand: AURELLE – The Art of Hair

Location: Mumbai, Maharashtra, India

Email: hello@aurellehair.com

Phone: +91 98765 43210

Instagram: @aurelle.hair

Add:

- Contact form.
- Name.
- Email.
- Phone.
- Subject.
- Message.
- Submit button.

Use inline validation and animated focus states.

### SECTION 14: Footer

Create a beautiful oversized footer.

Large AURELLE wordmark across the screen.

Columns:

Quick Links:
- Home
- About
- Collections
- Best Sellers
- Contact

Collections:
- Claw Clips
- Scrunchies
- Hair Pins
- Barrettes
- Hair Bows
- Headbands

Customer Support:
- Contact Us
- Shipping Policy
- Returns & Exchanges
- Privacy Policy

Social:
- Instagram
- Pinterest
- Facebook

Bottom:

"© 2026 AURELLE. All Rights Reserved."

Add an animated back-to-top button.

On hovering over the AURELLE wordmark, create a subtle floating pearl particle effect.

---

## 7. HD Images and Image Assets

Use real premium-quality hair accessory photography.

Preferred source:

**Unsplash.com**

Search for:

- Luxury hair accessories.
- Tortoiseshell claw clips.
- Pearl hair clips.
- Satin scrunchies.
- Gold hair barrettes.
- Floral hair pins.
- Butterfly hair clips.
- Elegant hair combs.
- Hair accessory editorial photography.
- Hair styling inspiration.
- Luxury fashion hair details.

Download actual images from Unsplash CDN.

Use optimised image URLs with appropriate dimensions and WebP format.

Example:

`?auto=format&fit=crop&w=1200&q=80`

Requirements:

- Use high-resolution images.
- Use different images for different products.
- Avoid duplicate images.
- Avoid blurry or low-quality images.
- Use correct aspect ratios.
- Optimise image file sizes.
- Use lazy loading for below-the-fold images.
- Use descriptive alt text.
- Give the hero image high loading priority.

If suitable images are not available, generate original AI product photography.

IMPORTANT:
Do not use generic fashion images where the hair accessories are not clearly visible.

All images must visually represent the actual hair accessory products.

Create a CREDITS.md file containing the source URL and photographer details for downloaded Unsplash images.

---

## 8. 3D Product Modelling

Create realistic 3D hair accessory objects using Three.js.

Prioritise recognisable shapes:

- Hair claw clips with curved teeth and spring structure.
- Satin scrunchies with realistic folds.
- Pearl hair pins with metallic stems.
- Bow barrettes with ribbon loops.
- Floral clips with individual petals.
- Hair combs with multiple teeth.

Materials:

- Metallic gold.
- Transparent glossy acetate.
- Satin fabric.
- Pearl material.
- Crystal-like reflective surfaces.
- Smooth ivory plastic.

Use realistic lighting, shadows, reflections and camera depth.

The 3D objects should look like premium commercial product renders rather than basic geometric placeholders.

---

## 9. Responsive Behaviour

Support these screen widths:

- 1920px
- 1440px
- 1024px
- 768px
- 480px
- 390px
- 360px

Mobile requirements:

- Disable custom cursor.
- Reduce particle counts.
- Optimise Three.js rendering.
- Convert horizontal sections into mobile-friendly layouts.
- Support touch interactions.
- Keep buttons at least 44px high.
- Maintain readable typography.
- Avoid horizontal page overflow.
- Use responsive image sizes.
- Keep animations smooth and lightweight.

---

## 10. Performance Requirements

Target:

- 60 FPS on modern desktop.
- 45+ FPS on mid-range mobile devices.
- Optimised image delivery.
- Lazy-load below-the-fold images.
- Cap WebGL pixel ratio at 1.5.
- Use only one shared Three.js renderer wherever possible.
- Pause animations when sections are off-screen.
- Pause rendering when the browser tab is hidden.
- Avoid unnecessary JavaScript.
- Avoid layout shifts.
- Use GPU-friendly CSS transforms.

---

## 11. Accessibility and Fallbacks

- Semantic HTML.
- Proper heading hierarchy.
- Keyboard-accessible menu.
- Accessible buttons and links.
- Visible focus indicators.
- Correct image alt text.
- Good colour contrast.
- Respect `prefers-reduced-motion`.
- Disable heavy animations for reduced-motion users.
- If WebGL is unavailable, display layered images with CSS floating animations.
- All important content must remain readable without animations.

---

## 12. SEO Requirements

Add:

- SEO-friendly title.
- Meta description.
- Canonical URL placeholder.
- Open Graph metadata.
- Twitter card metadata.
- Product-related keywords.
- Proper heading structure.
- Organization JSON-LD.
- Descriptive image alt text.

Suggested title:

"AURELLE | Luxury Hair Accessories – Claw Clips, Scrunchies & More"

---

## 13. Final Quality Checklist

Before completing the project, verify:

1. All homepage sections are present in the specified order.
2. The entire design is original.
3. Only hair accessories are featured.
4. The hero section has impressive 3D visuals.
5. Floating products respond to cursor movement.
6. GSAP scroll animations work correctly.
7. Lenis scrolling is smooth.
8. Product carousel supports drag and touch.
9. All buttons and links have working interactions.
10. Shopping bag demo works.
11. Images are HD and correctly optimised.
12. Mobile layout is fully responsive.
13. No horizontal overflow.
14. No console errors.
15. All assets and paths work correctly.
16. Reduced-motion fallback works.
17. The overall website feels like a premium international luxury brand.

**FINAL CREATIVE DIRECTION:**

Do not compromise on visual quality.

The final result should look like a premium Awwwards-level luxury fashion website, not a regular online store.

Make the homepage immersive, cinematic, elegant, highly animated and visually unforgettable.

Use creative freedom for layout, transitions, lighting, composition and 3D interactions.

Every section should feel carefully art-directed.

Prioritise beautiful product presentation, realistic 3D hair accessories, smooth animations, excellent spacing and professional finishing.

**Build the complete working website, not just a design mockup.**