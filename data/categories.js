export const categories = [
  { id: 'notebooks', name: 'Notebooks & Journals', icon: 'book-outline' },
  { id: 'books', name: 'Books & Study Registers', icon: 'library-outline' },
  { id: 'pens', name: 'Pens & Pencils', icon: 'create-outline' },
  { id: 'markers', name: 'Markers & Highlighters', icon: 'brush-outline' },
  { id: 'art-supplies', name: 'Art & Craft', icon: 'color-palette-outline' },
  { id: 'stickers', name: 'Cards & Stickers', icon: 'happy-outline' },
  { id: 'geometry', name: 'Geometry Sets', icon: 'shapes-outline' },
  // ----- new -----
  { id: 'desk-organizers', name: 'Desk Organizers', icon: 'file-tray-full-outline' },
  { id: 'paper-files', name: 'Paper & Files', icon: 'documents-outline' },
  { id: 'craft-tools', name: 'Scissors & Craft Tools', icon: 'cut-outline' },
  { id: 'glue-tape', name: 'Glue & Adhesives', icon: 'attach-outline' },
  { id: 'planners', name: 'Planners & Calendars', icon: 'calendar-outline' },
  { id: 'gift-boxes', name: 'Gift Boxes', icon: 'gift-outline' },
  { id: 'greeting-cards', name: 'Greeting Cards', icon: 'mail-open-outline' },
  { id: 'gift-wrap', name: 'Gift Wrap', icon: 'gift-outline' },
  { id: 'ribbons', name: 'Ribbons & Bows', icon: 'ribbon-outline' },
  { id: 'calligraphy', name: 'Lettering & Calligraphy', icon: 'pencil-outline' },
  { id: 'bags-cases', name: 'Pencil Cases & Pouches', icon: 'briefcase-outline' },
];

// Home screen par (3 ke grid mein, is order mein)
export const homeCategoryIds = [
  'notebooks',
  'pens',
  'markers',
  'art-supplies',
  'stickers',
  'geometry',
  'desk-organizers',
  'planners',
  'craft-tools',
];

export function getCategory(id) {
  return categories.find((c) => c.id === id) || null;
}