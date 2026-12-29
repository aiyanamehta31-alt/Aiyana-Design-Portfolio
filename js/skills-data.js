/* =====================================================================
   SKILLS · everything the Skills room and the skills sheet show
   Adding work means editing only this file (and adding the files).

   THE ROOM (homepage, js/home/studio.js)
   - SKILLS_ME: the pixel portrait, her title, the two short lines and the
     tools she uses. Kept for later: the rebuilt room (2026-12-30) doesn't show it.
   - One card on the wall for every skill below that has at least one piece
     without `placeholder: true`. A skill with only placeholders stays off
     the wall (and out of the sheet) until its work is in (her call, Dec 2026).
   - `line` on a skill: one line under its name when the card is opened.

   THE SHEET (#project/skills/<skill>): one entry per skill.
   Each piece:
     title, line (one line), tools (list)
     type: still | model | phone | can | box | poster | prints | sketchbook | screen
     ratio: optional shape of the still (default 4 / 5), e.g. '1169 / 1280'.
     href: optional link to the project page (the sheet shows "See the project").
     still: an image of the piece (the card cover, the room and the sheet).
     alt: what that image shows.
     placeholder: true until the real work is in.
     and, by type:
       model       models: [{ name, src: 'x.bin', still, line }] (tools/stl-to-bin.py),
                   renders: [{ src, caption, alt }] (shown below the viewer)
       phone       screens: ['screen-1.webp', ...] (portrait images)
       can         label: image wrapped round the can; body: can colour
       box         front: image on the front; lid: image on the lid; body: box colour
       poster      front: poster image; back: process image (or note: text)
       prints      prints: ['photo-1.webp', ...]
       sketchbook  pages: ['sketch-1.webp', ...] (shown two at a time)
       screen      video: 'clip.mp4' (muted loop); poster: still frame
   ===================================================================== */
window.SKILLS_ME = {
  portrait: 'assets/images/skills/portrait-pixel.png?v=3',   // her headshot, 96 × 114 in 128 colours; only the wall (traced from the photo edges) is swapped for flat grey, so her skin is untouched
  title: 'Designer',
  notes: {
    about: 'a designer with a marketer’s brain.',   // her call: "two short lines, u decide" (Dec 2025)
    here: 'make brands people want to pick up.'
  },
  // The software she uses. The room shows the names as plain words; the logo files
  // (drawn SVGs) are kept for later use.
  tools: [
    { name: 'Photoshop', logo: 'assets/images/skills/logos/photoshop.svg' },
    { name: 'Illustrator', logo: 'assets/images/skills/logos/illustrator.svg' },
    { name: 'Figma', logo: 'assets/images/skills/logos/figma.svg' },
    { name: 'Blender', logo: 'assets/images/skills/logos/blender.svg' },
    { name: 'After Effects', logo: 'assets/images/skills/logos/after-effects.svg' }
  ]
};

(function () {
var PHOTO = 'assets/images/skills/photography/';   // her photos (2026-12-30)
var PH = 'assets/images/skills/placeholders/';
var BR = 'assets/images/projects/branding/';
var WA = 'assets/images/skills/wildabout/';
var MD = 'assets/models/wildabout/';

window.SKILLS = [
  {
    // Her five self-initiated brands (2025). Lines are the ones on the brand pages.
    // Tools: Illustrator with some Photoshop (her words, 2026-12-01).
    slug: 'brand-identity',
    name: 'Brand identity',
    line: 'Five brands I built on my own, each with its own logo, colours and voice.',
    object: 'poster',
    pieces: [
      { title: 'Meridian', line: 'A trail running club for people who run further.', tools: ['Illustrator', 'Photoshop'],
        type: 'still', href: '#project/branding/meridian',
        still: BR + 'meridian/meridian-logo-tile.webp', alt: 'The Meridian script wordmark in gold on deep green.' },
      { title: 'Velvet Vine', line: 'A botanical sparkling water that feels like quiet luxury.', tools: ['Illustrator', 'Photoshop'],
        type: 'still', href: '#project/branding/velvet-vine',
        still: BR + 'velvet-vine/vv-logo-tile-sm.webp', alt: 'The Velvet Vine wordmark in deep purple serif letters, with a green vine and two sparkles.' },
      { title: 'STATIC.', line: 'A glitch-born streetwear brand where noise becomes identity.', tools: ['Illustrator', 'Photoshop'],
        type: 'still', href: '#project/branding/static',
        still: BR + 'static/static-logo-tile-sm.webp', alt: 'The STATIC. logo tile.' },
      { title: 'KOMA', line: 'Soft bao with bold flavour, served with a playful edge.', tools: ['Illustrator', 'Photoshop'],
        type: 'still', href: '#project/branding/koma',
        still: BR + 'koma/koma-slide-1-logo-sm.webp', alt: 'The KOMA logo.' },
      { title: 'Pebble & Co.', line: 'A cheerful brand for little ones who play more.', tools: ['Illustrator', 'Photoshop'],
        type: 'still', href: '#project/branding/pebble-and-co',
        still: BR + 'pebble-and-co/pebble-logo-tile-sm.webp', alt: 'The Pebble & Co. logo tile.' }
    ]
  },
  {
    slug: 'packaging',
    name: 'Packaging design',
    line: 'Packs for my own brands, and Maggi’s launch pack for France, made with my team.',
    object: 'box',
    pieces: [
      { title: 'KOMA takeout box', line: 'The bao brand’s black takeout box, with its green steam mark.', tools: ['Illustrator', 'Photoshop'],
        type: 'box', front: BR + 'koma/box-front.webp', lid: BR + 'koma/box-lid.webp', body: '#141414', href: '#project/branding/koma',
        still: BR + 'koma/koma-slide-6-packaging-sm.webp', alt: 'A black KOMA takeout box with a green steam mark and wordmark.' },
      { title: 'Velvet Vine can', line: 'The botanical sparkling water can, with its own label from the brand book.', tools: ['Illustrator', 'Photoshop'],
        type: 'can', label: BR + 'velvet-vine/can-label.webp', body: '#EEE8DE', href: '#project/branding/velvet-vine',
        still: BR + 'velvet-vine/vv-slide-4-packaging-sm.webp', alt: 'Three cream Velvet Vine cans with a purple vine illustration, on marble.' },
      // Team project (FLAME, 2026): outputs made equally with Akshath Pissay. Tools: the
      // case study shows the box being made in Illustrator.
      { title: 'Maggi Nouilles Masala', line: 'The yellow box for Maggi’s launch in France. A team project, made with Akshath Pissay.', tools: ['Illustrator'],
        type: 'still', href: '#project/maggi', ratio: '1169 / 1280',
        still: 'assets/images/projects/maggi/pack-front-sm.webp', alt: 'The front of the yellow Maggi Nouilles Masala box: the logo, a red 1€ badge, noodles and Ce soir, c’est ça.' }
    ]
  },
  {
    slug: '3d-modelling',
    name: '3D modelling and animation',
    line: 'Animal figurines I modelled in Blender for 3D printing, each on its own base.',
    object: 'figure',
    pieces: [
      // Wildabout: her Blender figurines for 3D printing (Wildabout_3D_prints.zip, Dec 2026).
      // The STLs are shrunk to .bin meshes by tools/stl-to-bin.py; the renders are cut
      // from her preview sheet. The golden goat came as renders only, with no STL.
      { title: 'Wildabout', line: 'A set of animal figurines I modelled in Blender for 3D printing, each on its own base.', tools: ['Blender', '3D printing'],
        type: 'model', still: WA + 'whale-1.webp', alt: 'The Wildabout whale figurine, arcing over its stand.',
        models: [
          { name: 'Whale', src: MD + 'whale.bin', still: WA + 'whale-1.webp', line: 'Arcing over its stand, tail up.' },
          { name: 'Jaguar', src: MD + 'jaguar.bin', still: WA + 'jaguar-1.webp', line: 'Spotted coat, tail curled round.' },
          { name: 'Polar bear', src: MD + 'polar-bear.bin', still: WA + 'polar-bear-1.webp', line: 'Walking over a slab of ice.' },
          { name: 'Gazelle', src: MD + 'gazelle.bin', still: WA + 'gazelle-1.webp', line: 'Ringed horns, standing in tufts of grass.' },
          { name: 'Ocean waves', src: MD + 'ocean-waves.bin', still: WA + 'ocean-waves-1.webp', line: 'Curling waves on a long oval stand.' }
        ],
        renders: [
          { src: WA + 'golden-goat-1.webp', caption: 'Golden goat', alt: 'Blender render: a gold goat with curled horns on a rocky base.' },
          { src: WA + 'golden-goat-2.webp', caption: 'Golden goat, another angle', alt: 'Blender render: the gold goat from another angle.' },
          { src: WA + 'whale-1.webp', caption: 'Whale', alt: 'Blender render: the grey whale arcing over its stand.' },
          { src: WA + 'whale-2.webp', caption: 'Whale, another angle', alt: 'Blender render: the whale from another angle, tail raised.' },
          { src: WA + 'jaguar-1.webp', caption: 'Jaguar', alt: 'Blender render: the spotted jaguar with its tail curled.' },
          { src: WA + 'jaguar-2.webp', caption: 'Jaguar, another angle', alt: 'Blender render: the jaguar from another angle.' },
          { src: WA + 'polar-bear-1.webp', caption: 'Polar bear', alt: 'Blender render: the polar bear on an ice slab.' },
          { src: WA + 'polar-bear-2.webp', caption: 'Polar bear, another angle', alt: 'Blender render: the polar bear from another angle.' },
          { src: WA + 'gazelle-1.webp', caption: 'Gazelle', alt: 'Blender render: the gazelle with ringed horns among grass tufts.' },
          { src: WA + 'gazelle-2.webp', caption: 'Gazelle, another angle', alt: 'Blender render: the gazelle from another angle.' }
        ] }
    ]
  },
  {
    slug: 'ui-design',
    name: 'UI design',
    object: 'tablet',
    pieces: [
      { title: '[NEEDS FROM AIYANA: app or screen set]', line: 'Three placeholder screens. Tap the phone to go to the next one.', tools: ['Figma'],
        type: 'phone', screens: [], still: PH + 'phone.svg', alt: 'Placeholder: a phone showing a blank app screen.', placeholder: true }
    ]
  },
  {
    slug: 'graphic-design',
    name: 'Graphic design',
    // Hidden until she has posters: the can and the box moved to Packaging design (Dec 2026).
    object: 'poster',
    pieces: [
      { title: '[NEEDS FROM AIYANA: poster title]', line: 'A placeholder poster. The back will show the process.', tools: ['Illustrator'],
        type: 'poster', front: '', back: '', note: 'Process image goes here.', still: PH + 'poster.svg', alt: 'Placeholder: a poster card with a large shape.', placeholder: true }
    ]
  },
  {
    slug: 'product-sketching',
    name: 'Product sketching',
    object: 'sketchbook',
    pieces: [
      { title: '[NEEDS FROM AIYANA: sketch title]', line: 'A placeholder sketchbook. Click it to open.', tools: ['Pencil'],
        type: 'sketchbook', pages: [], still: PH + 'sketchbook.svg', alt: 'Placeholder: a closed sketchbook.', placeholder: true }
    ]
  },
  {
    slug: 'video-generation',
    name: 'Video generation',
    object: 'clapper',
    pieces: [
      { title: '[NEEDS FROM AIYANA: clip title]', line: 'A placeholder clip, drawn live, on a small screen.', tools: ['[NEEDS FROM AIYANA: tools]'],
        type: 'screen', video: '', still: PH + 'screen.svg', alt: 'Placeholder: a small screen showing a looping shape.', placeholder: true }
    ]
  },
  {
    slug: 'photography',
    name: 'Photography',
    line: 'People going about their day: a fruit seller, a man on a busy street, a morning read in the park.',
    object: 'camera',
    pieces: [
      // Her own photos, sent 2026-12-30 (originals in folders /portfolio/photography).
      // Titles and lines only say what is in the picture; place and camera: [NEEDS FROM AIYANA].
      { title: 'Fruit stall', line: 'A fruit seller smiling from his blue shelves of bananas and papayas.', tools: [],
        type: 'still', ratio: '1264 / 767', still: PHOTO + 'fruit-stall.webp',
        alt: 'An older man in a cream kurta sits behind a table of bananas and papayas, in front of blue shelves of fruit.' },
      { title: 'On the street', line: 'A man stands still in a green shirt while the street rushes past behind him.', tools: [],
        type: 'still', ratio: '1264 / 751', still: PHOTO + 'street.webp',
        alt: 'An older man in a green shirt stands among parked bikes and scooters while people walk past on a busy street.' },
      { title: 'Morning read', line: 'A man reading his papers on the grass in low morning sun.', tools: [],
        type: 'still', ratio: '1600 / 1068', still: PHOTO + 'park-reading.webp',
        alt: 'A white-haired man in a white shirt sits on the grass reading papers, lit by low sun, with trees and a tower behind.' }
    ]
  }
];
})();
