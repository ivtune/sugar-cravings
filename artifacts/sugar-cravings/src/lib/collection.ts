export const img = (name: string) => `${import.meta.env.BASE_URL}images/${name}.jpg`;

export type OccasionId = 'birthday' | 'wedding' | 'little-ones' | 'love' | 'milestones' | 'just-because';

export interface Occasion {
  id: OccasionId;
  name: string;
  line: string;
  image: string;
  alt: string;
}

export const occasions: Occasion[] = [
  { id: 'birthday', name: 'Birthdays', line: 'Lights off. Candles lit. Everyone hold it together.', image: 'occasion-birthday', alt: 'Hands carrying a pink birthday cake glowing with candles' },
  { id: 'wedding', name: 'Weddings', line: 'White gown or aso oke, there is a cake dressed to match.', image: 'occasion-wedding', alt: 'A couple in woven aso oke cutting a tiered cake together' },
  { id: 'little-ones', name: 'Little ones', line: 'First candles, big wishes, icing on every nose.', image: 'little-carnival', alt: 'A colourful cake covered in piped rosettes and sugar balloons' },
  { id: 'love', name: 'Love', line: 'Say it in ruffles. Finish it with cherries.', image: 'velvet-heart', alt: 'A heart-shaped cake with crimson piped ruffles' },
  { id: 'milestones', name: 'Milestones', line: 'Graduations, new keys, golden jubilees. Arrive with a cake.', image: 'aso-oke', alt: 'A three-tier cake painted with woven aso oke stripes' },
  { id: 'just-because', name: 'Just because', line: 'No date to remember. Just someone worth the trouble.', image: 'occasion-gift', alt: 'Hands lifting the lid from a ribboned box with a pink cake inside' },
];

export interface Treat {
  id: string;
  name: string;
  kind: 'cake' | 'treat';
  short: string;
  description: string;
  alt: string;
  occasions: OccasionId[];
  flavours: FlavourId[];
  tags: string;
  feature?: boolean;
}

export type FlavourId = 'vanilla' | 'chocolate' | 'red-velvet' | 'coconut' | 'lemon' | 'strawberry' | 'banana' | 'carrot';

export interface Flavour {
  id: FlavourId;
  name: string;
  note: string;
  sponge: string;
  cream: string;
}

export const flavours: Flavour[] = [
  { id: 'vanilla', name: 'Vanilla', note: 'Buttery, fragrant, everybody’s favourite', sponge: '#f3cf86', cream: '#fff3df' },
  { id: 'chocolate', name: 'Chocolate', note: 'Dark, damp and properly fudgy', sponge: '#4e2118', cream: '#8d4a35' },
  { id: 'red-velvet', name: 'Red velvet', note: 'A little cocoa, a lot of cream cheese', sponge: '#a3162b', cream: '#fff1e6' },
  { id: 'coconut', name: 'Coconut', note: 'Toasty, milky, soft as a pillow', sponge: '#f7e3bb', cream: '#ffffff' },
  { id: 'lemon', name: 'Lemon', note: 'Bright, sharp and sunny', sponge: '#f7d555', cream: '#fff6c9' },
  { id: 'strawberry', name: 'Strawberry', note: 'Jammy fruit and cool cream', sponge: '#f3a2a0', cream: '#d92e4c' },
  { id: 'banana', name: 'Banana', note: 'Caramel-sweet and tender', sponge: '#dfae5b', cream: '#fbe6b2' },
  { id: 'carrot', name: 'Carrot', note: 'Warm spice, crunchy edges', sponge: '#c66b2b', cream: '#fff0db' },
];

export const collection: Treat[] = [
  { id: 'midnight-drip', name: 'Midnight Drip', kind: 'cake', feature: true, short: 'Dark ganache, darker cherries', description: 'A tall, glossy column of chocolate with ganache caught halfway down. Cherries, truffles and broken shards on top, for the person who always asks for the corner piece.', alt: 'Chocolate cake with glossy ganache drip and dark cherries', occasions: ['birthday', 'love', 'milestones'], flavours: ['chocolate', 'red-velvet'], tags: 'dark ganache cherry him men truffle' },
  { id: 'hibiscus-crown', name: 'Hibiscus Crown', kind: 'cake', short: 'Pink ripples, zobo-red petals', description: 'Two tiers of palette-knife buttercream wearing a wreath of sugar hibiscus and glazed berries. It walks into the room before you do.', alt: 'Two-tier pink cake wreathed in crimson hibiscus flowers', occasions: ['birthday', 'milestones', 'love'], flavours: ['strawberry', 'vanilla'], tags: 'pink flower floral zobo berries buttercream her mum' },
  { id: 'coral-bead', name: 'Coral Bead', kind: 'cake', short: 'Strands of sugar iyun', description: 'Smooth ivory tiers looped with sugar beads, after the coral worn on the biggest days. One oversized sugar bloom does the talking.', alt: 'Ivory cake draped with strands of coral sugar beads', occasions: ['wedding', 'milestones'], flavours: ['coconut', 'vanilla'], tags: 'traditional engagement introduction beads iyun edo ivory elegant' },
  { id: 'strawberry-avalanche', name: 'Strawberry Avalanche', kind: 'cake', short: 'Cream, sponge, no restraint', description: 'Bare layers, clouds of cream and strawberries tumbling over the edge. Unfussy in the most extravagant way.', alt: 'Layered sponge cake overflowing with cream and strawberries', occasions: ['birthday', 'just-because', 'love'], flavours: ['strawberry', 'vanilla'], tags: 'naked fruit whipped cream berries red' },
  { id: 'owambe-gold', name: 'Owambe Gold', kind: 'cake', feature: true, short: 'Four tiers, folded like gele', description: 'Ivory pleats folded like a freshly tied gele, a fall of sugar roses and flashes of gold. Built for a big hall and a better entrance.', alt: 'Four-tier ivory wedding cake with pleats, roses and gold leaf', occasions: ['wedding', 'milestones'], flavours: ['vanilla', 'red-velvet', 'coconut'], tags: 'white party gele gold roses anniversary grand tall reception' },
  { id: 'aso-oke', name: 'Aso Oke', kind: 'cake', short: 'Woven stripes, painted in icing', description: 'Burgundy, tangerine and gold stripes echo hand-loomed cloth, finished with a sugar bow. Match it to the family colours and let the aunties inspect it.', alt: 'Three-tier cake with aso oke stripes and a fondant bow', occasions: ['wedding', 'milestones', 'birthday'], flavours: ['red-velvet', 'chocolate'], tags: 'traditional yoruba stripe fabric engagement bow parents' },
  { id: 'velvet-heart', name: 'Velvet Heart', kind: 'cake', short: 'Ruffles, swags, cherries', description: 'A vintage heart piped to the very edge in crimson and blush. Subtle? Not even slightly.', alt: 'Heart-shaped cake with crimson and blush ruffles', occasions: ['love', 'birthday', 'just-because'], flavours: ['red-velvet', 'strawberry'], tags: 'valentine vintage lambeth anniversary girlfriend wife romantic' },
  { id: 'little-carnival', name: 'Little Carnival', kind: 'cake', short: 'A parade of piped rosettes', description: 'Swirls of guava, tangerine, butter yellow and mint, topped with sugar balloons and lollipops. Expect small fingerprints before the song is over.', alt: 'Colourful rosette cake with sugar balloons and lollipops', occasions: ['little-ones', 'birthday'], flavours: ['vanilla', 'chocolate', 'strawberry'], tags: 'kids children colourful rainbow balloon candy' },
  { id: 'first-cloud', name: 'First Cloud', kind: 'cake', short: 'Meringue sky, sugar moon', description: 'Pale blue buttercream, billowing meringue and a tiny golden moon. A gentle cake for a very new person.', alt: 'Pale blue cake with meringue clouds and a golden moon', occasions: ['little-ones'], flavours: ['vanilla', 'banana', 'coconut'], tags: 'baby shower christening naming dedication blue first birthday' },
  { id: 'citrus-sun', name: 'Citrus Sun', kind: 'cake', short: 'Candied orange, lemon cream', description: 'Glassy citrus slices on swoops of pale yellow cream. All the brightness of a good afternoon, with forks.', alt: 'Lemon cake crowned with candied orange and lemon slices', occasions: ['just-because', 'birthday'], flavours: ['lemon', 'carrot'], tags: 'orange yellow fruit thank you fresh friend' },
  { id: 'parfaits', name: 'Cake Parfaits', kind: 'treat', short: 'All the layers, none of the slicing', description: 'Cake, cream and fruit stacked in a cup. Dig straight down for the proper mouthful.', alt: 'Glass cups of layered cake, cream and strawberries', occasions: ['just-because', 'birthday', 'love'], flavours: ['red-velvet', 'chocolate'], tags: 'cup spoon cream dessert' },
  { id: 'cupcakes', name: 'The Cupcake Box', kind: 'treat', feature: true, short: 'A swirl for every mood', description: 'A ribboned box of piped swirls in blush, crimson and tangerine. Sharing is encouraged but we understand.', alt: 'Open crimson box of cupcakes with colourful swirls', occasions: ['birthday', 'little-ones', 'just-because'], flavours: ['vanilla', 'chocolate', 'red-velvet'], tags: 'gift box office party buttercream' },
  { id: 'chin-chin', name: 'Chin Chin Jar', kind: 'treat', short: 'Golden crunch, tied with ribbon', description: 'The visitor’s-parlour classic, dressed up for giving. One handful is a theory nobody has proven.', alt: 'Golden chin chin spilling from a ribboned glass jar', occasions: ['just-because', 'milestones'], flavours: [], tags: 'snack crunchy fried nigerian gift jar' },
  { id: 'cake-pops', name: 'Cake Pop Bouquet', kind: 'treat', short: 'Flowers, but better', description: 'Glossy dipped cake pops gathered and tied like a bunch of flowers. No vase required.', alt: 'A bouquet of glossy pink and crimson cake pops', occasions: ['love', 'little-ones', 'just-because'], flavours: ['vanilla', 'chocolate', 'strawberry'], tags: 'lollipop chocolate flowers gift bouquet' },
  { id: 'doughnuts', name: 'Glazed Doughnuts', kind: 'treat', short: 'Sticky fingers, no regrets', description: 'Plump rings under hibiscus-pink, orange and dark chocolate glaze. Best eaten leaning slightly forward.', alt: 'A stack of doughnuts with pink, orange and chocolate glaze', occasions: ['just-because', 'birthday'], flavours: ['chocolate'], tags: 'donut ring fried glaze snack' },
];

export const findTreat = (id: string | null | undefined) => collection.find((c) => c.id === id);
export const occasionName = (id: string) => occasions.find((o) => o.id === id)?.name ?? id;
export const flavourById = (id: string) => flavours.find((f) => f.id === id);

export const sizes = [
  { id: 'petite', name: 'Petite', note: 'One small tier for a close little table' },
  { id: 'classic', name: 'Classic', note: 'One generous tier, tall and proud' },
  { id: 'two-tier', name: 'Two tiers', note: 'Enough height for a proper entrance' },
  { id: 'three-tier', name: 'Three tiers', note: 'The whole room turns around' },
] as const;
export type SizeId = (typeof sizes)[number]['id'];

export const icings = [
  { id: 'guava', name: 'Guava pink', color: '#f5b3ab', script: '#8c0c35' },
  { id: 'hibiscus', name: 'Hibiscus red', color: '#a81040', script: '#ffe4dc' },
  { id: 'ivory', name: 'Ivory', color: '#fff0d9', script: '#a81040' },
  { id: 'tangerine', name: 'Tangerine', color: '#f69443', script: '#630926' },
  { id: 'sky', name: 'Soft sky', color: '#b9dbe6', script: '#630926' },
  { id: 'cocoa', name: 'Dark cocoa', color: '#4b1c18', script: '#ffd9cc' },
] as const;
export type IcingId = (typeof icings)[number]['id'];

export function siteLink(path: string) {
  return `${window.location.origin}${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;
}
