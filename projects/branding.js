/* =====================================================================
   CASE STUDY DATA · Branding
   Five brand identities on one long scroll (js/worlds/brands.js,
   2026-12-29, after her Behance reference): for each brand a planning
   paper, the finished work as a grid, and a strip of more work sliding
   sideways. The brands are listed at the side to jump between them.
   Each brand comes from its file in projects/branding/<brand>.js.
   #project/branding/<brand> opens the scroll at that brand.
   (Earlier: a bookshelf with a page per brand, Dec 2026; before that
   js/worlds/journey.js and js/worlds/branding.js.)

   ADDING OR REORDERING A BRAND
   1. Put the brand's original images in content/branding/<brand>/.
   2. Make web copies: node tools/brand-images.mjs <brand>
      (WebP, max 2400px, into assets/images/projects/branding/<brand>/).
      Logo crops go in tools/brand-crops/<brand>.json first.
   3. Copy projects/branding/velvet-vine.js to projects/branding/<brand>.js
      and fill it in (keywords and colours go on the planning paper; the
      gallery is the grid; logo explorations and extra book pages slide in
      the strip). Add its paper pen colours to PAPER in js/worlds/brands.js.
   4. Add the brand's slug to `brands` below, in order.
   ===================================================================== */
window.CASE_STUDIES = window.CASE_STUDIES || {};
window.CASE_STUDIES['branding'] = {
  slug: 'branding',
  title: 'Branding',
  world: 'brands',
  images: 'assets/images/projects/branding/',

  cover: {
    line: 'Five identities, five worlds.'
  },

  intro: 'Five brands, each built from a blank page: a sparkling water, a streetwear label, a bao bar, a trail running club and a toy brand. For each one: the planning notes, then the finished work.',   // DRAFT
  tags: ['Brand identity', 'Logo design', 'Packaging', 'Art direction'],
  facts: [
    { label: 'Brands', value: 'Velvet Vine, STATIC., KOMA, Meridian, Pebble & Co.' },
    { label: 'Year', value: '2025' },
    { label: 'Context', value: 'Self-initiated and solo: every brand, start to finish, is mine' }
  ],

  brands: ['velvet-vine', 'static', 'koma', 'meridian', 'pebble-and-co'],

  next: { slug: 'maggi', title: 'Maggi' }
};
