# Image credits — AURELLE homepage

## Campaign render (product shots)
`../aurelle-hair-website/assets/img/hero-hair-accessories.png` (1536 × 1024)
Supplied by the project owner. Every product image on the page (claw clips, scrunchie,
pearl pins, barrette, bow, flower clip, crystal comb) is an HD CSS crop of this one render,
so the whole catalogue has one consistent lighting style.

## Lifestyle / styling photography — Pexels (free to use, Pexels License)
Loaded from the Pexels CDN (`images.pexels.com`) with size parameters.

| Used in | Photo | Pexels page |
|---|---|---|
| Philosophy stack, Studio "Everyday", Claw clip alt image | Close-up of the sun shining on long hair with a hair clip | https://www.pexels.com/photo/22469099/ |
| Studio "Elegant Bun", Brand Story | Woman in white robe tying her hair in front of a mirror | https://www.pexels.com/photo/6926838/ |
| Studio "Party", Golden Bow alt image | Young woman with bow in warm indoor setting | https://www.pexels.com/photo/35001379/ |
| Studio "Bridal", Crystal Comb alt image | Rear view of wedding hairstyle | https://www.pexels.com/photo/9941096/ |
| Studio "Office" | Hair with a black ribbon | https://www.pexels.com/photo/8467968/ |

Photographer names are shown on each Pexels page. Attribution is not required by the Pexels License, but it's appreciated.

## Why not Unsplash?
Unsplash refused automated requests from this machine (HTTP 401/403 on search and download
endpoints), so the free Pexels CDN was used instead. To swap in Unsplash photos, replace the
`px(<id>)` calls in `assets/js/main.js` and the `images.pexels.com` URLs in `index.html`.

## 3D objects
All 3D hair accessories in the hero are modelled in code (Three.js); no external models are used.
