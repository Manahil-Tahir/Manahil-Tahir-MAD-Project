// Photos come from the verified Unsplash registry (data/imageAssets.js).
// categoryMatch: a word searched in category names, so the Shop Now button opens that category.
// null = open the full store.
export const promoSlides = [
  {
    id: 'promo-campus',
    tag: 'BACK TO CAMPUS',
    title: 'Up to 25% off notebooks & pens',
    subtitle: 'Fresh supplies for the new term',
    imageId: 'img-p-001',
    categoryMatch: 'notebook',
  },
  {
    id: 'promo-essentials',
    tag: 'CREATIVE ESSENTIALS',
    title: 'Everything you need to create',
    subtitle: 'Pens, paper and more in one place',
    imageId: 'img-p-003',
    categoryMatch: null,
  },
  {
    id: 'promo-art',
    tag: 'ART & CRAFT',
    title: 'Bring your ideas to life',
    subtitle: 'Paints, brushes and sketchbooks',
    imageId: 'img-p-011',
    categoryMatch: 'art',
  },
  {
    id: 'promo-favorites',
    tag: 'STATIONERY FAVORITES',
    title: 'Discover your everyday essentials',
    subtitle: 'Our most-loved picks',
    imageId: 'img-p-007',
    categoryMatch: null,
  },
  {
    id: 'promo-new',
    tag: 'NEW ARRIVALS',
    title: 'Find your next creative favorite',
    subtitle: 'Markers, tapes and journals',
    imageId: 'img-p-005',
    categoryMatch: null,
  },
];
