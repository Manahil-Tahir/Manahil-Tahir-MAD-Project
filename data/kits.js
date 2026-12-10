import { getProduct } from './products';

const rawKits = [
  {
    id: 'k-001', imageId: 'img-k-001', name: 'Beginner Journaling Kit', level: 'Beginner',
    description: 'Everything to start a journal: a dotted notebook, gel pens, stickers, washi tape and a stencil set.',
    items: [
      { productId: 'p-001', quantity: 1 }, { productId: 'p-003', quantity: 1 }, { productId: 'p-007', quantity: 2 },
      { productId: 'p-009', quantity: 1 }, { productId: 'p-014', quantity: 1 },
    ],
  },
  {
    id: 'k-002', imageId: 'img-k-002', name: 'Scrapbooking Starter Kit', level: 'Beginner',
    description: 'Sketchbook pages, vintage and planner stickers and two washi tapes for your first scrapbook.',
    items: [
      { productId: 'p-002', quantity: 1 }, { productId: 'p-008', quantity: 2 }, { productId: 'p-009', quantity: 2 },
      { productId: 'p-010', quantity: 1 }, { productId: 'p-007', quantity: 1 }, { productId: 'p-003', quantity: 1 },
    ],
  },
  {
    id: 'k-003', imageId: 'img-k-003', name: 'Calligraphy Practice Kit', level: 'Intermediate',
    description: 'A complete calligraphy set with pointed nibs, black calligraphy ink, broad-edge lettering markers, brush lettering pens and a guided workbook.',
    items: [
      { productId: 'p-068', quantity: 1 }, { productId: 'p-069', quantity: 1 },
      { productId: 'p-070', quantity: 1 }, { productId: 'p-054', quantity: 1 },
      { productId: 'p-071', quantity: 1 },
    ],
  },
  {
    id: 'k-004', imageId: 'img-k-004', name: 'Birthday Card-Making Kit', level: 'Beginner',
    description: 'Paper, highlighters, stickers, washi tape and a gel pen to make birthday cards at home.',
    items: [
      { productId: 'p-002', quantity: 1 }, { productId: 'p-006', quantity: 1 }, { productId: 'p-007', quantity: 2 },
      { productId: 'p-010', quantity: 1 }, { productId: 'p-003', quantity: 1 },
    ],
  },
  {
    id: 'k-005', imageId: 'img-k-005', name: 'Aesthetic Study Planner Kit', level: 'Beginner',
    description: 'A weekly planner with highlighters, stickers, washi tape and a gel pen for a colour-coded study plan.',
    items: [
      { productId: 'p-013', quantity: 1 }, { productId: 'p-006', quantity: 1 }, { productId: 'p-007', quantity: 2 },
      { productId: 'p-009', quantity: 1 }, { productId: 'p-003', quantity: 1 },
    ],
  },
  {
    id: 'k-006', imageId: 'img-k-006', name: 'Personalized Stationery Bundle', level: 'All levels',
    description: 'A notebook, pens, highlighters, stickers, washi tape and a stencil set to build your own stationery set.',
    items: [
      { productId: 'p-001', quantity: 1 }, { productId: 'p-003', quantity: 1 }, { productId: 'p-006', quantity: 1 },
      { productId: 'p-007', quantity: 1 }, { productId: 'p-009', quantity: 1 }, { productId: 'p-014', quantity: 1 },
    ],
  },
  {
    id: 'k-007', imageId: 'img-k-007', name: 'Modern Calligraphy Essentials Kit', level: 'Beginner',
    description: 'A modern lettering bundle containing calligraphy nibs, ink, broad-edge markers, brush pens and a workbook for practising alphabets and flourishes.',
    items: [
      { productId: 'p-068', quantity: 1 }, { productId: 'p-069', quantity: 1 },
      { productId: 'p-070', quantity: 1 }, { productId: 'p-071', quantity: 1 },
      { productId: 'p-056', quantity: 1 },
    ],
  },
  {
    id: 'k-008', imageId: 'img-k-008', name: 'Artist Paint Brush Collection', level: 'All levels',
    description: 'A brush-only collection for painting practice: round watercolor brushes, flat brushes, fine detail brushes, a mixed artist brush collection and pointed gold-tip brushes.',
    items: [
      { productId: 'p-065', quantity: 1 }, { productId: 'p-066', quantity: 1 },
      { productId: 'p-067', quantity: 1 }, { productId: 'p-072', quantity: 1 },
      { productId: 'p-073', quantity: 1 },
    ],
  },
];

// price and itemsCount are always calculated from the real products (no duplicated prices).
export const kits = rawKits.map((k) => ({
  ...k,
  itemsCount: k.items.reduce((s, i) => s + i.quantity, 0),
  price: k.items.reduce((s, i) => {
    const p = getProduct(i.productId);
    return s + (p ? p.price * i.quantity : 0);
  }, 0),
}));

export function getKit(id) {
  return kits.find((k) => k.id === id) || null;
}

export function getKitAvailability(kit) {
  const shortages = [];
  kit.items.forEach(({ productId, quantity }) => {
    const p = getProduct(productId);
    if (!p) shortages.push({ productId, name: productId, needed: quantity, available: 0 });
    else if (p.stock < quantity) shortages.push({ productId, name: p.name, needed: quantity, available: p.stock });
  });
  return { available: shortages.length === 0, shortages };
}
