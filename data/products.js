export const studentDiscount = {
  percent: 15,
  code: 'STUDENT15',
  note: 'Apply this code at checkout to save on stationery.',
};

// price is in PKR. stock = units available. popularity = 0-100 (used for sorting).
const baseProducts = [ 
  // ---------- Notebooks & Journals ----------
  { id: 'p-001', name: 'A5 Dotted Hardcover Notebook', categoryId: 'notebooks', price: 585, originalPrice: 650, isDeal: true, stock: 24, popularity: 95, featured: true,
    description: '160 pages of smooth dotted paper in a sturdy hardcover. Great for notes and bullet journaling.' },
  { id: 'p-002', name: 'Spiral Sketch Notebook (80 Sheets)', categoryId: 'notebooks', price: 480, stock: 40, popularity: 80, featured: false,
    description: 'Thick sketch paper with a spiral binding that lies flat while you draw.' },
  { id: 'p-013', name: 'Weekly Planner Journal', categoryId: 'notebooks', price: 890, stock: 20, popularity: 91, featured: true,
    description: 'Undated weekly planner with goal pages, habit tracker and notes.' },
  { id: 'p-014', name: 'Bullet Journal Stencil & Ruler Set', categoryId: 'notebooks', price: 520, stock: 35, popularity: 62, featured: false,
    description: 'Stencils and a ruler for neat layouts, boxes and icons.' },
  { id: 'p-031', name: 'Green Hardcover Notebook', categoryId: 'notebooks', price: 720, stock: 22, popularity: 74, featured: false,
    description: 'Cloth-covered hardcover notebook in a calm green shade with lined pages.' },
  { id: 'p-032', name: 'Blue Aesthetic Notebook', categoryId: 'notebooks', price: 560, stock: 28, popularity: 75, featured: false,
    description: 'Soft blue notebook with a smooth cover, perfect for daily notes and class work.' },
  { id: 'p-033', name: 'Kraft Notebook Set - Pack of 3', categoryId: 'notebooks', price: 1150, stock: 18, popularity: 83, featured: false,
    description: 'Three matching kraft-cover notebooks for different subjects or projects.' },
  { id: 'p-034', name: 'Minimal White Notebook', categoryId: 'notebooks', price: 450, stock: 36, popularity: 68, featured: false,
    description: 'Clean white notebook with a simple design and 120 plain pages.' },
  { id: 'p-035', name: 'Vintage Leather Journal', categoryId: 'notebooks', price: 1450, stock: 8, popularity: 77, featured: false,
    description: 'Brown leather-look journal with a vintage feel. A lovely gift for writers.' },

  // ---------- Pens & Pencils ----------
  { id: 'p-003', name: 'Gel Pen Set - 12 Colors', categoryId: 'pens', price: 640, originalPrice: 720, isDeal: true, stock: 31, popularity: 92, featured: true,
    description: 'Smooth-writing gel pens in 12 bright colors for notes, lettering and planners.' },
  { id: 'p-004', name: 'Fine Liner Pens - Pack of 8', categoryId: 'pens', price: 540, stock: 0, popularity: 70, featured: false,
    description: 'Water-based fine liners with a 0.4 mm tip, ideal for detailed work.' },
  { id: 'p-015', name: 'Colored Pencils - 24 Shades', categoryId: 'pens', price: 690, stock: 38, popularity: 86, featured: false,
    description: 'Rich, smooth colored pencils in 24 shades for sketching and coloring.' },
  { id: 'p-016', name: 'Pastel Colored Pencils - 12 Pack', categoryId: 'pens', price: 520, stock: 25, popularity: 74, featured: false,
    description: 'Soft peach, pink and pastel pencils for gentle shading and illustrations.' },
  { id: 'p-017', name: 'HB Pencils with Erasers - Pack of 12', categoryId: 'pens', price: 280, stock: 70, popularity: 78, featured: false,
    description: 'Classic yellow HB pencils with pink erasers for school and exams.' },
  { id: 'p-018', name: 'Classic Black Ballpoint Pens - Pack of 10', categoryId: 'pens', price: 250, stock: 80, popularity: 72, featured: false,
    description: 'Reliable black ballpoint pens with a comfortable grip and smooth ink flow.' },
  { id: 'p-019', name: 'Pastel Ballpoint Pens - Set of 6', categoryId: 'pens', price: 420, stock: 45, popularity: 77, featured: false,
    description: 'Cute pastel-body pens that write smoothly. Great for notes and gifting.' },
  { id: 'p-030', name: 'Pencil Sharpeners - Set of 4', categoryId: 'pens', price: 150, stock: 120, popularity: 66, featured: false,
    description: 'Four colorful pencil sharpeners with a sharp, long-lasting blade.' },

  // ---------- Markers & Highlighters ----------
  { id: 'p-005', name: 'Dual-Tip Brush Markers - 24 Pack', categoryId: 'markers', price: 1590, originalPrice: 1850, isDeal: true, stock: 12, popularity: 88, featured: true,
    description: 'Brush and fine tips in one marker. Perfect for hand lettering and coloring.' },
  { id: 'p-006', name: 'Pastel Highlighter Set - 6 Colors', categoryId: 'markers', price: 460, stock: 50, popularity: 85, featured: false,
    description: 'Soft pastel highlighters that will not bleed through most pages.' },
  { id: 'p-020', name: 'Neon Highlighter Set - 5 Colors', categoryId: 'markers', price: 390, stock: 44, popularity: 76, featured: false,
    description: 'Bright neon highlighters in five colors to make key notes stand out.' },

  // ---------- Art & Craft ----------
  { id: 'p-011', name: 'Watercolor Paint Set - 24 Pans', categoryId: 'art-supplies', price: 1650, stock: 15, popularity: 82, featured: true,
    description: '24 vibrant watercolor pans with a travel tin and a brush.' },
  { id: 'p-012', name: 'Acrylic Paint Brushes - 12 Piece', categoryId: 'art-supplies', price: 790, stock: 22, popularity: 68, featured: false,
    description: 'Twelve brushes in different shapes and sizes for acrylic and gouache.' },
  { id: 'p-026', name: 'Blank Canvas Set - 4 Pieces', categoryId: 'art-supplies', price: 1250, stock: 16, popularity: 80, featured: false,
    description: 'Four ready-to-paint white canvases for acrylic and oil painting.' },
  { id: 'p-027', name: 'Gold Tip Paintbrush Set - 3 Piece', categoryId: 'art-supplies', price: 420, stock: 40, popularity: 71, featured: false,
    description: 'Three pointed paintbrushes with golden tips for fine detail and washes.' },
  { id: 'p-028', name: 'Artist Brush Collection - 15 Piece', categoryId: 'art-supplies', price: 980, stock: 12, popularity: 73, featured: false,
    description: 'A big collection of brushes for every painting style, with a holder cup.' },

  // ---------- Cards & Stickers ----------
  { id: 'p-007', name: 'Planner Sticker Sheets - Set of 10', categoryId: 'stickers', price: 350, stock: 60, popularity: 90, featured: true,
    description: 'Ten sheets of cute planner and journal stickers for dates, icons and decoration.' },
  { id: 'p-008', name: 'Vintage Scrapbook Sticker Pack', categoryId: 'stickers', price: 420, stock: 18, popularity: 65, featured: false,
    description: 'Vintage-style stickers for scrapbook pages and memory books.' },
  { id: 'p-009', name: 'Pastel Washi Tape - 10 Rolls', categoryId: 'stickers', price: 580, stock: 27, popularity: 87, featured: true,
    description: 'Ten rolls of pastel washi tape. Easy to tear, easy to reposition.' },
  { id: 'p-010', name: 'Kawaii Washi Tape - 5 Rolls', categoryId: 'stickers', price: 640, stock: 9, popularity: 60, featured: false,
    description: 'Cute kawaii washi tape for journals, planners and gift wrapping.' },
  { id: 'p-021', name: 'Colorful Sticky Notes Pad Set', categoryId: 'stickers', price: 320, stock: 90, popularity: 83, featured: false,
    description: 'A stack of bright sticky note pads for reminders, bookmarks and study notes.' },
  { id: 'p-022', name: 'Neon Sticky Notes - 4 Color Pack', categoryId: 'stickers', price: 260, stock: 65, popularity: 70, featured: false,
    description: 'Four bright neon sticky note pads that are easy to spot on any page.' },
  { id: 'p-023', name: 'Happy Birthday Greeting Card', categoryId: 'greeting-cards', price: 180, stock: 100, popularity: 79, featured: false,
    description: 'A cheerful birthday card with an envelope. Blank inside for your own message.' },
  { id: 'p-024', name: 'Assorted Greeting Cards - Pack of 12', categoryId: 'greeting-cards', price: 950, stock: 30, popularity: 81, featured: false,
    description: 'Twelve illustrated cards with envelopes for birthdays, thank-yous and more.' },
  { id: 'p-025', name: 'Greeting Card Variety Pack - Set of 20', categoryId: 'greeting-cards', price: 1350, stock: 14, popularity: 69, featured: false,
    description: 'Twenty assorted cards for every occasion, great to keep at home or gift.' },

  // ---------- Geometry Sets ----------
  { id: 'p-029', name: 'Geometry Box - Ruler, Protractor and Set Squares', categoryId: 'geometry', price: 590, stock: 30, popularity: 84, featured: false,
    description: 'Complete geometry box with a ruler, protractor and triangles for math class.' },
];
// New arrivals: har product mein isNew: true
const n = (id, name, categoryId, price, stock, popularity, description) => ({
  id, name, categoryId, price, stock, popularity, featured: false, isNew: true, description,
});

const newProducts = [
  // Desk Organizers
  n('p-036', 'Mesh Desk Organizer - 3 Compartments', 'desk-organizers', 1350, 14, 78, 'Metal mesh organizer with three sections for pens, notes and small supplies.'),
  n('p-037', 'Wooden Pen Stand Cup', 'desk-organizers', 520, 25, 72, 'Simple wooden cup that keeps pens, pencils and brushes within reach.'),
  n('p-038', 'Desktop File Tray - 2 Tier', 'desk-organizers', 1180, 10, 69, 'Two-level tray for A4 papers, folders and notebooks.'),
  // Paper & Files
  n('p-039', 'A4 Plastic Document Folders - Pack of 12', 'paper-files', 380, 60, 80, 'Clear snap folders to keep assignments and papers neat and dry.'),
  n('p-040', 'Ruled Notepad A4 - Pack of 3', 'paper-files', 450, 45, 74, 'Three ruled notepads with tear-off sheets for class and office use.'),
  n('p-041', 'Kraft File Folders - Set of 10', 'paper-files', 540, 30, 66, 'Sturdy kraft folders for sorting documents and projects.'),
  // Scissors & Craft Tools
  n('p-042', 'Stainless Steel Craft Scissors', 'craft-tools', 290, 50, 77, 'Sharp, comfortable scissors for paper, card and fabric.'),
  n('p-043', 'Precision Craft Knife with Spare Blades', 'craft-tools', 460, 22, 70, 'Fine-point knife for clean cuts in stencils, cards and scrapbooks.'),
  n('p-044', 'Self-Healing Cutting Mat - A4', 'craft-tools', 950, 15, 73, 'Protects your table and keeps cuts straight with printed grid lines.'),
  // Glue & Adhesives
  n('p-045', 'Glue Sticks 8g - Pack of 6', 'glue-tape', 240, 80, 76, 'Clean, quick-drying glue sticks for paper and card.'),
  n('p-046', 'Double-Sided Tape - Set of 3', 'glue-tape', 280, 55, 68, 'Strong double-sided tape for scrapbooks, cards and gift wrapping.'),
  n('p-047', 'Clear Craft Glue 100ml', 'glue-tape', 210, 40, 71, 'Transparent glue that dries clear. Good for paper, foam and light decorations.'),
  // Planners & Calendars
  n('p-048', 'Monthly Wall Calendar 2027', 'planners', 690, 35, 85, 'Large monthly squares with room to write plans and reminders.'),
  n('p-049', 'Undated Desk Planner Pad', 'planners', 520, 28, 79, 'Tear-off weekly planner pad that starts whenever you do.'),
  n('p-050', 'Daily To-Do Notepad - Set of 3', 'planners', 410, 42, 72, 'Three checklist notepads for daily tasks and priorities.'),
  // Gift Wrap & Packaging
  n('p-051', 'Kraft Wrapping Paper Roll', 'gift-wrap', 480, 33, 67, 'Plain kraft paper roll for gifts. Decorate with stamps, markers or washi tape.'),
  n('p-052', 'Kraft Gift Boxes with Lids - Set of 5', 'gift-boxes', 890, 18, 70, 'Five nesting gift boxes with lids for presents of all sizes.'),
  n('p-053', 'Satin Ribbon Spools - Set of 6', 'ribbons', 350, 48, 65, 'Six colorful ribbon rolls for gifts, cards and crafts.'),
  // Lettering & Calligraphy
  n('p-054', 'Brush Pen Lettering Starter Set', 'calligraphy', 980, 20, 82, 'Brush pens in different tip sizes to start hand lettering.'),
  n('p-055', 'Calligraphy Practice Pad', 'calligraphy', 360, 40, 69, 'Guide-lined pad to practice strokes, letters and words.'),
  n('p-056', 'Water Brush Pens - Set of 3', 'calligraphy', 640, 24, 66, 'Refillable water brushes for watercolor lettering and soft blending.'),
  // Pencil Cases & Pouches
  n('p-057', 'Zip Pencil Case - Large', 'bags-cases', 520, 38, 81, 'Roomy zip case that holds pens, pencils, a ruler and more.'),
  n('p-058', 'Canvas Pouch Set - 2 Pieces', 'bags-cases', 690, 20, 72, 'Two canvas pouches for stationery, cables or art supplies.'),
  n('p-059', 'Transparent Exam Pouch', 'bags-cases', 240, 60, 64, 'Clear zip pouch that lets you carry exam essentials neatly.'),
  { id: 'p-060', name: 'Gift Wrapping & Ribbon Add-On', categoryId: 'gift-wrap', price: 180, stock: 100, popularity: 70, featured: false, description: 'Gift-ready wrapping with a ribbon for your selected stationery items.' },
  // Books & Study Registers
  n('p-061', 'Classic Hardcover Study Register - 200 Pages', 'books', 650, 32, 80, 'Durable hardcover register for class notes, assignments and daily study.'),
  n('p-062', 'Aesthetic Reading Journal', 'books', 780, 24, 76, 'A dedicated reading journal with space for book notes, ratings and favourite quotes.'),
  n('p-063', 'Subject Notes Register - Pack of 3', 'books', 990, 26, 79, 'Three subject registers to keep lecture notes and revision organised.'),
  n('p-064', 'Black Ink Pen & Wooden Ruler Set', 'geometry', 320, 38, 74, 'A simple drawing and measurement set for notes, diagrams and geometry work.'),
  // Dedicated painting-brush products for the Brush Collection kits
  n('p-065', 'Round Watercolor Brush - Set of 3', 'art-supplies', 540, 30, 78, 'Three round watercolor brushes in small, medium and large sizes for washes and controlled strokes.'),
  n('p-066', 'Flat Paint Brushes - Set of 4', 'art-supplies', 620, 26, 76, 'Four flat-head brushes for broad strokes, backgrounds and clean edges.'),
  n('p-067', 'Fine Detail Artist Brushes - Set of 5', 'art-supplies', 490, 34, 75, 'Five fine detail brushes for outlines, miniature work and precise finishing.'),
  // Calligraphy-specific tools (not ordinary school pens or pencils)
  n('p-068', 'Pointed Nib Calligraphy Set', 'calligraphy', 1250, 18, 88, 'A metal nib holder with assorted pointed nibs for copperplate, modern lettering and fine calligraphy strokes.'),
  n('p-069', 'Calligraphy Ink Bottle - Deep Black', 'calligraphy', 590, 22, 81, 'Smooth-flowing black drawing ink made for dip-pen calligraphy and lettering practice.'),
  n('p-070', 'Broad Edge Calligraphy Marker Set', 'calligraphy', 890, 20, 84, 'A set of broad-edge chisel-tip markers for gothic, italic and decorative calligraphy styles.'),
  n('p-071', 'Calligraphy Practice Workbook', 'calligraphy', 750, 25, 79, 'A structured lettering workbook with stroke guides, alphabet drills and spacing practice.'),
  n('p-072', 'Angled Calligraphy Brush Set', 'art-supplies', 780, 24, 82, 'Fine pointed and angled artist brushes for controlled lettering, ink details and decorative flourishes.'),
  n('p-073', 'Fan & Wash Paint Brush Set', 'art-supplies', 680, 26, 77, 'A collection of fan and wash brushes for textured strokes, blending and broad painting effects.'),

];

export const products = [...baseProducts, ...newProducts];

export function getDailyDeals(limit = 6) {
  return products.filter((p) => p.isDeal).slice(0, limit);
}

export function getPopularProducts(limit = 8) {
  return [...products].sort((a, b) => b.popularity - a.popularity).slice(0, limit);
}

export function getNewArrivals(limit = 8) {
  return products.filter((p) => p.isNew).slice(0, limit);
}
export function getProduct(id) {
  return products.find((p) => p.id === id) || null;
}

export function getFeaturedProducts(limit = 6) {
  return products.filter((p) => p.featured).slice(0, limit);
}
