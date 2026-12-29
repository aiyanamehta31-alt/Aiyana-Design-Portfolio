/* =====================================================================
   SKILLS · everything the locker and the show-and-tell stage show
   Adding work means editing only this file (and adding the files).

   THE LOCKER
   - portrait: path to the pixel portrait (assets/images/skills/portrait-pixel.png).
     Empty = the placeholder silhouette.
   - notes: the two handwritten lines inside the locker.
   - tools: the stickers on the inside of the door. `logo` is the official
     logo file in assets/images/skills/logos/ (used unaltered, only to show
     the software). Empty = a labelled placeholder sticker with the name.

   THE STAGE: one entry per skill, in "class schedule" order.
   Each piece:
     title, line (one line), tools (list)
     type: model | phone | can | box | poster | prints | sketchbook | screen
     still: an image of the piece (shown from file://, without WebGL, and in
            the gallery). alt: what that image shows.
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
window.SKILLS_LOCKER = {
  portrait: 'assets/images/skills/portrait-pixel.png?v=3',   // her headshot, 96 × 114 in 128 colours; only the wall (traced from the photo edges) is swapped for flat grey, so her skin is untouched
  title: 'Designer',
  notes: {
    about: 'a designer with a marketer’s brain.',   // her call: "two short lines, u decide" (Dec 2025)
    here: 'make brands people want to pick up.'
  },
  // Logos drawn as SVG to match each app's icon (she asked for the real logos, Dec 2026)
  tools: [
    { name: 'Photoshop', logo: 'assets/images/skills/logos/photoshop.svg' },
    { name: 'Illustrator', logo: 'assets/images/skills/logos/illustrator.svg' },
    { name: 'Figma', logo: 'assets/images/skills/logos/figma.svg' },
    { name: 'Blender', logo: 'assets/images/skills/logos/blender.svg' },
    { name: 'After Effects', logo: 'assets/images/skills/logos/after-effects.svg' }
  ]
};

(function () {
var PH = 'assets/images/skills/placeholders/';
var BR = 'assets/images/projects/branding/';
var WA = 'assets/images/skills/wildabout/';
var MD = 'assets/models/wildabout/';

window.SKILLS = [
  {
    slug: '3d-modelling',
    name: '3D modelling and animation',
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
    object: 'poster',
    pieces: [
      { title: 'Velvet Vine can', line: 'The botanical sparkling water can, with its own label from the brand book.', tools: ['[NEEDS FROM AIYANA: tools]'],
        type: 'can', label: BR + 'velvet-vine/can-label.webp', body: '#EEE8DE',
        still: BR + 'velvet-vine/vv-slide-4-packaging.webp', alt: 'Three cream Velvet Vine cans with a purple vine illustration, on marble.' },
      { title: 'KOMA takeout box', line: 'The bao brand’s black takeout box, with its green steam mark.', tools: ['[NEEDS FROM AIYANA: tools]'],
        type: 'box', front: BR + 'koma/box-front.webp', lid: BR + 'koma/box-lid.webp', body: '#141414',
        still: BR + 'koma/koma-slide-6-packaging.webp', alt: 'A black KOMA takeout box with a green steam mark and wordmark.' },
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
    object: 'camera',
    pieces: [
      { title: '[NEEDS FROM AIYANA: series title]', line: 'A stack of placeholder prints. Click to deal the next one.', tools: ['[NEEDS FROM AIYANA: camera]'],
        type: 'prints', prints: [], still: PH + 'prints.svg', alt: 'Placeholder: a small stack of photo prints.', placeholder: true }
    ]
  }
];
})();
