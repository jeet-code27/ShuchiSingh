// Content sourced from shuchisingh.in. Reader avatars are placeholders from the Hollr
// reference template until Shuchi's own photos are available.

export const SOCIALS = [
  { label: "Instagram", short: "IG", href: "https://www.instagram.com/theshuchisingh/" },
  { label: "LinkedIn", short: "IN", href: "https://www.linkedin.com/in/shuchi-singh-782769b1" },
  { label: "Facebook", short: "FB", href: "https://www.facebook.com/authorshuchisingh/" },
  { label: "X / Twitter", short: "X", href: "https://x.com/theshuchisingh" },
  { label: "YouTube", short: "YT", href: "https://www.youtube.com/user/shuchikalra" },
];

export const NAV = [
  { label: "About", href: "#about" },
  { label: "Books", href: "#books" },
  { label: "Consulting", href: "#services" },
  { label: "Therapy", href: "#therapy" },
  { label: "Media", href: "#press" },
];

export const PRESS = [
  { src: "/press/hindustan-times.png", alt: "Hindustan Times" },
  { src: "/press/femina.png", alt: "Femina" },
  { src: "/press/quint.png", alt: "The Quint" },
  { src: "/press/shethepeople.png", alt: "SheThePeople" },
  { src: "/press/scoopwhoop.png", alt: "ScoopWhoop" },
  { src: "/press/deccan-chronicle.png", alt: "Deccan Chronicle" },
  { src: "/press/asian-age.png", alt: "The Asian Age" },
  { src: "/press/press-10.png", alt: "Press feature" },
  { src: "/press/press-11.png", alt: "Press feature" },
  { src: "/press/press-12.png", alt: "Press feature" },
  { src: "/press/press-3.png", alt: "Press feature" },
  { src: "/press/press-07.png", alt: "Press feature" },
];

export const NEW_BOOK = {
  title: "Switch On Your Energy Saving Mode",
  cover: "/books/cut/switch-on.webp",
  href: "https://www.amazon.in/Switch-Your-Energy-Saving-Mode-ebook/dp/B0HQ79LRL5",
  hook: "Tired of being tired?",
  lead:
    "You’re not lazy. You’re not unmotivated. And you’re definitely not imagining how exhausted you feel. You’re simply running a system that has been switched on for far too long.",
  body:
    "Drawing on psychology, neuroscience and lived experience, Shuchi helps you uncover where your energy is really going, and how to plug the leaks before you head into a full-blown system crash.",
  stats: [
    { big: "Dr. Trehan", small: "Foreword by Dr Naresh Trehan, Chairman & MD, Medanta", tone: "pink" },
    { big: "0 sermons", small: "No 5 a.m. alarms, green juice or meditating through a breakdown", tone: "lime" },
    { big: "100%", small: "Warm, witty and brutally honest. Your peace of mind, reclaimed", tone: "blue" },
  ],
};

export type Book = {
  slug: string;
  title: string;
  genre: string;
  cover: string;
  href: string;
  tagline: string;
  blurb: string;
  review?: { by: string; text: string };
  tone: "pink" | "lime" | "blue" | "cream";
};

export const BOOKS: Book[] = [
  {
    slug: "i-am-big",
    title: "I Am Big. So What?!",
    genre: "Body positivity",
    cover: "/books/cut/i-am-big.webp",
    href: "https://www.amazon.in/I-Am-Big-So-What/dp/817599343X",
    tagline: "One of the first Indian novels to take on body shaming head-on.",
    blurb:
      "From stores that don’t stock her size to unsolicited advice from neighbourhood aunties, Roly’s life is ruled by the numbers on the scale. Now she’s about to meet Suitor No. 7. Begrudgingly, of course.",
    review: {
      by: "Mahak",
      text: "Roly is confident, funny and takes the world alone. The story teaches you to love yourself as you are.",
    },
    tone: "pink",
  },
  {
    slug: "cage-of-desires",
    title: "A Cage of Desires",
    genre: "Women’s fiction",
    cover: "/books/cut/cage-of-desires.webp",
    href: "https://www.amazon.in/Cage-Desires-City-Plans/dp/0143441620",
    tagline: "Sensuality, wrapped in sharp social commentary.",
    blurb:
      "Renu craved love and security. Maya is a successful author infamous for her bold, erotic books. Two women, two lives intertwined, and one journey out of the cage of desires.",
    review: {
      by: "Vaishnavi Thirunagaru",
      text: "A story of a middle-aged housewife stuck in a life she lives for others, until she finds the courage to stand up for herself.",
    },
    tone: "lime",
  },
  {
    slug: "done-with-men",
    title: "Done With Men",
    genre: "Rom-com · Amazon bestseller",
    cover: "/books/cut/done-with-men.webp",
    href: "https://www.amazon.in/Done-Men-Laugh-Minute-Romantic-ebook/dp/B08PZLFHV8",
    tagline: "A witty spin on modern romance that hit the bestseller list.",
    blurb:
      "Travel journo Kay has had it with men. Then Goa, a vodka overdose, an outrageous tattoo and a fall off a hotel balcony lead her straight to the ridiculously charming Dr. Vivian D’Mello.",
    review: {
      by: "D. Gupta",
      text: "A light-hearted and breezy love story. Life takes a sharp turn when unexpected chaos disrupts their plans.",
    },
    tone: "blue",
  },
  {
    slug: "done-with-love",
    title: "Done With Love",
    genre: "Rom-com sequel",
    cover: "/books/cut/done-with-love.webp",
    href: "https://amzn.in/d/hNyQ08w",
    tagline: "Kay and Vivian are back, and so is the chaos.",
    blurb:
      "Just as they’re about to tie the knot, Vivian’s evil twin sister and his hot, leggy ex enter the scene. Will their fairy-tale romance survive the rocky waters?",
    tone: "pink",
  },
];

export const MORE_BOOKS = [
  {
    title: "Love Across Borders",
    genre: "Anthology",
    cover: "/books/cut/love-across-borders.webp",
    href: "https://www.amazon.in/Love-Across-Borders-Mamun-Adil-ebook/dp/B00GKA1CVU",
  },
  {
    title: "Hope, Lost & Found",
    genre: "Poetry",
    cover: "/books/cut/hope-lost-found.webp",
    href: "https://www.amazon.in/Hope-Lost-Found-Poems-Your/dp/B08CG6PDHQ",
  },
  {
    title: "Potpourri",
    genre: "Short stories",
    cover: "/books/cut/potpourri.webp",
    href: "https://www.amazon.in/Potpourri-Collection-Really-Short-Stories-ebook/dp/B08X3MYS2W",
  },
];

export const SERVICES = [
  {
    num: "01",
    meta: "For brands",
    title: "Content strategy",
    icon: "/icons/strategy.svg",
    text: "Brand narrative, positioning and content ecosystems across web, social, CRM and SEO that actually drive growth.",
    tags: ["Positioning", "Playbooks", "Campaigns"],
    tone: "pink",
  },
  {
    num: "02",
    meta: "For teams",
    title: "Creative leadership",
    icon: "/icons/identity.svg",
    text: "Creative direction, content ops and workshops that align marketing, design, product and leadership around one story.",
    tags: ["Direction", "Content ops", "Training"],
    tone: "lime",
  },
  {
    num: "03",
    meta: "For leaders & authors",
    title: "Writing & ghostwriting",
    icon: "/icons/content.svg",
    text: "Copy, ghostwritten books and thought leadership in your voice, plus 1:1 author mentorship and manuscript editing.",
    tags: ["Ghostwriting", "Editing", "Mentorship"],
    tone: "blue",
  },
  {
    num: "04",
    meta: "For people",
    title: "Therapy & counselling",
    icon: "/icons/launch.svg",
    text: "Safe, confidential, practical sessions for anxiety, burnout, relationships and self-worth. No jargon, no woo-woo.",
    tags: ["1:1 therapy", "Burnout", "Workshops"],
    tone: "violet",
  },
];

export const THERAPY_STEPS = [
  {
    chip: "Individual",
    title: "Individual therapy",
    text: "Evidence-based sessions for anxiety, depression, stress and adjustment issues.",
    tags: ["Anxiety", "Stress", "Depression"],
  },
  {
    chip: "Work",
    title: "Burnout & workplace stress",
    text: "Focused interventions for professionals dealing with exhaustion, overload and lack of balance.",
    tags: ["Exhaustion", "Overload", "Balance"],
  },
  {
    chip: "Love",
    title: "Relationship issues",
    text: "Addressing unhealthy patterns, communication issues and conflict dynamics.",
    tags: ["Patterns", "Communication", "Conflict"],
  },
  {
    chip: "Self",
    title: "Identity & self-esteem",
    text: "Therapeutic work on self-worth, clarity and life transitions.",
    tags: ["Self-worth", "Clarity", "Transitions"],
  },
];

export const STATS = [
  { value: "20+", label: "years in brand, content and creative leadership", tone: "lime" },
  { value: "8", label: "books across fiction, poetry and self-help", tone: "pink-pastel" },
  { value: "MSc", label: "in Psychology and a practicing therapist", tone: "blue" },
  { value: "1", label: "podcast: Bluntly Yours, on mental health & modern living", tone: "pink" },
];

export const REVIEWS = [
  {
    badge: "I Am Big. So What?!",
    quote:
      "If you are on the higher side of the weighing scale you will instantly connect with Roly. It is a story of most of us.",
    name: "Mahak",
    role: "Reader review",
    avatar: "/people/av-lena.webp",
    tone: "lime",
  },
  {
    badge: "A Cage of Desires",
    quote:
      "There’s love, but there’s also despair, anger and loads of misunderstanding. This is how real love stories pan out.",
    name: "Abhishek",
    role: "Reader review",
    avatar: "/people/av-marcus.webp",
    tone: "blue",
  },
  {
    badge: "Done With Men",
    quote: "A light-hearted and breezy love story. I couldn’t put it down once Kay landed in Goa.",
    name: "D. Gupta",
    role: "Reader review",
    avatar: "/people/av-amira.webp",
    tone: "pink",
  },
  {
    badge: "A Cage of Desires",
    quote:
      "Renu is stuck in a life she lives for others. Watching her find her courage felt deeply personal.",
    name: "Vaishnavi Thirunagaru",
    role: "Reader review",
    avatar: "/people/av-2.webp",
    tone: "cream",
  },
];

export const FAQS = [
  {
    q: "Do you work with brands or with people?",
    a: "Both. It might look like I do many things (consulting, writing, therapy, podcasting) but the work is the same: cutting through noise, finding clarity, and shaping stories that move things forward.",
  },
  {
    q: "What is therapy with you like?",
    a: "Safe, confidential and without judgement. No magic formulas: we set clear goals and work through them together. Some days I’ll listen, other days I’ll push you to face what you might be avoiding.",
  },
  {
    q: "Can you ghostwrite or edit my book?",
    a: "Yes. I ghostwrite books, articles and thought leadership in your voice, and offer developmental and structural editing for fiction, non-fiction and business books, plus 1:1 author mentorship.",
  },
  {
    q: "Where can I buy your books?",
    a: "All my books are available on Amazon. My newest, Switch On Your Energy Saving Mode, is out now in paperback and ebook.",
  },
  {
    q: "Do you speak at events or podcasts?",
    a: "I speak at literature festivals and platforms across India and host Bluntly Yours. For collaborations or podcast invites, just say hello.",
  },
];

export const FLIPS = [
  {
    before: "“I’m exhausted all the time, and I still feel I’m not doing enough.”",
    after: "You find out where your energy really goes, and stop running on empty.",
    label: "Burnout & energy",
    icon: "🔋",
    tone: "lime",
  },
  {
    before: "“Our brand says a lot, but nobody remembers any of it.”",
    after: "One clear story, told with the same voice across every channel.",
    label: "Brand narrative",
    icon: "📣",
    tone: "pink",
  },
  {
    before: "“I have a book in me, but I don’t know where to start.”",
    after: "A structured manuscript, shaped in your voice with 1:1 mentorship.",
    label: "Author mentorship",
    icon: "✍️",
    tone: "blue",
  },
  {
    before: "“Everyone around me seems fine. Why can’t I be?”",
    after: "A safe, judgement-free space and clear goals, at your own pace.",
    label: "Therapy",
    icon: "🫶",
    tone: "hot",
  },
];

export const CREDENTIALS = [
  {
    title: "20+ years in brand & content",
    text: "Built playbooks, scaled content teams and led creative for organisations across India.",
    tone: "lime",
    icon: "/icons/strategy.svg",
  },
  {
    title: "MSc Psychology, practicing therapist",
    text: "A decade of mental health advocacy, and therapy that is safe, confidential and practical.",
    tone: "pink",
    icon: "/icons/launch.svg",
  },
  {
    title: "Bestselling author & podcast host",
    text: "Eight books, featured in Femina, Cosmopolitan & HT, and host of Bluntly Yours.",
    tone: "blue",
    icon: "/icons/content.svg",
  },
];
