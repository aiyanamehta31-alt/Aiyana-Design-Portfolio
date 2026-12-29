/* =====================================================================
   BRAND · Pebble & Co.
   Source: content/branding/pebble-and-co/ (6 images). Logo crops are
   listed in tools/brand-crops/pebble-and-co.json. Hex codes were sampled
   from the images, except the navy, which is a text colour added for
   contrast (coral and sky blue are too pale for small text on cream).
   DRAFT: `line`, `idea` and the signature text were drafted from what the
   work shows. Aiyana to edit.
   The photo of the child is only in the applications gallery, never on
   the book page.
   ===================================================================== */
window.BRANDS = window.BRANDS || {};
window.BRANDS['pebble-and-co'] = {
  slug: 'pebble-and-co',
  name: 'Pebble & Co.',
  category: 'Kids',
  line: 'A cheerful brand for little ones who play more.',   // DRAFT
  idea: 'A smiling pebble, sunny colours and soft rounded letters. Made to feel warm, safe and full of play.',   // DRAFT
  keywords: ['Smiles', 'Sunshine', 'Soft shapes', 'Play', 'Warm and safe'],   // DRAFT, from her brief lines (shown on the planning paper)
  paper: { src: 'pebble-planning-page.webp', width: 1069, height: 1334,   // generated in ChatGPT from her logo and brief (2026-12-29); she may redraw it
    alt: 'A crumpled sheet of graph paper covered in navy, coral, yellow and blue planning sketches for Pebble & Co.: a smiling pebble mascot and face studies, a backpack and toy blocks, three logo tries with the final bubbly coral wordmark circled, the feel words, swatches, suns, clouds and stars.' },
  more: [   // the sideways strip: pieces that appear nowhere else on the page
    { src: 'pebble-more-1.webp', width: 1448, height: 1086, caption: 'Plush mascot',   // NEW 2026-12-29: generated in ChatGPT from her logo and photos, a draft for her to refine
      alt: 'A soft plush of the smiling sun pebble mascot with a coral Pebble & Co. tag, on a cream knitted blanket.' },
    { src: 'pebble-more-2.webp', width: 1448, height: 1086, caption: 'Lunchbox and bottle',   // NEW 2026-12-29: generated in ChatGPT from her logo and photos, a draft for her to refine
      alt: 'A sky blue Pebble & Co. lunchbox and a coral water bottle with the sun mascot, on a wooden table with crayons and an apple.' },
    { src: 'pebble-more-3.webp', width: 1448, height: 1086, caption: 'Shop shelf',   // NEW 2026-12-29: generated in ChatGPT from her logo and photos, a draft for her to refine
      alt: 'Rounded wooden shelves of Pebble & Co. boxes, stacking toys and sun plushes under a big sun mascot sign.' },
    { src: 'pebble-more-4.webp', width: 1448, height: 1086, caption: 'Gift bag',   // NEW 2026-12-29: generated in ChatGPT from her logo and photos, a draft for her to refine
      alt: 'A sunshine yellow Pebble & Co. gift bag with the sun mascot, coral tissue and a wooden rainbow toy, on a cream rug by a blue cushion.' },
    { src: 'pebble-more-5.webp', width: 1448, height: 1086, caption: 'Toy blocks',   // NEW 2026-12-29: generated in ChatGPT from her logo and photos, a draft for her to refine
      alt: 'Chunky wooden blocks in cream, blue, coral and yellow stacked into a tower topped with the sun mascot, beside a Pebble & Co. box.' },
    { src: 'pebble-more-6.webp', width: 1448, height: 1086, caption: 'Baby onesie',   // NEW 2026-12-29: generated in ChatGPT from her logo and photos, a draft for her to refine
      alt: 'A cream baby onesie with the sun mascot and a small blue knitted hat, folded on a coral blanket beside a wooden star.' }
  ],
  images: 'assets/images/projects/branding/pebble-and-co/',

  theme: {
    fonts: 'https://fonts.googleapis.com/css2?family=Baloo+2:wght@800&family=Nunito:wght@400;600;700&display=swap',
    heading: '"Baloo 2", "Arial Rounded MT Bold", sans-serif',
    body: 'Nunito, "Helvetica Neue", Arial, sans-serif',
    headingName: 'Baloo 2 ExtraBold',
    bodyName: 'Nunito',
    page: { ground: '#FCD33B', ink: '#1F3550', accent: '#F8716C' },
    ground: '#FDF1DA', ink: '#1F3550', accent: '#F8716C',
    alt: { ground: '#7FB8DE', ink: '#1F3550' }
  },

  effect: 'bounce',

  book: [
    { src: 'pebble-logo-tile-sm.webp', width: 720, height: 900, alt: 'The Pebble & Co. logo in coral bubble letters with a cream outline, on yellow with tiny stars.' },
    { src: 'pebble-flat-lay-sm.webp', width: 720, height: 900, alt: 'A sky-blue Pebble & Co. hang tag with the smiling pebble, among coral, yellow and wooden toy blocks.' },
    { src: 'pebble-product-shot-sm.webp', width: 720, height: 900, alt: 'A coral backpack with a cream P&Co script and yellow zip pulls, floating in a blue sky with a smiling sun.' },
    { src: 'pebble-lifestyle-detail-sm.webp', width: 720, height: 900, alt: 'A sunny-face mug of hot chocolate, a Pebble & Co. bag and a coral felt tag reading “Play more”.' }
  ],

  hero: { src: 'pebble-flat-lay.webp', width: 1664, height: 2080,
    alt: 'A sky-blue Pebble & Co. hang tag with the smiling pebble, among coral, yellow and wooden toy blocks and a printed ribbon.' },
  facts: [
    { label: 'Category', value: 'Kids' },
    { label: 'Context', value: 'Self-initiated, 2025. A solo project: I did all of it, from the first idea to the final designs.' },
    { label: 'Tools', value: 'Adobe Illustrator, with some Photoshop' }
  ],

  logo: {
    primary: [
      { src: 'logo-primary.webp', width: 830, height: 990, caption: 'Primary logo',
        alt: 'The Pebble & Co. logo on a sky-blue hang tag: a smiling pebble face above rounded white letters, with a yellow ampersand.' },
      { src: 'logo-mascot.webp', width: 1040, height: 840, caption: 'Mascot',
        alt: 'The pebble mascot drawn in coral line: a smiling pebble with rosy cheeks, waving arms and little feet.' }
    ],
    explorations: [
      { src: 'logo-bubble.webp', width: 1200, height: 771, caption: 'Bubble letters',
        alt: 'Pebble & Co. in coral bubble letters with a cream outline, on yellow.' },
      { src: 'logo-script.webp', width: 310, height: 225, caption: 'P&Co script',
        alt: 'A cream P&Co script embroidered on the coral backpack.' },
      { src: 'logo-bag.webp', width: 430, height: 380, caption: 'Multicolour wordmark',
        alt: 'Pebble & Co. printed in orange, yellow, blue and coral letters on a canvas bag.' }
    ]
  },

  colours: [
    { name: 'Cream', hex: '#FDF1DA' },
    { name: 'Sky blue', hex: '#7FB8DE' },
    { name: 'Coral', hex: '#F8716C' },
    { name: 'Yellow', hex: '#FCD33B' }
  ],

  signature: {
    kind: 'mascot',
    heading: 'Say hello to the pebble',
    text: 'It blinks and follows your pointer. Click it to see it bounce and wave.'   // DRAFT
  },

  gallery: [
    { src: 'pebble-flat-lay.webp', width: 1664, height: 2080, size: 'big', caption: 'Hang tag and toys',
      alt: 'A sky-blue Pebble & Co. hang tag with the smiling pebble, among coral, yellow and wooden toy blocks and a printed ribbon.' },
    { src: 'pebble-logo-tile.webp', width: 1664, height: 2080, caption: 'Bubble-letter logo',
      alt: 'The Pebble & Co. logo in coral bubble letters with a cream outline, on yellow with tiny stars.' },
    { src: 'pebble-icon-texture.webp', width: 1664, height: 2080, caption: 'Mascot and sky pattern',
      alt: 'The coral pebble mascot waving, on a sky-blue pattern of cream clouds and stars.' },
    { src: 'pebble-product-shot.webp', width: 1664, height: 2080, size: 'big', caption: 'Backpack',
      alt: 'A coral backpack with a cream P&Co script and yellow zip pulls, floating in a blue sky with a smiling sun.' },
    { src: 'pebble-lifestyle-detail.webp', width: 1664, height: 2080, caption: 'Mug, bag and “Play more” tag',
      alt: 'A sunny-face mug of hot chocolate, a Pebble & Co. bag and a coral felt tag reading “Play more”, with crayons and a rainbow toy.' },
    { src: 'pebble-lifestyle-action.webp', width: 1664, height: 2080, caption: 'A child jumping in a Pebble & Co. tee',
      note: 'AI-generated image',
      alt: 'A laughing child jumping on a sunny garden play mat, in a coral tee with a Pebble & Co. badge.' }
  ],

  reflection: [
    { title: 'What I learned', text: 'Designing for children means designing for parents too: the mascot draws kids in, and the soft colours win the grown-ups.' },
    { title: 'What I’d do next', text: 'Grow the pebble into a small family of characters and test them with children.' }   // written for her at her request (Dec 2025)
  ]
};
