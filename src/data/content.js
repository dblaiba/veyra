// Editable section copy and navigation data.

// Verify this address before publishing.
export const CONTACT_EMAIL = 'hello@designbylaiba.com';

export const navLinks = [
  { label: 'Brand', href: '#brand' },
  { label: 'Process', href: '#process' },
  { label: 'Products', href: '#products' },
  { label: 'Packaging', href: '#packaging' },
  { label: 'Experience', href: '#experience' },
];

export const hero = {
  intro:
    'A sports nutrition brand built for men who take their training seriously. VÉYRA brings performance nutrition and purposeful design together through a unified identity, product range and packaging experience.',
};

export const brandIdea = {
  title: ['The Brand', 'Idea'],
  subtitle: 'Everything you need. One simple kit.',
  body: 'The concept behind VÉYRA was to simplify the way men approach sports nutrition. Rather than treating every product as a separate purchase, the idea brings pre-workout, hydration and a reusable shaker together in one coordinated package. A straightforward system designed around convenience, accessibility and consistency.',
};

export const creativeDirection = {
  title: ['The', 'Creative', 'Direction'],
  subtitle: 'Premium appearance. Practical by nature.',
  challenge:
    'The challenge was to create a brand that looks distinctive and premium while remaining approachable to everyday gym-goers.',
  lead: 'The design direction focused on three priorities:',
  pillars: [
    { no: '01', name: 'Presence', text: 'An identity that looks confident, clean and recognizable.' },
    { no: '02', name: 'Simplicity', text: 'Minimal packaging with clear product names and readable information.' },
    { no: '03', name: 'Function', text: 'Practical details that make the products easier to understand and use.' },
  ],
};

export const logoDev = {
  title: ['Logo', 'Development'],
  body: [
    'The VÉYRA identity combines a custom wordmark with an integrated human-inspired symbol.',
    'The figure represents movement, physical strength and the pursuit of progress. Rather than placing a separate fitness icon beside the name, the symbol becomes part of the typography itself, creating a distinctive brand signature.',
    'The result is an identity designed to be recognizable across packaging, accessories and lifestyle applications.',
  ],
};

export const visualIdentity = {
  title: ['Visual', 'Identity'],
  subtitle: 'Bold. Minimal. Distinctive.',
  body: 'The visual language uses strong contrast and restrained colour to create a consistent identity.',
  palette: [
    { name: 'Black', hex: '#050505', tone: 'dark' },
    { name: 'White', hex: '#FFFFFF', tone: 'light' },
    { name: 'VÉYRA Cyan', hex: '#14cdfa', tone: 'cyan' },
  ],
  type: [
    { no: '01', name: 'Bebas Neue', role: 'Brand logo / Wordmark', text: 'Used for the VÉYRA wordmark.', family: 'var(--font-display)' },
    { no: '02', name: 'Oxanium', role: 'Headlines', text: 'Used for premium headings and product titles.', family: 'var(--font-tech)' },
    { no: '03', name: 'Inter', role: 'Body typography', text: 'Used for descriptions, directions and product information.', family: 'var(--font-body)' },
  ],
};

export const products = {
  title: ['Product', 'Design'],
  subtitle: 'A coordinated product range.',
  items: [
    {
      kicker: 'IGNITE',
      name: "Men's Pre-Workout",
      text: 'A 300 g pre-workout tub featuring a bold product name, key product highlights and a structured information layout. The front emphasizes product recognition, while the back provides directions and active ingredient information.',
      images: [
        { name: 'product-ignite', alt: 'IGNITE pre-workout tub, front', ratio: '4 / 3' },
        { name: 'product-ignite-back', alt: 'IGNITE pre-workout tub, back label', ratio: '4 / 3' },
      ],
    },
    {
      kicker: 'HYDRO',
      name: "Men's Electrolytes",
      text: 'Single-serving electrolyte sticks designed around portability and daily convenience. The individual packaging uses the same identity while maintaining a distinct product presentation.',
      images: [{ name: 'product-hydro', alt: 'HYDRO electrolyte sticks', ratio: '4 / 3' }],
    },
  ],
};

export const accessories = {
  title: ['Functional', 'Accessories'],
  subtitle: 'Designed beyond the product label.',
  kicker: 'Performance',
  name: 'Shaker',
  text: [
    'A reusable shaker that completes the product range. Its black finish carries the VÉYRA identity, while integrated measurement markings provide clear water-quantity guidance.',
    'The aim was to make preparation straightforward without introducing unnecessary complexity.',
  ],
};

export const packaging = {
  title: ['The', 'Packaging', 'Experience'],
  subtitle: 'Everything comes together.',
  body: 'The custom mailer box brings the entire product range into one organized presentation.',
  includesLabel: 'The kit includes',
  includes: [
    { qty: '01', item: 'IGNITE Pre-Workout' },
    { qty: '05', item: 'HYDRO Electrolyte Sticks' },
    { qty: '01', item: 'Performance Shaker' },
    { qty: '01', item: 'Instruction Card' },
  ],
  cardText:
    'The instruction card introduces the preparation process, while the coordinated packaging makes the kit feel like one complete product experience.',
};

export const brandInAction = {
  title: ['The Brand', 'in Action'],
  subtitle: 'Built to be seen',
  body: 'From product packaging to lifestyle photography and promotional compositions, VÉYRA maintains a consistent visual identity across every touchpoint. A product sports nutrition concept bringing identity, functionality and product experience together.',
};

export const closing = {
  line: ['Built for the', 'pursuit of more.'],
  text: 'A sports nutrition brand concept bringing identity, functionality and product experience together.',
  caption: 'Brand Identity & Packaging · 2026',
};

export const cta = {
  title: ["Let's create", 'something', 'meaningful.'],
  whatIDo: [
    { no: '01', label: 'Brand Identity', icon: 'diamond' },
    { no: '02', label: 'Packaging Design', icon: 'box' },
    { no: '03', label: 'Graphic Design', icon: 'image' },
    { no: '04', label: 'UI/UX Design', icon: 'screen' },
  ],
  projectTitle: ['Have a project', 'in mind?'],
  projectText: "Let's turn your idea into something worth remembering.",
  socials: [
    { label: 'Behance', note: 'Coming soon' },
    { label: 'LinkedIn', note: 'Coming soon' },
    { label: 'Portfolio', note: 'Coming soon' },
  ],
};

export const footer = {
  left: 'Designed by Laiba',
  right: 'Thank you for your time.',
};
