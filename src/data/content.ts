// Content sourced from shuchisingh.in and Shuchi's positioning review (Dec 2026):
// author, brand strategist & speaker. Reader avatars are placeholders from the Hollr template.

export const SOCIALS = [
  { label: "Instagram", short: "IG", href: "https://www.instagram.com/theshuchisingh/" },
  { label: "LinkedIn", short: "IN", href: "https://www.linkedin.com/in/shuchi-singh-782769b1" },
  { label: "Facebook", short: "FB", href: "https://www.facebook.com/authorshuchisingh/" },
  { label: "X / Twitter", short: "X", href: "https://x.com/theshuchisingh" },
  { label: "YouTube", short: "YT", href: "https://www.youtube.com/user/shuchikalra" },
];

export const NAV = [
  { label: "About", href: "#about" },
  { label: "Consulting", href: "#services" },
  { label: "Author Mentorship", href: "#mentorship" },
  { label: "Speaking", href: "#speaking" },
  { label: "Books", href: "#books" },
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
    meta: "For businesses",
    title: "Brand Consultancy",
    icon: "/icons/strategy.svg",
    text: "Strategic advisory for businesses looking to build, reposition or grow their brands.",
    tags: ["Brand positioning", "Brand architecture", "Marketing strategy", "Communication"],
    tone: "pink",
    href: "#contact",
  },
  {
    num: "02",
    meta: "For marketing teams",
    title: "Content & Creative Strategy",
    icon: "/icons/identity.svg",
    text: "Building effective content ecosystems, integrated campaigns and creative capabilities.",
    tags: ["Content audits", "Campaigns", "Creative direction", "Content operations"],
    tone: "lime",
    href: "#contact",
  },
  {
    num: "03",
    meta: "For aspiring authors",
    title: "1:1 Author Mentorship",
    icon: "/icons/content.svg",
    text: "Personalised guidance from someone who has navigated the writing and publishing industry firsthand.",
    tags: ["Book development", "Manuscript guidance", "Publishing", "Author branding"],
    tone: "blue",
    href: "#contact",
    id: "mentorship",
  },
  {
    num: "04",
    meta: "For organisations",
    title: "Speaking & Workshops",
    icon: "/icons/launch.svg",
    text: "Keynotes, panel discussions and interactive sessions that bring together professional expertise and lived experience.",
    tags: ["Branding", "Creativity", "Burnout", "Writing", "Human behaviour"],
    tone: "violet",
    href: "#speaking",
  },
];

export const SPEAKING_TOPICS = [
  {
    chip: "Brands",
    title: "Brands & Storytelling",
    text: "Brand building, marketing and the psychology of consumers.",
    tags: ["Brand building", "Marketing", "Consumer psychology"],
  },
  {
    chip: "Energy",
    title: "Burnout & Beyond",
    text: "Energy management, ambition and sustainable performance.",
    tags: ["Energy", "Ambition", "Performance"],
  },
  {
    chip: "Future",
    title: "Creativity & AI",
    text: "Creative thinking and the changing nature of work.",
    tags: ["Creative thinking", "Future of work"],
  },
  {
    chip: "Books",
    title: "Writing & Publishing",
    text: "The business and craft of being an author.",
    tags: ["Craft", "Publishing", "Author branding"],
  },
];

export const STATS = [
  { value: "20+", label: "years in brand, marketing and creative leadership", tone: "lime" },
  { value: "8", label: "books across fiction, non-fiction and poetry", tone: "pink-pastel" },
  { value: "3", label: "ways to work together: consulting, mentorship, speaking", tone: "blue" },
  { value: "1", label: "podcast: Bluntly Yours, on modern living", tone: "pink" },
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
    q: "What kind of businesses do you consult with?",
    a: "Businesses that want to build, reposition or grow their brand, from founder-led companies to large organisations and their marketing teams. If your brand is doing a lot but nothing seems to stick, we should talk.",
  },
  {
    q: "Do you offer ongoing strategic advisory?",
    a: "Yes. Alongside defined projects, I work with a small number of businesses on an ongoing advisory basis, as a strategic partner to founders, leadership and marketing teams.",
  },
  {
    q: "How does one-on-one author mentorship work?",
    a: "We begin with where you are, an idea, a draft or a finished manuscript, and build a structured roadmap from there: book development, manuscript guidance, publishing and author branding, at a pace that suits you.",
  },
  {
    q: "Can you help me navigate the traditional publishing process?",
    a: "Yes. I’ve published across genres with leading publishing houses, so I can help you understand how the industry works, prepare your submission and think about how your book will reach readers.",
  },
  {
    q: "What topics do you speak on?",
    a: "Brands and storytelling, burnout and sustainable performance, creativity and AI, and writing and publishing. I speak at corporate events, conferences, literary festivals, panels and podcasts.",
  },
  {
    q: "Do you conduct corporate workshops?",
    a: "Yes. I run interactive workshops and masterclasses for leadership teams, marketing professionals and aspiring writers, including sessions built around Switch On Your Energy Saving Mode.",
  },
];

export const FLIPS = [
  {
    before: "“Our brand is doing everything, but nothing seems to be sticking.”",
    after: "A distinctive positioning and a clear roadmap for your brand.",
    label: "Brand consultancy",
    icon: "📣",
    tone: "pink",
  },
  {
    before: "“We create a lot of content, but we’re not sure what it’s doing for the business.”",
    after: "A cohesive content strategy that serves a business objective.",
    label: "Content strategy",
    icon: "📊",
    tone: "lime",
  },
  {
    before: "“I have a book in me, but I don’t know where to start.”",
    after: "A structured roadmap from concept to manuscript and publishing.",
    label: "Author mentorship",
    icon: "✍️",
    tone: "blue",
  },
  {
    before: "“My team is constantly busy, but everyone’s running on empty.”",
    after: "A better understanding of how energy, creativity and performance are connected.",
    label: "Workshops",
    icon: "🔋",
    tone: "hot",
  },
];

export const CREDENTIALS = [
  {
    title: "20+ years in brand & marketing",
    text: "Brand strategy and creative leadership across organisations including Medanta, Apollo 24|7 and MakeMyTrip.",
    tone: "lime",
    icon: "/icons/strategy.svg",
  },
  {
    title: "Bestselling author",
    text: "Published with leading publishing houses including Penguin, Rupa and Simon & Schuster, across fiction, non-fiction and poetry.",
    tone: "pink",
    icon: "/icons/content.svg",
  },
  {
    title: "Speaker & psychology postgraduate",
    text: "Conversations at the intersection of business, creativity, human behaviour and modern living.",
    tone: "blue",
    icon: "/icons/launch.svg",
  },
];
