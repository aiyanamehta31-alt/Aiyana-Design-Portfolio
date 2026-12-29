/* =====================================================================
   BRAND · Meridian
   Source: content/branding/meridian/ (6 images). Logo crops are listed in
   tools/brand-crops/meridian.json. Hex codes were sampled from the images.
   Contrast: gold on forest green measures 6.9:1, so it is used for small
   text too; cream is the body colour.
   DRAFT: `line`, `idea` and the signature text were drafted from what the
   work shows. Aiyana to edit.
   No close-ups of the notebook in the mug photo (its text is garbled).
   ===================================================================== */
window.BRANDS = window.BRANDS || {};
window.BRANDS['meridian'] = {
  slug: 'meridian',
  name: 'Meridian',
  category: 'Sport',
  line: 'A trail running club for people who run further.',   // DRAFT
  idea: 'Mountains, trails and contour lines in gold on forest green. Built to feel premium, calm and outdoors.',   // DRAFT
  keywords: ['Peaks', 'Trails', 'Contour lines', 'Gold on green', 'Calm and premium'],   // DRAFT, from her brief lines (shown on the planning paper)
  paper: { src: 'meridian-planning-page.webp', width: 1059, height: 1360,   // generated in ChatGPT from her logo and brief (2026-12-29); she may redraw it
    alt: 'A crumpled sheet of graph paper covered in green, gold and brown planning sketches for Meridian: mountain peaks and a winding trail, a cap and hang tag, three logo tries with the final gold peaks mark circled, the feel words, swatches and contour line studies.' },
  more: [   // the sideways strip: pieces that appear nowhere else on the page
    { src: 'meridian-more-1.webp', width: 1448, height: 1086, caption: 'Trail bottle',   // NEW 2026-12-29: generated in ChatGPT from her logo and photos, a draft for her to refine
      alt: 'A forest green water bottle with the gold Meridian mark on a mossy rock above a misty valley at sunrise.' },
    { src: 'meridian-more-2.webp', width: 1448, height: 1086, caption: 'Finisher medal',   // NEW 2026-12-29: generated in ChatGPT from her logo and photos, a draft for her to refine
      alt: 'A gold medal shaped like the Meridian peaks on a green ribbon, on cream linen beside muddy trail shoes.' },
    { src: 'meridian-more-3.webp', width: 1448, height: 1086, caption: 'Trail marker',   // NEW 2026-12-29: generated in ChatGPT from her logo and photos, a draft for her to refine
      alt: 'A wooden trail post with a green plate showing the gold M mark and an arrow, on a forest path with a runner far behind.' },
    { src: 'meridian-more-4.webp', width: 1448, height: 1086, caption: 'Club cap and tee',   // NEW 2026-12-29: generated in ChatGPT from her logo and photos, a draft for her to refine
      alt: 'A green cap with the gold M and a cream Meridian t-shirt on a wooden bench in a mountain hut.' },
    { src: 'meridian-more-5.webp', width: 1448, height: 1086, caption: 'Summit flag',   // NEW 2026-12-29: generated in ChatGPT from her logo and photos, a draft for her to refine
      alt: 'A green Meridian flag with the gold mark planted in a stone cairn on a summit at golden hour, clouds below.' },
    { src: 'meridian-more-6.webp', width: 1448, height: 1086, caption: 'Running vest',   // NEW 2026-12-29: generated in ChatGPT from her logo and photos, a draft for her to refine
      alt: 'A green trail running vest with soft flasks and the gold M mark, hanging on a peg in a hut doorway with misty pines outside.' }
  ],
  images: 'assets/images/projects/branding/meridian/',

  theme: {
    fonts: 'https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500&display=swap',
    heading: 'Jost, "Futura", "Century Gothic", sans-serif',
    body: 'Jost, "Futura", "Helvetica Neue", sans-serif',
    headingName: 'Jost Light',
    bodyName: 'Jost',
    page: { ground: '#233228', ink: '#F6ECE1', accent: '#DBB56B' },
    ground: '#233228', ink: '#F6ECE1', accent: '#DBB56B',
    alt: { ground: '#F6ECE1', ink: '#233228' }
  },

  effect: 'contour',

  book: [
    { src: 'meridian-lifestyle-action-sm.webp', width: 720, height: 900, alt: 'A runner in a forest-green Meridian top and cap on a pine trail at golden hour.' },
    { src: 'meridian-flat-lay-sm.webp', width: 720, height: 900, alt: 'A forest-green Meridian business card with a gold peaks mark, and a cream hang tag reading “Trail. Pace. Purpose.”' },
    { src: 'meridian-icon-texture-sm.webp', width: 720, height: 900, alt: 'A gold emblem of a runner on a winding trail below mountain peaks, on a green contour-line pattern.' },
    { src: 'meridian-lifestyle-detail-sm.webp', width: 720, height: 900, alt: 'A cream Meridian mug of coffee beside a green hang tag on a wooden table.' }
  ],

  hero: { src: 'meridian-lifestyle-action.webp', width: 1664, height: 2080,
    alt: 'A runner in a forest-green Meridian top and cap on a pine trail at golden hour.' },
  facts: [
    { label: 'Category', value: 'Sport' },
    { label: 'Context', value: 'Self-initiated, 2025. A solo project: I did all of it, from the first idea to the final designs.' },
    { label: 'Tools', value: 'Adobe Illustrator, with some Photoshop' }
  ],

  logo: {
    primary: [
      { src: 'logo-primary.webp', width: 620, height: 390, caption: 'Peaks mark and wordmark',
        alt: 'The Meridian logo in gold foil: an M drawn as two mountain peaks above MERIDIAN and “Trail running club”.' }
    ],
    explorations: [
      { src: 'logo-script.webp', width: 1200, height: 413, caption: 'Script wordmark',
        alt: 'Meridian in a flowing gold script on forest green.' },
      { src: 'logo-monogram.webp', width: 220, height: 230, caption: 'Serif M monogram',
        alt: 'A serif M monogram embroidered in gold on the green cap.' },
      { src: 'logo-emblem.webp', width: 500, height: 550, caption: 'Runner emblem',
        alt: 'A gold emblem of a runner on a winding trail below mountain peaks and pines.' },
      { src: 'logo-tag.webp', width: 680, height: 820, caption: 'Peaks badge on the hang tag',
        alt: 'A green hang tag with mountain peaks in a circle, MERIDIAN, “Run further” and “Premium trail-running club”.' }
    ]
  },

  colours: [
    { name: 'Forest green', hex: '#233228' },
    { name: 'Gold', hex: '#DBB56B' },
    { name: 'Cream', hex: '#F6ECE1' }
  ],

  signature: {
    kind: 'contour',
    heading: 'Follow the trail',
    text: 'Contour lines spread from the summit and the trail climbs to the peak. Move across the map and the lines bend away.'   // DRAFT
  },

  gallery: [
    { src: 'meridian-lifestyle-action.webp', width: 1664, height: 2080, size: 'big', caption: 'On the trail',
      alt: 'A runner in a forest-green Meridian top and cap on a pine trail at golden hour.' },
    { src: 'meridian-flat-lay.webp', width: 1664, height: 2080, caption: 'Business card and hang tag',
      alt: 'A forest-green Meridian business card with a gold peaks mark, and a cream hang tag reading “Trail. Pace. Purpose.”' },
    { src: 'meridian-logo-tile.webp', width: 1664, height: 2080, caption: 'Script wordmark',
      alt: 'Meridian in a flowing gold script on forest green.' },
    { src: 'meridian-icon-texture.webp', width: 1664, height: 2080, size: 'big', caption: 'Emblem and contour pattern',
      alt: 'A gold emblem of a runner on a winding trail below mountain peaks, on a green contour-line pattern.' },
    { src: 'meridian-apparel-shot.webp', width: 1664, height: 2080, caption: 'Running cap',
      alt: 'A forest-green running cap with a gold serif M monogram.' },
    { src: 'meridian-lifestyle-detail.webp', width: 1664, height: 2080, caption: 'Mug and hang tag',
      alt: 'A cream Meridian mug of coffee beside a green hang tag on a wooden table.' }
  ],

  reflection: [
    { title: 'What I learned', text: 'Restraint reads as confidence: gold on forest green and one route line say “serious runners” better than more detail would.' },
    { title: 'What I’d do next', text: 'Design race-day kit, bibs, medals and a route map, that runners would want to keep.' }   // written for her at her request (Dec 2025)
  ]
};
