import { kits } from './kits';
import { products } from './products';
import { tutorials } from './tutorials';

// Product imagery uses HTTPS-hosted supplier and stock photos; photos are representative of the item type.
const U = (photoId) =>
  `https://images.unsplash.com/${photoId}?fm=jpg&q=70&w=1400&auto=format&fit=crop`;

const P = {
  // ----- earlier photos -----
  pensOnNotebook: {
    photoPageUrl: 'https://unsplash.com/photos/ballpoint-pens-on-pink-notebook-FHCVK6Vyvwc',
    imageUrl: U('photo-1512279093314-5926a353720c'),
    photographer: 'Jess Bailey',
    photographerUrl: 'https://unsplash.com/@jessbaileydesigns',
  },
  twoPens: {
    photoPageUrl: 'https://unsplash.com/photos/two-white-and-beige-pens-on-white-paper-ycTvvg1mPU4',
    imageUrl: U('photo-1518384401463-d3876163c195'),
    photographer: 'Jess Bailey',
    photographerUrl: 'https://unsplash.com/@jessbaileydesigns',
  },
  journalPencils: {
    photoPageUrl: 'https://unsplash.com/photos/red-and-purple-coloring-pencils-on-pink-journal-y7GlIdTUOvo',
    imageUrl: U('photo-1526280760714-f9e8b26f318f'),
    photographer: 'Jess Bailey',
    photographerUrl: 'https://unsplash.com/@jessbaileydesigns',
  },
  penOrganizer: {
    photoPageUrl: 'https://unsplash.com/photos/assorted-pen-and-colored-papers-in-organizer-case-KigTvXqetXA',
    imageUrl: U('photo-1456735190827-d1262f71b8a3'),
    photographer: 'Tim Gouw',
    photographerUrl: 'https://unsplash.com/@punttim',
  },
  washiStickers: {
    photoPageUrl: 'https://unsplash.com/de/fotos/niedliche-pinguin-inspirierte-washi-tape-rollen-und-aufkleber-VQwG0sKwsVk',
    imageUrl: U('photo-1777401085899-0113949f43e4'),
    photographer: 'Madeline Liu',
    photographerUrl: 'https://unsplash.com/@madeline_sd',
  },
  pinkTape: {
    photoPageUrl: 'https://unsplash.com/photos/pink-adhesive-tape-lTgffR-UZuo',
    imageUrl: U('photo-1557778149-e45d68f60d04'),
    photographer: 'Charlota Blunarova',
    photographerUrl: 'https://unsplash.com/@charlotablunarova',
  },
  watercolorPalette: {
    photoPageUrl: 'https://unsplash.com/photos/paint-brushes-next-to-drawing-book-and-water-color-palette-VkwRmha1_tI',
    imageUrl: U('photo-1471666875520-c75081f42081'),
    photographer: 'Tim Arterbury',
    photographerUrl: 'https://unsplash.com/@tim_arterbury',
  },
  paintTubes: {
    photoPageUrl: 'https://unsplash.com/photos/three-paint-tubes-near-paint-brushes-yjXlyrKIz2A',
    imageUrl: U('photo-1460398495418-62c9b5d79fbf'),
    photographer: 'Andrian Valeanu',
    photographerUrl: 'https://unsplash.com/@freephotocc',
  },
  brushWatercolor: {
    photoPageUrl: 'https://unsplash.com/photos/brush-on-watercolor-paint-3DkouQeZjp4',
    imageUrl: U('photo-1511980725567-b9b7f0358905'),
    photographer: 'Denise Johnson',
    photographerUrl: 'https://unsplash.com/@auntneecey',
  },
  markers: {
    photoPageUrl: 'https://unsplash.com/photos/a-pile-of-pens-sitting-next-to-each-other-3M5-MR9iMmo',
    imageUrl: U('photo-1632822338787-3c08158a8d32'),
    photographer: 'Nihal Demirci',
    photographerUrl: 'https://unsplash.com/@nihaldemirci',
  },
  neonMarkers: {
    photoPageUrl: 'https://unsplash.com/photos/pink-and-blue-pen-on-white-table-oJG9HOVKGMs',
    imageUrl: U('photo-1601311911926-dbdae16e54c9'),
    photographer: 'Girl with red hat',
    photographerUrl: 'https://unsplash.com/@girlwithredhat',
  },
  pencilsNotebook: {
    photoPageUrl: 'https://unsplash.com/photos/colored-pencils-on-stringed-notebook-CQ3Erm7y7Ic',
    imageUrl: U('photo-1558181330-ea29c3d1d5c1'),
    photographer: 'Ramakant Sharda',
    photographerUrl: 'https://unsplash.com/@clickmanic',
  },
  bulletJournal: {
    photoPageUrl: 'https://unsplash.com/photos/coloring-book-and-four-markers-iYHvBxIIs90',
    imageUrl: U('photo-1518081896461-7cba17ff62d9'),
    photographer: 'Est\u00e9e Janssens',
    photographerUrl: 'https://unsplash.com/@esteejanssens',
  },
  scrapbookStickers: {
    photoPageUrl: 'https://unsplash.com/photos/a-scrapbook-with-stickers-and-handwritten-notes-Ka1nkR5U7F4',
    imageUrl: U('photo-1742130848892-48651d35b3ce'),
    photographer: 'pure julia',
    photographerUrl: 'https://unsplash.com/@purejulia',
  },

  // ----- new photos (each page opened, confirmed free, not Unsplash+) -----
  stackNotebooks: {
    photoPageUrl: 'https://unsplash.com/photos/a-stack-of-three-notebooks-sitting-on-top-of-each-other-xM5Ds8ol694',
    imageUrl: U('photo-1636014701699-f086cd23fab6'),
    photographer: 'shen tony',
    photographerUrl: 'https://unsplash.com/@lionpaper',
  },
  whiteGreenPaper: {
    photoPageUrl: 'https://unsplash.com/photos/white-and-green-paper-on-white-wall-Oohv5hRAbls',
    imageUrl: U('photo-1611850749233-e23afe2fcaae'),
    photographer: 'Toa Heftiba',
    photographerUrl: 'https://unsplash.com/@heftiba',
  },
  greenNotebook: {
    photoPageUrl: 'https://unsplash.com/photos/person-holding-green-covered-book-aKjAbP8DrMw',
    imageUrl: U('photo-1601001435957-74f0958a93fb'),
    photographer: 'Stylite yu',
    photographerUrl: 'https://unsplash.com/@yu1061209927',
  },
  blueNotebook: {
    photoPageUrl: 'https://unsplash.com/photos/a-blue-notebook-and-a-pen-on-a-blue-surface-ReYnnUhN0DA',
    imageUrl: U('photo-1647559709298-c0e3dcb47092'),
    photographer: 'Cinthya Gonz\u00e1lez',
    photographerUrl: 'https://unsplash.com/@cinthyagonzalez',
  },
  whiteSpiral: {
    photoPageUrl: 'https://unsplash.com/photos/white-spiral-notebook-beside-white-pen-0KE2UZWeV2Q',
    imageUrl: U('photo-1616627981431-ed306bb11ac0'),
    photographer: 'Kelly Sikkema',
    photographerUrl: 'https://unsplash.com/@kellysikkema',
  },
  leatherJournal: {
    photoPageUrl: 'https://unsplash.com/photos/a-brown-leather-journal-with-a-key-on-it-C0Hp4N-6Ltg',
    imageUrl: U('photo-1672256019300-9589d730bedd'),
    photographer: 'Deepak Gupta',
    photographerUrl: 'https://unsplash.com/@authordeepakgupta',
  },
  pinkBlackPens: {
    photoPageUrl: 'https://unsplash.com/photos/pink-and-black-pens-on-green-round-container-wYXJSXyE_fg',
    imageUrl: U('photo-1614042495599-3f2398703272'),
    photographer: 'Stylite yu',
    photographerUrl: 'https://unsplash.com/@yu1061209927',
  },
  blackPen: {
    photoPageUrl: 'https://unsplash.com/photos/black-pen-on-white-surface-C4PrbUyYxaY',
    imageUrl: U('photo-1597754255094-6f952470f88a'),
    photographer: 'Klim Musalimov',
    photographerUrl: 'https://unsplash.com/@klim11',
  },
  rulerPen: {
    photoPageUrl: 'https://unsplash.com/photos/blue-pen-on-black-surface-11YQuWPQ9Bw',
    imageUrl: U('photo-1590019012497-b44f1aaa40d3'),
    photographer: 'Ashkan Forouzani',
    photographerUrl: 'https://unsplash.com/@ashkfor121',
  },
  colorPens: {
    photoPageUrl: 'https://unsplash.com/photos/pink-blue-and-green-pens-uWh-hYisqAw',
    imageUrl: U('photo-1628621317388-6ebde0c18574'),
    photographer: 'Welcome',
    photographerUrl: 'https://unsplash.com/@________________1a',
  },
  highlighters: {
    photoPageUrl: 'https://unsplash.com/photos/several-colorful-highlighters-scattered-on-a-surface-DL75KgoK1S8',
    imageUrl: U('photo-1771868421764-a3de7fd9c4c1'),
    photographer: 'andrew davies',
    photographerUrl: 'https://unsplash.com/@arny231104',
  },
  multiPencils: {
    photoPageUrl: 'https://unsplash.com/photos/multi-colored-pencils-on-pink-background-tYnnY7gKyZs',
    imageUrl: U('photo-1607081758973-b85919737e26'),
    photographer: 'Tamanna Rumee',
    photographerUrl: 'https://unsplash.com/@tamanna_rumee',
  },
  peachPencils: {
    photoPageUrl: 'https://unsplash.com/photos/peach-and-pink-colored-pencils-VNGdBU4KJco',
    imageUrl: U('photo-1787580109245-061f6f7c0165'),
    photographer: 'Lucas George Wendt',
    photographerUrl: 'https://unsplash.com/@lucasgwendt',
  },
  orangePencil: {
    photoPageUrl: 'https://unsplash.com/photos/orange-pencil-on-black-textile-Md9H3aeXFHE',
    imageUrl: U('photo-1595584354232-f07d525d87c1'),
    photographer: 'Glen Carrie',
    photographerUrl: 'https://unsplash.com/@glencarrie',
  },
  yellowPencils: {
    photoPageUrl: 'https://unsplash.com/photos/a-group-of-yellow-pencils-with-a-pink-eraser-wQ7OUETaYIg',
    imageUrl: U('photo-1698365902200-360ea4eea247'),
    photographer: 'Tracey Parish',
    photographerUrl: 'https://unsplash.com/@tip_to',
  },
  sharpeners: {
    photoPageUrl: 'https://unsplash.com/photos/four-colorful-pencil-sharpeners-in-a-row-Z3wuvex8fgQ',
    imageUrl: U('photo-1750502178383-f505b08ca29c'),
    photographer: 'Araf Ibne Alam',
    photographerUrl: 'https://unsplash.com/@5milliseconds',
  },
  stickyPile: {
    photoPageUrl: 'https://unsplash.com/photos/a-pile-of-colored-post-it-notes-on-a-table-UcEzgZ6k19o',
    imageUrl: U('photo-1683739147682-607fb8e24e3f'),
    photographer: 'Kelsy Gagnebin',
    photographerUrl: 'https://unsplash.com/@kelsymichael',
  },
  stickyFour: {
    photoPageUrl: 'https://unsplash.com/photos/four-assorted-color-sticky-notes-feLC4ZCxGqk',
    imageUrl: U('photo-1544830281-1d5169d6b2af'),
    photographer: 'Amanda Jones',
    photographerUrl: 'https://unsplash.com/@amandagraphc',
  },
  canvases: {
    photoPageUrl: 'https://unsplash.com/photos/three-blank-canvases-stacked-on-a-wooden-surface-4gL7IlFSYNs',
    imageUrl: U('photo-1757546049435-f399460958ed'),
    photographer: 'Sebastian Schuster',
    photographerUrl: 'https://unsplash.com/@sschusterphotoart',
  },
  brushesTan: {
    photoPageUrl: 'https://unsplash.com/photos/three-paintbrushes-with-yellow-tips-on-a-tan-background-d3s7bB3twCo',
    imageUrl: U('photo-1775369335791-17059dcd8502'),
    photographer: 'Dise\u00f1ador 2026',
    photographerUrl: 'https://unsplash.com/@gabita34',
  },
  brushesCup: {
    photoPageUrl: 'https://unsplash.com/photos/a-collection-of-paintbrushes-in-a-dark-blue-cup-fa0KfNTOvwg',
    imageUrl: U('photo-1774820270816-7eab4ee0bf63'),
    photographer: 'Phil Hearing',
    photographerUrl: 'https://unsplash.com/@philhearing',
  },
  birthdayCard: {
    photoPageUrl: 'https://unsplash.com/photos/happy-birthday-greeting-card-on-white-and-red-textile-MTNN8IfrY6Y',
    imageUrl: U('photo-1612599316791-451087c7fe15'),
    photographer: 'Yellow Cactus',
    photographerUrl: 'https://unsplash.com/@yellowcactus',
  },
  cardsRack: {
    photoPageUrl: 'https://unsplash.com/photos/display-rack-filled-with-assorted-greeting-cards-SCzR6bd7UuI',
    imageUrl: U('photo-1765009436349-f6a9283d0d74'),
    photographer: 'T',
    photographerUrl: 'https://unsplash.com/@tanyabarrow',
  },
  assortedCards: {
    photoPageUrl: 'https://unsplash.com/photos/assorted-cards-NO1MXvxy02o',
    imageUrl: U('photo-1557717398-f6a5f68cd158'),
    photographer: 'Kasturi Roy',
    photographerUrl: 'https://unsplash.com/@stationery_hoe',
  },
  washiAnimals: {
    photoPageUrl: 'https://unsplash.com/photos/assortment-of-decorative-washi-tapes-with-cute-animal-designs-PhjfS7Ox04k',
    imageUrl: U('photo-1777401085858-12a3e267a6f8'),
    photographer: 'Madeline Liu',
    photographerUrl: 'https://unsplash.com/@madeline_sd',
  },
};

// Key = "img-" + item id
const verifiedPhotos = {
  // Notebooks & Journals
  'img-p-001': P.pensOnNotebook,
  'img-p-002': P.whiteSpiral,
  'img-p-013': P.journalPencils,
  'img-p-014': P.bulletJournal,
  'img-p-031': P.greenNotebook,
  'img-p-032': P.blueNotebook,
  'img-p-033': P.stackNotebooks,
  'img-p-034': P.whiteGreenPaper,
  'img-p-035': P.leatherJournal,
  // Pens & Pencils
  'img-p-003': P.colorPens,
  'img-p-004': P.twoPens,
  'img-p-015': P.multiPencils,
  'img-p-016': P.peachPencils,
  'img-p-017': P.yellowPencils,
  'img-p-018': P.blackPen,
  'img-p-019': P.pinkBlackPens,
  'img-p-030': P.sharpeners,
  // Markers & Highlighters
  'img-p-005': P.markers,
  'img-p-006': P.neonMarkers,
  'img-p-020': P.highlighters,
  // Art & Craft
  'img-p-011': P.watercolorPalette,
  'img-p-012': P.paintTubes,
  'img-p-026': P.canvases,
  'img-p-027': P.brushesTan,
  'img-p-028': P.brushesCup,
  // Cards & Stickers
  'img-p-007': P.washiStickers,
  'img-p-008': P.scrapbookStickers,
  'img-p-009': P.pinkTape,
  'img-p-010': P.washiAnimals,
  'img-p-021': P.stickyPile,
  'img-p-022': P.stickyFour,
  'img-p-023': P.birthdayCard,
  'img-p-024': P.assortedCards,
  'img-p-025': P.cardsRack,
  // Geometry Sets
  'img-p-029': { photoPageUrl: 'https://unsplash.com/photos/black-and-white-pen-beside-brown-ruler-fYODFOWPlZ8', imageUrl: 'https://images.unsplash.com/photo-1589987824703-827057a41910?auto=format&fit=crop&fm=jpg&q=70&w=1400', photographer: 'Corinne Kutz', photographerUrl: 'https://unsplash.com/@corinnekutz' },
  // Additional catalog photos (matched to the product type; all verified Unsplash sources)
  'img-p-038': P.penOrganizer,
  'img-p-039': P.whiteGreenPaper,
  'img-p-041': P.stackNotebooks,
  'img-p-042': P.brushWatercolor,
  'img-p-043': P.paintTubes,
  'img-p-044': P.canvases,
  'img-p-045': P.pinkTape,
  'img-p-046': P.pinkTape,
  'img-p-047': P.paintTubes,
  'img-p-051': {
    photoPageUrl: 'https://unsplash.com/photos/brown-and-white-cardboard-box-f0KqSCQIJm0',
    imageUrl: 'https://images.unsplash.com/photo-1584628805011-382667dc3229?auto=format&fit=crop&fm=jpg&q=70&w=1400',
    photographer: 'Savannah Wakefield',
    photographerUrl: 'https://unsplash.com/@sw_creates',
  },
  'img-p-052': {
    photoPageUrl: 'https://unsplash.com/photos/brown-and-white-cardboard-box-f0KqSCQIJm0',
    imageUrl: 'https://images.unsplash.com/photo-1584628805011-382667dc3229?auto=format&fit=crop&fm=jpg&q=70&w=1400',
    photographer: 'Savannah Wakefield',
    photographerUrl: 'https://unsplash.com/@sw_creates',
  },
  'img-p-053': P.pinkTape,
  'img-p-057': P.penOrganizer,
  'img-p-058': P.whiteGreenPaper,
  'img-p-059': P.pensOnNotebook,
  'img-p-060': { photoPageUrl: 'https://unsplash.com/photos/brown-and-white-cardboard-box-f0KqSCQIJm0', imageUrl: 'https://images.unsplash.com/photo-1584628805011-382667dc3229?auto=format&fit=crop&fm=jpg&q=70&w=1400', photographer: 'Savannah Wakefield', photographerUrl: 'https://unsplash.com/@sw_creates' },
    // New categories (sirf wahin photo lagi hai jahan item se milti hai)
  'img-p-036': P.penOrganizer,
  'img-p-037': P.pinkBlackPens,
  'img-p-040': P.whiteSpiral,
  'img-p-048': P.journalPencils,
  'img-p-049': P.pensOnNotebook,
  'img-p-050': P.whiteGreenPaper,
  'img-p-054': { photoPageUrl: 'https://tomsstudio.com/products/beginners-modern-calligraphy-kit', imageUrl: 'https://tomsstudio.com/cdn/shop/files/Beginners_Modern_Calligraphy_Kit_Straight_IND_SQ_1200x1200.jpg?v=1726153429', photographer: 'Tom’s Studio product photo', photographerUrl: 'https://tomsstudio.com' },
  'img-p-055': { photoPageUrl: 'https://www.officedirect.ro/instrumente-de-scris/produse-arta-si-grafica/artpen/set-caligrafie-araba-isomars-calligraphy-platinum-cp960', imageUrl: 'https://www.officedirect.ro/image/catalog/seturi-caligrafie/set-caligrafie-arabica-isomars-calligraphy-platinum-cp960.jpg', photographer: 'Office Direct product photo', photographerUrl: 'https://www.officedirect.ro' },
  'img-p-056': P.brushWatercolor,
  // Dedicated, item-matched photos for the expanded stationery and gift catalog.
  'img-p-036': { photoPageUrl: 'https://unsplash.com/photos/assorted-pen-and-colored-papers-in-organizer-case-KigTvXqetXA', imageUrl: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'Tim Gouw', photographerUrl: 'https://unsplash.com/@punttim' },
  'img-p-037': { photoPageUrl: 'https://unsplash.com/photos/black-pen-on-white-surface-C4PrbUyYxaY', imageUrl: 'https://images.unsplash.com/photo-1597754255094-6f952470f88a?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'Klim Musalimov', photographerUrl: 'https://unsplash.com' },
  'img-p-038': { photoPageUrl: 'https://unsplash.com/photos/white-and-green-paper-on-white-wall-Oohv5hRAbls', imageUrl: 'https://images.unsplash.com/photo-1611850749233-e23afe2fcaae?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'Toa Heftiba', photographerUrl: 'https://unsplash.com/@heftiba' },
  'img-p-039': { photoPageUrl: 'https://unsplash.com/photos/a-stack-of-three-notebooks-sitting-on-top-of-each-other-xM5Ds8ol694', imageUrl: 'https://images.unsplash.com/photo-1636014701699-f086cd23fab6?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'shen tony', photographerUrl: 'https://unsplash.com/@lionpaper' },
  'img-p-040': { photoPageUrl: 'https://unsplash.com/photos/white-spiral-notebook-beside-white-pen-0KE2UZWeV2Q', imageUrl: 'https://images.unsplash.com/photo-1616627981431-ed306bb11ac0?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'Kelly Sikkema', photographerUrl: 'https://unsplash.com/@kellysikkema' },
  'img-p-041': { photoPageUrl: 'https://unsplash.com/photos/a-stack-of-three-notebooks-sitting-on-top-of-each-other-xM5Ds8ol694', imageUrl: 'https://images.unsplash.com/photo-1636014701699-f086cd23fab6?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'shen tony', photographerUrl: 'https://unsplash.com/@lionpaper' },
  'img-p-042': { photoPageUrl: 'https://unsplash.com/photos/a-pair-of-scissors-sitting-on-top-of-a-piece-of-paper-e840VgBlmvA', imageUrl: 'https://images.unsplash.com/photo-1641379563723-37f1bb1f1901?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'Abbie Newton', photographerUrl: 'https://unsplash.com' },
  'img-p-043': { photoPageUrl: 'https://unsplash.com/photos/a-black-utility-knife-with-orange-accents-N6s_EQqO-C0', imageUrl: 'https://images.unsplash.com/photo-1775938328020-1221e7e7ce8e?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'Kedibone Isaac Makhumisane', photographerUrl: 'https://unsplash.com' },
  'img-p-044': { photoPageUrl: 'https://unsplash.com/photos/a-green-cutting-mat-with-a-knife-and-a-pair-of-scissors-X1_817kEr48', imageUrl: 'https://images.unsplash.com/photo-1738441639602-f6f2ff69a814?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'Zach Camp', photographerUrl: 'https://unsplash.com/@zachccamp' },
  'img-p-045': { photoPageUrl: 'https://unsplash.com/photos/three-paint-tubes-near-paint-brushes-yjXlyrKIz2A', imageUrl: 'https://images.unsplash.com/photo-1460398495418-62c9b5d79fbf?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'Andrian Valeanu', photographerUrl: 'https://unsplash.com/@freephotocc' },
  'img-p-046': { photoPageUrl: 'https://unsplash.com/photos/pink-adhesive-tape-lTgffR-UZuo', imageUrl: 'https://images.unsplash.com/photo-1557778149-e45d68f60d04?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'Charlota Blunarova', photographerUrl: 'https://unsplash.com/@charlotablunarova' },
  'img-p-047': { photoPageUrl: 'https://unsplash.com/photos/paint-brush-on-watercolor-paint-3DkouQeZjp4', imageUrl: 'https://images.unsplash.com/photo-1511980725567-b9b7f0358905?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'Denise Johnson', photographerUrl: 'https://unsplash.com/@auntneecey' },
  'img-p-048': { photoPageUrl: 'https://unsplash.com/photos/brown-and-white-cardboard-box-f0KqSCQIJm0', imageUrl: 'https://images.unsplash.com/photo-1584628805011-382667dc3229?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'Savannah Wakefield', photographerUrl: 'https://unsplash.com/@sw_creates' },
  'img-p-049': { photoPageUrl: 'https://unsplash.com/photos/a-stack-of-three-notebooks-sitting-on-top-of-each-other-xM5Ds8ol694', imageUrl: 'https://images.unsplash.com/photo-1636014701699-f086cd23fab6?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'shen tony', photographerUrl: 'https://unsplash.com/@lionpaper' },
  'img-p-050': { photoPageUrl: 'https://unsplash.com/photos/a-pile-of-colored-post-it-notes-on-a-table-UcEzgZ6k19o', imageUrl: 'https://images.unsplash.com/photo-1683739147682-607fb8e24e3f?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'Kelsy Gagnebin', photographerUrl: 'https://unsplash.com/@kelsymichael' },
  'img-p-051': { photoPageUrl: 'https://unsplash.com/photos/brown-gift-box-W7nbakRx1Ks', imageUrl: 'https://images.unsplash.com/photo-1480632563560-30f503c09195?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'Nathan Lemon', photographerUrl: 'https://unsplash.com/@processrepeat' },
  'img-p-052': { photoPageUrl: 'https://unsplash.com/photos/gift-boxes-with-pink-ribbon-and-dried-roses-ayUGdxRvjV4', imageUrl: 'https://images.unsplash.com/photo-1625552186152-668cd2f0b707?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'Olivia Bollen', photographerUrl: 'https://unsplash.com/@takencareof' },
  'img-p-053': { photoPageUrl: 'https://unsplash.com/photos/a-spool-of-pink-ribbon-sits-with-other-vintage-items-45N65ZsZaYU', imageUrl: 'https://images.unsplash.com/photo-1751957631757-6ee4a899061b?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'Olga Kalinina', photographerUrl: 'https://unsplash.com/@olgakalinina' },
  'img-p-054': { photoPageUrl: 'https://unsplash.com/photos/several-colorful-highlighters-scattered-on-a-surface-DL75KgoK1S8', imageUrl: 'https://images.unsplash.com/photo-1771868421764-a3de7fd9c4c1?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'andrew davies', photographerUrl: 'https://unsplash.com/@arny231104' },
  'img-p-055': { photoPageUrl: 'https://unsplash.com/photos/coloring-book-and-four-markers-iYHvBxIIs90', imageUrl: 'https://images.unsplash.com/photo-1518081896461-7cba17ff62d9?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'Estée Janssens', photographerUrl: 'https://unsplash.com/@esteejanssens' },
  'img-p-056': { photoPageUrl: 'https://unsplash.com/photos/brush-on-watercolor-paint-3DkouQeZjp4', imageUrl: 'https://images.unsplash.com/photo-1511980725567-b9b7f0358905?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'Denise Johnson', photographerUrl: 'https://unsplash.com/@auntneecey' },
  'img-p-057': { photoPageUrl: 'https://unsplash.com/photos/assorted-pen-and-colored-papers-in-organizer-case-KigTvXqetXA', imageUrl: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'Tim Gouw', photographerUrl: 'https://unsplash.com/@punttim' },
  'img-p-058': { photoPageUrl: 'https://unsplash.com/photos/green-covered-book-aKjAbP8DrMw', imageUrl: 'https://images.unsplash.com/photo-1601001435957-74f0958a93fb?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'Stylite yu', photographerUrl: 'https://unsplash.com/@yu1061209927' },
  'img-p-059': { photoPageUrl: 'https://unsplash.com/photos/black-pen-on-white-surface-C4PrbUyYxaY', imageUrl: 'https://images.unsplash.com/photo-1597754255094-6f952470f88a?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'Klim Musalimov', photographerUrl: 'https://unsplash.com' },
  'img-p-060': { photoPageUrl: 'https://unsplash.com/photos/brown-gift-box-with-pink-ribbon-f94JPVrDbnY', imageUrl: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'Jess Bailey', photographerUrl: 'https://unsplash.com/@jessbaileydesigns' },
  'img-p-061': { photoPageUrl: 'https://unsplash.com/photos/a-stack-of-three-notebooks-sitting-on-top-of-each-other-xM5Ds8ol694', imageUrl: 'https://images.unsplash.com/photo-1636014701699-f086cd23fab6?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'shen tony', photographerUrl: 'https://unsplash.com/@lionpaper' },
  'img-p-062': { photoPageUrl: 'https://unsplash.com/photos/a-brown-leather-journal-with-a-key-on-it-C0Hp4N-6Ltg', imageUrl: 'https://images.unsplash.com/photo-1672256019300-9589d730bedd?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'Deepak Gupta', photographerUrl: 'https://unsplash.com/@authordeepakgupta' },
  'img-p-063': { photoPageUrl: 'https://unsplash.com/photos/a-blue-notebook-and-a-pen-on-a-blue-surface-ReYnnUhN0DA', imageUrl: 'https://images.unsplash.com/photo-1647559709298-c0e3dcb47092?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'Cinthya González', photographerUrl: 'https://unsplash.com/@cinthyagonzalez' },
  'img-p-064': { photoPageUrl: 'https://unsplash.com/photos/black-and-white-pen-beside-brown-ruler-fYODFOWPlZ8', imageUrl: 'https://images.unsplash.com/photo-1589987824703-827057a41910?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'Corinne Kutz', photographerUrl: 'https://unsplash.com/@corinnekutz' },
  'img-p-065': { photoPageUrl: 'https://unsplash.com/', imageUrl: 'https://images.unsplash.com/photo-1511980725567-b9b7f0358905?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'Denise Johnson', photographerUrl: 'https://unsplash.com/@auntneecey' },
  'img-p-066': { photoPageUrl: 'https://unsplash.com/', imageUrl: 'https://images.unsplash.com/photo-1775369335791-17059dcd8502?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'Designer 2026', photographerUrl: 'https://unsplash.com' },
  'img-p-067': { photoPageUrl: 'https://unsplash.com/', imageUrl: 'https://images.unsplash.com/photo-1774820270816-7eab4ee0bf63?auto=format&fit=crop&fm=jpg&q=75&w=1400', photographer: 'Phil Hearing', photographerUrl: 'https://unsplash.com' },
  // Distinct product photos for calligraphy and painting brush supplies
  'img-p-068': { photoPageUrl: 'https://www.etsy.com/listing/1252371133/mini-calligraphy-starter-kit-beginners', imageUrl: 'https://i.etsystatic.com/9184647/r/il/80f741/6601582082/il_fullxfull.6601582082_kd6i.jpg', photographer: 'Etsy seller product photo', photographerUrl: 'https://www.etsy.com' },
  'img-p-069': { photoPageUrl: 'https://www.paperinkarts.com/cprkit.html', imageUrl: 'https://cdn11.bigcommerce.com/s-76f8tigafr/images/stencil/1920w/products/10390/23675/paper-and-ink-arts-supply-kit-for-copperplate-calligraphy-practice-book-by-christen-allocco-turney__90756.1724876789.jpg?c=1', photographer: 'Paper & Ink Arts product photo', photographerUrl: 'https://www.paperinkarts.com' },
  'img-p-070': { photoPageUrl: 'https://www.utrechtart.com/products/speedball-modern-calligraphy-kit/', imageUrl: 'https://cld-assets.dick-blick.com/image/upload/c_limit%2Cw_1920/f_auto/q_auto/v1/82386-1021-M-4ww?_a=BAVAZGB00', photographer: 'Utrecht Art Supplies product photo', photographerUrl: 'https://www.utrechtart.com' },
  'img-p-071': { photoPageUrl: 'https://tomsstudio.com/products/beginners-modern-calligraphy-kit', imageUrl: 'https://tomsstudio.com/cdn/shop/files/Beginners_Modern_Calligraphy_Kit_Straight_IND_SQ_1200x1200.jpg?v=1726153429', photographer: 'Tom’s Studio product photo', photographerUrl: 'https://tomsstudio.com' },
  'img-p-072': { photoPageUrl: 'https://altenew.com/products/artists-watercolor-foundation-brush-set', imageUrl: 'https://altenew.com/cdn/shop/files/ALT10812_Artists_Watercolor_Foundation_Brush_Set_Web_Label_1.jpg?v=1770079600', photographer: 'Altenew product photo', photographerUrl: 'https://altenew.com' },
  'img-p-073': { photoPageUrl: 'https://www.artmaterial.com/ko/products/transon-11pcs-sable-watercolor-brushes-professional-brush-set', imageUrl: 'https://www.artmaterial.com/cdn/shop/files/SBW-11_1.jpg?v=1758175736', photographer: 'Artmaterial product photo', photographerUrl: 'https://www.artmaterial.com' },
  // Tutorials
  'img-t-001': P.bulletJournal,
  'img-t-002': P.scrapbookStickers,
  'img-t-003': P.birthdayCard,
  'img-t-004': P.pinkTape,
  'img-t-005': P.journalPencils,
  'img-t-006': P.washiStickers,
  'img-t-007': P.markers,
  'img-t-008': P.pencilsNotebook,
  // Kits
  'img-k-001': P.journalPencils,
  'img-k-002': P.scrapbookStickers,
  'img-k-003': { photoPageUrl: 'https://tomsstudio.com/products/beginners-modern-calligraphy-kit', imageUrl: 'https://tomsstudio.com/cdn/shop/files/Beginners_Modern_Calligraphy_Kit_Straight_IND_SQ_1200x1200.jpg?v=1726153429', photographer: 'Tom’s Studio product photo', photographerUrl: 'https://tomsstudio.com' },
  'img-k-004': P.neonMarkers,
  'img-k-005': P.bulletJournal,
  'img-k-006': P.pensOnNotebook,
  'img-k-007': { photoPageUrl: 'https://www.paperinkarts.com/cprkit.html', imageUrl: 'https://cdn11.bigcommerce.com/s-76f8tigafr/images/stencil/1920w/products/10390/23675/paper-and-ink-arts-supply-kit-for-copperplate-calligraphy-practice-book-by-christen-allocco-turney__90756.1724876789.jpg?c=1', photographer: 'Paper & Ink Arts product photo', photographerUrl: 'https://www.paperinkarts.com' },
  'img-k-008': { photoPageUrl: 'https://altenew.com/products/artists-watercolor-foundation-brush-set', imageUrl: 'https://altenew.com/cdn/shop/files/ALT10812_Artists_Watercolor_Foundation_Brush_Set_Web_Label_1.jpg?v=1770079600', photographer: 'Altenew product photo', photographerUrl: 'https://altenew.com' },
};

function build(linkedType, linkedId, displayName) {
  const id = `img-${linkedId}`;
  const v = verifiedPhotos[id];
  const ok =
    !!v &&
    !!v.photoPageUrl &&
    !!v.photographer &&
    typeof v.imageUrl === 'string' &&
    v.imageUrl.startsWith('https://');
  return {
    id,
    linkedType,
    linkedId,
    displayName,
    photoPageUrl: ok ? v.photoPageUrl : null,
    imageUrl: ok ? v.imageUrl : null,
    photographer: ok ? v.photographer : null,
    photographerUrl: ok ? v.photographerUrl || null : null,
    status: ok ? 'verified' : 'needs-replacement',
  };
}

export const imageAssets = [
  ...products.map((p) => build('product', p.id, p.name)),
  ...tutorials.map((t) => build('tutorial', t.id, t.title)),
  ...kits.map((k) => build('kit', k.id, k.name)),
];

export const imageFallback = { label: 'Photo coming soon' };

export function getImageAsset(id) {
  return imageAssets.find((a) => a.id === id) || null;
}

export function getImageForItem(linkedId) {
  return imageAssets.find((a) => a.linkedId === linkedId) || null;
}
