import { getProduct } from './products';

export const tutorialCategories = [
  { id: 'planning', name: 'Planning' },
  { id: 'paper-craft', name: 'Paper Crafts' },
  { id: 'journaling', name: 'Journaling' },
  { id: 'decor-gifts', name: 'Decor & Gifts' },
];

export const tutorialLevels = ['Beginner', 'Intermediate'];

// materials: { productId, quantity } = sold in the Craftora store (must exist in data/products.js)
//            { name, quantity, note } = household item, not sold in the store
export const tutorials = [
  {
    id: 't-001', imageId: 'img-t-001', title: 'Aesthetic Study Planner', level: 'Beginner', durationMin: 40, categoryId: 'planning',
    description: 'Turn a plain weekly planner into a colour-coded study system for exams and deadlines.',
    materials: [
      { productId: 'p-013', quantity: 1 }, { productId: 'p-006', quantity: 1 }, { productId: 'p-007', quantity: 2 },
      { productId: 'p-009', quantity: 1 }, { productId: 'p-003', quantity: 1 },
    ],
    steps: [
      'Open your weekly planner and write your subjects and exam dates on the first page.',
      'Pick one pastel highlighter colour for each subject and colour-code the list.',
      'Stick a strip of washi tape across the top of each weekly spread to mark the week.',
      'Add planner stickers for deadlines, breaks and habit check-ins.',
      'Write your daily goals with the gel pen and tick them off as you finish.',
    ],
    relatedProductIds: ['p-014', 'p-001'],
  },
  {
    id: 't-002', imageId: 'img-t-002', title: 'Scrapbook Page', level: 'Beginner', durationMin: 45, categoryId: 'paper-craft',
    description: 'Plan and decorate a memory page with photos, stickers and washi tape.',
    materials: [
      { productId: 'p-002', quantity: 1 }, { productId: 'p-008', quantity: 1 }, { productId: 'p-009', quantity: 1 },
      { productId: 'p-007', quantity: 1 }, { productId: 'p-003', quantity: 1 },
      { name: 'Scissors', quantity: 1, note: 'Household item - not sold in Craftora' },
      { name: 'Glue stick', quantity: 1, note: 'Household item - not sold in Craftora' },
      { name: 'Printed photos', quantity: 2, note: 'Your own photos' },
    ],
    steps: [
      'Choose two or three photos and arrange them on a sketchbook page before sticking anything.',
      'Glue the photos down, leaving space around them for decoration.',
      'Frame the photos with strips of washi tape at the corners.',
      'Layer vintage stickers and planner stickers around the photos.',
      'Write a short caption and the date with the gel pen.',
    ],
    relatedProductIds: ['p-010', 'p-006'],
  },
  {
    id: 't-003', imageId: 'img-t-003', title: 'Handmade Birthday Card', level: 'Beginner', durationMin: 30, categoryId: 'paper-craft',
    description: 'Make a colourful birthday card from a single sheet of sketchbook paper.',
    materials: [
      { productId: 'p-002', quantity: 1 }, { productId: 'p-006', quantity: 1 }, { productId: 'p-010', quantity: 1 },
      { productId: 'p-007', quantity: 1 }, { productId: 'p-003', quantity: 1 },
      { name: 'Scissors', quantity: 1, note: 'Household item - not sold in Craftora' },
    ],
    steps: [
      'Cut a sheet from the sketchbook and fold it in half to make the card.',
      'Draw "Happy Birthday" in large letters on the front with the gel pen.',
      'Colour the letters and add shapes with the pastel highlighters.',
      'Decorate the edges with washi tape and a few stickers.',
      'Write your message inside and sign it.',
    ],
    relatedProductIds: ['p-005', 'p-009'],
  },
  {
    id: 't-004', imageId: 'img-t-004', title: 'DIY Gift Wrapping', level: 'Beginner', durationMin: 25, categoryId: 'decor-gifts',
    description: 'Give any gift a handmade look using washi tape patterns and stickers.',
    materials: [
      { productId: 'p-009', quantity: 2 }, { productId: 'p-010', quantity: 1 }, { productId: 'p-007', quantity: 1 },
      { productId: 'p-003', quantity: 1 },
      { name: 'Plain wrapping paper', quantity: 1, note: 'Household item - not sold in Craftora' },
      { name: 'Scissors', quantity: 1, note: 'Household item - not sold in Craftora' },
    ],
    steps: [
      'Wrap the gift neatly in plain paper and fold the edges flat.',
      'Seal the seams with a line of washi tape.',
      'Make a pattern with crossing strips of the second washi tape.',
      'Add a sticker in the centre as a seal.',
      'Write the recipient name on the sticker with the gel pen.',
    ],
    relatedProductIds: ['p-008', 'p-006'],
  },
  {
    id: 't-005', imageId: 'img-t-005', title: 'Creative Journaling', level: 'Intermediate', durationMin: 50, categoryId: 'journaling',
    description: 'Design neat journal spreads with stencils, fine lines and decorative stickers.',
    materials: [
      { productId: 'p-001', quantity: 1 }, { productId: 'p-014', quantity: 1 }, { productId: 'p-003', quantity: 1 },
      { productId: 'p-004', quantity: 1 }, { productId: 'p-007', quantity: 1 },
    ],
    steps: [
      'Open a fresh page of the dotted notebook and sketch your layout lightly in pencil.',
      'Use the stencil and ruler to draw boxes, headers and icons.',
      'Go over the outlines with the fine liner for crisp lines.',
      'Colour headings and boxes with the gel pens.',
      'Finish with a few stickers and write your entry.',
    ],
    relatedProductIds: ['p-013', 'p-009'],
  },
  {
    id: 't-006', imageId: 'img-t-006', title: 'Washi Tape Notebook Decoration', level: 'Beginner', durationMin: 20, categoryId: 'journaling',
    description: 'Give a plain notebook cover a patterned makeover with washi tape.',
    materials: [
      { productId: 'p-001', quantity: 1 }, { productId: 'p-009', quantity: 2 }, { productId: 'p-010', quantity: 1 },
      { productId: 'p-007', quantity: 1 },
      { name: 'Scissors', quantity: 1, note: 'Household item - not sold in Craftora' },
    ],
    steps: [
      'Clean the notebook cover so the tape sticks well.',
      'Lay down parallel strips of the first washi tape across the cover.',
      'Cross them with strips of the second tape to build a pattern.',
      'Trim the edges neatly with scissors.',
      'Add a sticker label in the centre for your name or subject.',
    ],
    relatedProductIds: ['p-003', 'p-006'],
  },
  {
    id: 't-007', imageId: 'img-t-007', title: 'Handmade Greeting Cards', level: 'Intermediate', durationMin: 35, categoryId: 'paper-craft',
    description: 'Practise brush lettering and turn it into a set of greeting cards.',
    materials: [
      { productId: 'p-005', quantity: 1 }, { productId: 'p-002', quantity: 1 }, { productId: 'p-003', quantity: 1 },
      { productId: 'p-006', quantity: 1 },
      { productId: 'p-099', name: 'Gold gel pen', quantity: 1 },
    ],
    steps: [
      'Practise your greeting word on a spare sketchbook page with the brush marker.',
      'Cut and fold sketchbook sheets into card blanks.',
      'Letter the greeting on the front, pressing harder on downstrokes.',
      'Add a soft pastel highlighter shadow behind the letters.',
      'Write a personal message inside with the gel pen.',
    ],
    relatedProductIds: ['p-008', 'p-010'],
  },
  {
    id: 't-008', imageId: 'img-t-008', title: 'Personalized Gift Tags', level: 'Beginner', durationMin: 20, categoryId: 'decor-gifts',
    description: 'Create small custom tags that make any present feel personal.',
    materials: [
      { productId: 'p-002', quantity: 1 }, { productId: 'p-003', quantity: 1 }, { productId: 'p-007', quantity: 2 },
      { productId: 'p-010', quantity: 1 },
      { name: 'Scissors', quantity: 1, note: 'Household item - not sold in Craftora' },
      { name: 'String or ribbon', quantity: 1, note: 'Household item - not sold in Craftora' },
    ],
    steps: [
      'Cut small rectangles from the sketchbook and trim the corners.',
      'Decorate the top edge of each tag with washi tape.',
      'Stick a small sticker in the corner.',
      'Write the name or a short message with the gel pen.',
      'Punch a hole, thread the string and tie the tag to the gift.',
    ],
    relatedProductIds: ['p-009', 'p-006'],
  },
];

export function getTutorial(id) {
  return tutorials.find((t) => t.id === id) || null;
}

// Joins each material with the real product (single product database).
// kind: 'product' | 'missing' (product id not in the store) | 'external' (household item)
export function resolveMaterials(tutorial) {
  return tutorial.materials.map((m) => {
    if (!m.productId) return { kind: 'external', name: m.name, quantity: m.quantity, note: m.note || 'Household item' };
    const product = getProduct(m.productId);
    if (!product) return { kind: 'missing', productId: m.productId, name: m.name || 'Unknown material', quantity: m.quantity };
    return { kind: 'product', product, quantity: m.quantity };
  });
}

export function getTutorialCost(tutorial) {
  let total = 0;
  let priced = 0;
  resolveMaterials(tutorial).forEach((m) => {
    if (m.kind === 'product') {
      total += m.product.price * m.quantity;
      priced += 1;
    }
  });
  return { total, pricedCount: priced, unpricedCount: tutorial.materials.length - priced };
}
