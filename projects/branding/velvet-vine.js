/* =====================================================================
   BRAND · Velvet Vine
   One brand in the Branding book. Copy this file for a new brand (see the
   steps at the top of projects/branding.js).

   Source: content/branding/velvet-vine/ (14 images). Nothing is invented;
   anything not yet known is written [NEEDS FROM AIYANA: ...] and shows up
   marked on the page.
   DRAFT: `line`, `idea` and the signature text were drafted from what the
   work shows. Aiyana to edit.
   Left out on purpose: the philosophy page (vv_brandbook_p2_story) and the
   photographic direction page (vv_brandbook_p7_photography), which mention
   skincare and a body wash.
   ===================================================================== */
window.BRANDS = window.BRANDS || {};
window.BRANDS['velvet-vine'] = {
  slug: 'velvet-vine',
  name: 'Velvet Vine',
  category: 'Beverage',
  line: 'A botanical sparkling water that feels like quiet luxury.',   // DRAFT
  idea: 'Fig, vine and sparkle, drawn with a light hand. A palette of deep fig, sage and cream keeps it calm and premium.',   // DRAFT
  keywords: ['Fig', 'Vine', 'Sparkle', 'Quiet luxury', 'Botanical calm'],   // DRAFT, from her brief lines (shown on the planning paper)
  paper: { src: 'velvet-vine-planning-page.webp', width: 1053, height: 1354,   // generated in ChatGPT from her logo and brief (2026-12-29); she may redraw it
    alt: 'A crumpled sheet of graph paper covered in purple and sage planning sketches for Velvet Vine: a halved fig and climbing vine, a can wrapped in the vine, three logo tries with the final serif wordmark circled, the feel words, swatches and sparkle studies.' },
  more: [   // the sideways strip: pieces that appear nowhere else on the page
    { src: 'vv-more-2.webp', width: 1448, height: 1086, caption: 'Gift box',   // NEW 2026-12-29: generated in ChatGPT from her logo and photos, a draft for her to refine
      alt: 'An open deep-purple gift box lined with cream tissue, holding three Velvet Vine cans, sage leaves and a fig.' },
    { src: 'vv-more-3.webp', width: 1448, height: 1086, caption: 'Restaurant bottle',   // NEW 2026-12-29: generated in ChatGPT from her logo and photos, a draft for her to refine
      alt: 'A tall glass Velvet Vine bottle with a cream label on a marble restaurant table, beside a glass of sparkling water and figs.' },
    { src: 'vv-more-4.webp', width: 1448, height: 1086, caption: 'Café coaster',   // NEW 2026-12-29: generated in ChatGPT from her logo and photos, a draft for her to refine
      alt: 'A sage green coaster with the cream VV monogram under a tumbler of sparkling water on a dark wooden bar.' },
    { src: 'vv-more-5.webp', width: 1448, height: 1086, caption: 'In the fridge',   // NEW 2026-12-29: generated in ChatGPT from her logo and photos, a draft for her to refine
      alt: 'Rows of cream Velvet Vine cans wrapped in the purple vine behind the glass door of a grocery fridge, figs in a bowl on top.' },
    { src: 'vv-more-6.webp', width: 1448, height: 1086, caption: 'Garden picnic',   // NEW 2026-12-29: generated in ChatGPT from her logo and photos, a draft for her to refine
      alt: 'Two Velvet Vine cans, glasses of sparkling water and halved figs on a linen blanket in a garden, beside a wicker basket.' },
    { src: 'vv-more-7.webp', width: 1448, height: 1086, caption: 'Canvas tote',   // NEW 2026-12-29: generated in ChatGPT from her logo and photos, a draft for her to refine
      alt: 'A cotton tote printed with the purple vine and the Velvet Vine wordmark, hanging on a café chair with a can peeking out.' }
  ],
  images: 'assets/images/projects/branding/velvet-vine/',

  /* The brand's world. Gilda Display is the closest free match to the
     wordmark's serif; it is not the wordmark's own font. Sage is only for
     large text and lines: on cream it is too pale for small text. */
  theme: {
    fonts: 'https://fonts.googleapis.com/css2?family=Gilda+Display&family=Montserrat:wght@400;500;600&display=swap',
    heading: '"Gilda Display", Georgia, serif',
    body: 'Montserrat, "Helvetica Neue", Arial, sans-serif',
    headingName: 'Gilda Display',
    bodyName: 'Montserrat',
    page: { ground: '#F3EFE6', ink: '#4B254B', accent: '#8A967A' },
    ground: '#F3EFE6', ink: '#4B254B', accent: '#8A967A',
    alt: { ground: '#4B254B', ink: '#F3EFE6' }
  },

  /* The little touch as its page lands in the book */
  effect: 'sparkle',

  /* The book page: the first image is the large one */
  book: [
    { src: 'page-book.webp', width: 1306, height: 1632, caption: 'The brand book', alt: 'The Velvet Vine brand book: a deep purple cloth cover with the wordmark and a sage vine.' },
    { src: 'vv-slide-4-packaging-sm.webp', width: 720, height: 900, alt: 'Three cream Velvet Vine cans with a purple vine illustration, on marble.' },
    { src: 'vv-slide-3-menu-sm.webp', width: 720, height: 900, alt: 'The collection menu card listing Wild Fig, Garden Sage and Velvet Rose.' },
    { src: 'page-stationery.webp', width: 1306, height: 1632, caption: 'Stationery', alt: 'Velvet Vine stationery: a sage envelope, letterhead, business cards and a pencil.' }
  ],

  /* 1. Hero */
  hero: { src: 'vv-brandbook-p1-cover.webp', width: 2176, height: 1632,
    alt: 'The Velvet Vine brand guidelines book on a marble table, beside olive leaves.' },
  facts: [
    { label: 'Category', value: 'Beverage' },
    { label: 'Context', value: 'Self-initiated, 2025. A solo project: I did all of it, from the first idea to the final designs.' },
    { label: 'Tools', value: 'Adobe Illustrator, with some Photoshop' }
  ],

  /* 3. The logo */
  logo: {
    primary: [
      { src: 'mark-wordmark.webp', width: 497, height: 366, caption: 'Primary wordmark',
        alt: 'The Velvet Vine wordmark in deep fig purple, with a sparkle and “Sparkling water” beneath.' },
      { src: 'mark-monogram.webp', width: 319, height: 396, caption: 'Monogram',
        alt: 'The Velvet Vine monogram: two stacked Vs and a sparkle inside an oval, with a sage vine.' }
    ],
    explorations: []
  },

  /* 4. Colour (the brand's own names and hex codes, from its board) */
  colours: [
    { name: 'Deep Fig Purple', hex: '#4B254B' },
    { name: 'Sage Green', hex: '#8A967A' },
    { name: 'Muted Cream', hex: '#F3EFE6' }
  ],

  /* 5. Signature interaction: the vine grows in, and a type tester */
  signature: {
    kind: 'vine',
    heading: 'Watch the vine grow',
    text: 'The stem draws, then each leaf unfolds. Type a word to set it in the brand’s fonts.',   // DRAFT
    sample: 'Velvet Vine'
  },

  /* 6. Applications: every image except the two left out above.
     size: big (2×2), wide (2×1) or small (1×1) in the gallery grid. */
  gallery: [
    { src: 'velvet-vine-assets.webp', width: 1664, height: 2080, size: 'big', caption: 'The identity board',
      alt: 'The Velvet Vine identity board: wordmark, vine, monogram, palette, icons, type, pattern and texture.' },
    { src: 'vv-slide-4-packaging.webp', width: 1664, height: 2080, caption: 'Packaging',
      alt: 'Three cream Velvet Vine cans with a purple vine illustration, on marble.' },
    { src: 'vv-slide-3-menu.webp', width: 1664, height: 2080, caption: 'Collection menu',
      alt: 'The Velvet Vine collection menu card beside figs, a linen napkin and a glass of sparkling water.' },
    { src: 'vv-slide-2-concept.webp', width: 1664, height: 2080, caption: 'Social post',
      alt: 'A sage-green social post reading “Refined. Organic. Pure.” with an illustrated fig.' },
    { src: 'vv-slide-5-lifestyle.webp', width: 1664, height: 2080, caption: 'Campaign',
      alt: 'An advert reading “Elevate Your Everyday”: a woman in a cream suit holding a Velvet Vine glass.' },
    { src: 'vv-brandbook-p1-cover.webp', width: 2176, height: 1632, size: 'wide', caption: 'Brand book cover',
      alt: 'The Velvet Vine brand guidelines book on a marble table, beside olive leaves.' },
    { src: 'vv-brandbook-p6-applications.webp', width: 2176, height: 1632, size: 'wide', caption: 'Brand book: applications',
      alt: 'A flat lay of a Velvet Vine can, a canvas tote with the monogram, a sage envelope, letterhead, business cards and a pencil.' },
    { src: 'vv-slide-6-detail.webp', width: 1664, height: 2080, caption: 'The vine on glass',
      alt: 'A glass of sparkling water printed with the purple vine, a halved fig behind it.' },
    { src: 'vv-slide-7-outro.webp', width: 1664, height: 2080, caption: 'Social post',
      alt: 'A deep purple social post reading “The Art of Botanicals.” with velvetvine.com and a sage vine.' },
    { src: 'vv-more-1.webp', width: 1448, height: 1086, caption: 'Bus-stop poster',   // NEW 2026-12-29: generated in ChatGPT from her logo and photos, a draft for her to refine
      alt: 'A Velvet Vine poster in a city bus shelter at golden hour: a cream can wrapped in the purple vine beside a halved fig.' }
  ],

  /* 7. Reflection */
  reflection: [
    { title: 'What I learned', text: 'With only fig, sage and cream to work with, the spacing and the type had to carry the luxury, not extra decoration.' },
    { title: 'What I’d do next', text: 'Design the full flavour range so every can still reads as Velvet Vine from across a shelf.' }   // written for her at her request (Dec 2025)
  ]
};
