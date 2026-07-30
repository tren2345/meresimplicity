import type {
  CategoryMeta, Business, Tutor, Deal, CampusEvent, FeedItem, Resource, LeaderboardEntry
} from './types'

// ─── Categories ───────────────────────────────────────────────────────────────

export const categories: CategoryMeta[] = [
  { id: 'food',         label: 'Food & Snacks',     emoji: '🍔', description: 'Meals, snacks, drinks & home-cooked food',  color: 'from-orange-400 to-red-500',   count: 12 },
  { id: 'tutors',       label: 'Tutors',             emoji: '📚', description: 'Academic support & private tutoring',       color: 'from-blue-400 to-indigo-600',  count: 24 },
  { id: 'tech',         label: 'Tech Services',      emoji: '💻', description: 'Repairs, software & IT help',               color: 'from-slate-600 to-slate-900',  count: 7  },
  { id: 'design',       label: 'Design & Creative',  emoji: '🎨', description: 'Logos, flyers, video & content creation',   color: 'from-purple-400 to-pink-500',  count: 9  },
  { id: 'clothing',     label: 'Clothing',           emoji: '👕', description: 'Fashion, custom print & campus wear',       color: 'from-teal-400 to-cyan-600',    count: 5  },
  { id: 'beauty',       label: 'Beauty',             emoji: '💇', description: 'Hair, nails, braids & grooming',            color: 'from-rose-400 to-pink-600',    count: 8  },
  { id: 'photography',  label: 'Photography',        emoji: '📷', description: 'Portraits, events & content photos',        color: 'from-amber-400 to-orange-500', count: 4  },
  { id: 'printing',     label: 'Printing',           emoji: '🖨',  description: 'Assignments, banners & merchandise',        color: 'from-gray-500 to-gray-800',    count: 3  },
  { id: 'transport',    label: 'Transport',          emoji: '🚗', description: 'Lifts, errands & campus deliveries',        color: 'from-green-400 to-emerald-600',count: 6  },
  { id: 'other',        label: 'Other Services',     emoji: '🛠', description: 'Cleaning, errands & more',                 color: 'from-violet-400 to-purple-600',count: 11 },
]

// ─── Businesses ───────────────────────────────────────────────────────────────

export const businesses: Business[] = [
  {
    id: 'siphos-kitchen',
    name: "Sipho's Kitchen",
    tagline: 'Home-cooked meals, straight from the res',
    description: "We bring the taste of home to campus. Daily specials, hearty pap, grilled chicken, and cold drinks. No more suffering through dining hall food — Sipho's Kitchen has you covered Mon–Sat.",
    category: 'food',
    logo: '🍲',
    coverColor: 'from-orange-400 via-red-400 to-rose-500',
    owner: 'Sipho Ndlovu',
    campus: 'University of Johannesburg',
    location: 'Res Block C, Room 14',
    phone: '+27 71 234 5678',
    social: { whatsapp: '27712345678', instagram: 'siphos_kitchen' },
    rating: 4.8,
    reviewCount: 47,
    reviews: [
      { id: 'r1', author: 'Thando M.', avatar: '👩🏾', rating: 5, text: 'Best pap on campus. Period. 10/10 would order again!', date: '2 days ago' },
      { id: 'r2', author: 'Lebo K.', avatar: '👦🏿', rating: 5, text: 'The chicken is insane bro. Affordable and filling.', date: '1 week ago' },
      { id: 'r3', author: 'Aisha P.', avatar: '👩🏽', rating: 4, text: 'Always fresh, always on time. Love supporting Sipho!', date: '2 weeks ago' },
    ],
    priceList: [
      { name: 'Daily Special',       price: 'R35',  description: 'Changes daily — always a full meal' },
      { name: 'Pap & Chicken',       price: 'R45',  description: 'Quarter chicken, pap & chakalaka' },
      { name: 'Vetkoek (x2)',        price: 'R20'  },
      { name: 'Cold Drink',          price: 'R15'  },
      { name: 'Full Combo Meal',     price: 'R55',  description: 'Pap, protein, salad & drink' },
    ],
    gallery: [],
    openingHours: [
      { day: 'Monday – Friday', hours: '12:00 – 18:00' },
      { day: 'Saturday',        hours: '11:00 – 15:00' },
      { day: 'Sunday',          hours: 'Closed' },
    ],
    tags: ['Food', 'Lunch', 'Affordable', 'Homemade'],
    isVerified: true, isFeatured: true, isNew: false,
    views: 312, joinedDate: '2025-02-01',
  },
  {
    id: 'pixel-studio',
    name: 'Pixel Studio',
    tagline: 'Professional design that moves your brand',
    description: 'We create logos, flyers, social media content, and full brand identities — tailored for student businesses, campus clubs, and events. Fast turnaround, no hidden fees.',
    category: 'design',
    logo: '🎨',
    coverColor: 'from-purple-500 via-violet-500 to-indigo-600',
    owner: 'Keamo Sithole',
    campus: 'University of Johannesburg',
    location: 'Online (DMs open 24/7)',
    phone: '+27 82 345 6789',
    social: { whatsapp: '27823456789', instagram: 'pixel.studio_sa', tiktok: 'pixelstudio' },
    rating: 4.9,
    reviewCount: 63,
    reviews: [
      { id: 'r1', author: 'Mpho T.', avatar: '👩🏾', rating: 5, text: 'Got my logo in 24 hours and it was fire. Definitely using again.', date: '3 days ago' },
      { id: 'r2', author: 'James O.', avatar: '👦🏾', rating: 5, text: 'Best designer on campus, no competition.', date: '1 week ago' },
    ],
    priceList: [
      { name: 'Logo Design',          price: 'R250',  description: 'PNG + SVG files, 2 revisions' },
      { name: 'Flyer (Digital)',       price: 'R120'  },
      { name: 'Social Media Pack',    price: 'R350',  description: '5 posts + story templates' },
      { name: 'Full Brand Identity',  price: 'R800',  description: 'Logo, colors, fonts, business card' },
      { name: 'CV Design',            price: 'R150'  },
    ],
    gallery: [],
    openingHours: [
      { day: 'Monday – Saturday', hours: 'DMs open 08:00 – 22:00' },
      { day: 'Sunday',            hours: 'Emergency orders only' },
    ],
    tags: ['Design', 'Logo', 'Branding', 'Flyers', 'Social Media'],
    isVerified: true, isFeatured: true, isNew: false,
    views: 487, joinedDate: '2024-11-15',
  },
  {
    id: 'quick-fix-tech',
    name: 'QuickFix Tech',
    tagline: 'Laptop & phone repairs while you wait',
    description: 'Cracked screen? Slow laptop? Virus? Bring it to QuickFix. Most repairs done same day. We also sell laptop accessories, flash drives, and phone cases at student prices.',
    category: 'tech',
    logo: '💻',
    coverColor: 'from-slate-600 via-slate-700 to-gray-900',
    owner: 'Ayanda Mokoena',
    campus: 'University of Johannesburg',
    location: 'Library Ground Floor, Study Bay 3',
    phone: '+27 63 456 7890',
    social: { whatsapp: '27634567890' },
    rating: 4.7,
    reviewCount: 29,
    reviews: [
      { id: 'r1', author: 'Siya R.', avatar: '👦🏾', rating: 5, text: 'Fixed my screen in 2 hours. Cheap and reliable!', date: '5 days ago' },
    ],
    priceList: [
      { name: 'Screen Repair (phone)', price: 'From R350' },
      { name: 'Laptop Cleaning',      price: 'R80' },
      { name: 'Virus Removal',        price: 'R120' },
      { name: 'Data Recovery',        price: 'R200' },
      { name: 'RAM Upgrade',          price: 'R150 + parts' },
    ],
    gallery: [],
    openingHours: [
      { day: 'Monday – Friday', hours: '08:00 – 17:00' },
      { day: 'Saturday',        hours: '09:00 – 13:00' },
    ],
    tags: ['Tech', 'Repairs', 'Phones', 'Laptops'],
    isVerified: true, isFeatured: false, isNew: false,
    views: 198, joinedDate: '2025-01-10',
  },
  {
    id: 'glow-up-beauty',
    name: 'Glow Up Beauty',
    tagline: 'Look your best without leaving campus',
    description: "Full hair, nails, braids, and makeup services — all done in the comfort of your room or ours. We use premium products and guarantee you'll leave feeling like a 10.",
    category: 'beauty',
    logo: '💇',
    coverColor: 'from-rose-400 via-pink-500 to-fuchsia-500',
    owner: 'Naledi Khumalo',
    campus: 'University of Johannesburg',
    location: 'Ladies Res, Block A Room 7',
    phone: '+27 79 567 8901',
    social: { whatsapp: '27795678901', instagram: 'glowup.beauty_uj' },
    rating: 4.9,
    reviewCount: 81,
    reviews: [
      { id: 'r1', author: 'Zanele M.', avatar: '👩🏾', rating: 5, text: 'My braids lasted 3 months! Worth every cent.', date: '1 week ago' },
      { id: 'r2', author: 'Precious S.', avatar: '👩🏽', rating: 5, text: 'She did my makeup for graduation and I looked STUNNING.', date: '3 weeks ago' },
    ],
    priceList: [
      { name: 'Knotless Braids',    price: 'R280 – R450', description: 'Depends on size & length' },
      { name: 'Cornrows',           price: 'R80' },
      { name: 'Gel Nails (full)',   price: 'R200' },
      { name: 'Nail Art (per nail)',price: 'R15' },
      { name: 'Makeup (full)',      price: 'R350' },
      { name: 'Makeup (natural)',   price: 'R200' },
    ],
    gallery: [],
    openingHours: [
      { day: 'Monday – Saturday', hours: 'By appointment (WhatsApp first)' },
      { day: 'Sunday',            hours: 'Closed' },
    ],
    tags: ['Beauty', 'Braids', 'Nails', 'Makeup'],
    isVerified: true, isFeatured: true, isNew: false,
    views: 541, joinedDate: '2024-09-01',
  },
  {
    id: 'capture-moments',
    name: 'Capture Moments',
    tagline: 'Your story, beautifully told',
    description: 'Professional photography for portraits, events, graduations, and social media content. Edited photos delivered within 48 hours. Also available for campus brand shoots.',
    category: 'photography',
    logo: '📷',
    coverColor: 'from-amber-400 via-orange-500 to-red-500',
    owner: 'Tebogo Dlamini',
    campus: 'University of Johannesburg',
    location: 'Available across campus',
    phone: '+27 84 678 9012',
    social: { whatsapp: '27846789012', instagram: 'capturemoments.sa' },
    rating: 4.8,
    reviewCount: 35,
    reviews: [
      { id: 'r1', author: 'Lindo Z.', avatar: '👩🏾', rating: 5, text: 'My LinkedIn photos have gotten so many compliments. Amazing work!', date: '4 days ago' },
    ],
    priceList: [
      { name: 'Portrait Session (30 min)', price: 'R250', description: '10 edited photos' },
      { name: 'Event Coverage (2 hrs)',   price: 'R500' },
      { name: 'Graduation Photos',        price: 'R350', description: '15 edited photos' },
      { name: 'Content Creator Package', price: 'R600', description: '30 min + 20 photos + 3 reels' },
    ],
    gallery: [],
    openingHours: [
      { day: 'Mon – Sun', hours: 'By appointment' },
    ],
    tags: ['Photography', 'Portraits', 'Events', 'Content'],
    isVerified: false, isFeatured: false, isNew: true,
    views: 89, joinedDate: '2025-07-20',
  },
  {
    id: 'campus-rides',
    name: 'Campus Rides',
    tagline: 'Safe, affordable lifts around Jo\'burg',
    description: 'Need a lift to Pick n Pay, the mall, or off-campus appointments? Campus Rides connects you with trusted student drivers. Book via WhatsApp in seconds.',
    category: 'transport',
    logo: '🚗',
    coverColor: 'from-green-400 via-emerald-500 to-teal-600',
    owner: 'Sifiso Mthembu',
    campus: 'University of Johannesburg',
    location: 'Main Gate (pickup available)',
    phone: '+27 76 789 0123',
    social: { whatsapp: '27767890123' },
    rating: 4.6,
    reviewCount: 52,
    reviews: [
      { id: 'r1', author: 'Karabo N.', avatar: '👦🏾', rating: 5, text: 'Always on time and super affordable. My go-to.', date: '2 days ago' },
    ],
    priceList: [
      { name: 'Campus to Eastgate',   price: 'R40 / person' },
      { name: 'Campus to Sandton',    price: 'R60 / person' },
      { name: 'Grocery Run (return)', price: 'R80 / person' },
      { name: 'Airport Drop',         price: 'From R250' },
    ],
    gallery: [],
    openingHours: [
      { day: 'Monday – Sunday', hours: '06:00 – 22:00' },
    ],
    tags: ['Transport', 'Lifts', 'Errands'],
    isVerified: true, isFeatured: false, isNew: false,
    views: 267, joinedDate: '2025-03-15',
  },
  {
    id: 'print-hub',
    name: 'Print Hub UJ',
    tagline: 'Assignments, banners & merch printed fast',
    description: 'Black & white or colour printing at student-friendly prices. We also do binding, lamination, campus event banners, and custom merchandise. Walk-in or WhatsApp order.',
    category: 'printing',
    logo: '🖨',
    coverColor: 'from-gray-500 via-gray-700 to-gray-900',
    owner: 'Busisiwe Nkosi',
    campus: 'University of Johannesburg',
    location: 'Student Centre, Shop 4',
    phone: '+27 61 890 1234',
    social: { whatsapp: '27618901234' },
    rating: 4.5,
    reviewCount: 18,
    reviews: [],
    priceList: [
      { name: 'B&W Print (per page)',   price: 'R1.50' },
      { name: 'Colour Print (per page)',price: 'R4' },
      { name: 'Binding',                price: 'R10' },
      { name: 'A3 Banner',              price: 'R80' },
      { name: 'T-Shirt Print (1 side)', price: 'R120' },
    ],
    gallery: [],
    openingHours: [
      { day: 'Monday – Friday', hours: '08:00 – 17:00' },
      { day: 'Saturday',        hours: '09:00 – 12:00' },
    ],
    tags: ['Printing', 'Assignments', 'Banners'],
    isVerified: true, isFeatured: false, isNew: false,
    views: 145, joinedDate: '2025-01-20',
  },
  {
    id: 'sarah-fits',
    name: "Sarah's Fits",
    tagline: 'Campus fashion that hits different',
    description: 'Custom-printed hoodies, tees, tracksuits, and accessories. Perfect for society merch, friend groups, or just treating yourself. Small minimums, big quality.',
    category: 'clothing',
    logo: '👕',
    coverColor: 'from-teal-400 via-cyan-500 to-sky-600',
    owner: 'Sarah Botha',
    campus: 'University of Johannesburg',
    location: 'Girls Res Block B, Room 22',
    phone: '+27 72 901 2345',
    social: { whatsapp: '27729012345', instagram: 'sarahfits.uj' },
    rating: 4.7,
    reviewCount: 41,
    reviews: [
      { id: 'r1', author: 'Dudu P.', avatar: '👩🏾', rating: 5, text: 'Ordered hoodies for our whole society. They came out perfect!!', date: '1 week ago' },
    ],
    priceList: [
      { name: 'Custom Hoodie',     price: 'R280' },
      { name: 'Custom T-Shirt',    price: 'R180' },
      { name: 'Custom Tracksuit',  price: 'R450' },
      { name: 'Bucket Hat',        price: 'R120' },
    ],
    gallery: [],
    openingHours: [
      { day: 'By order',           hours: 'WhatsApp to order, 3-5 day delivery' },
    ],
    tags: ['Clothing', 'Custom', 'Hoodies', 'Merch'],
    isVerified: false, isFeatured: false, isNew: true,
    views: 123, joinedDate: '2025-07-01',
  },
]

// ─── Tutors ───────────────────────────────────────────────────────────────────

export const tutors: Tutor[] = [
  {
    id: 'tutor-thandi',
    name: 'Thandi Mahlangu',
    avatar: '👩🏾',
    coverColor: 'from-blue-500 via-indigo-500 to-violet-600',
    subjects: ['Accounting', 'Financial Management'],
    modules: ['ACC1A1E', 'ACC2A2E', 'FIN3A1E'],
    yearLevel: '3rd Year BCom Accounting',
    faculty: 'Faculty of Business and Economics',
    pricePerHour: 'R80',
    availability: [
      { day: 'Monday',    slots: ['13:00', '15:00', '17:00'] },
      { day: 'Wednesday', slots: ['10:00', '14:00'] },
      { day: 'Friday',    slots: ['09:00', '11:00'] },
    ],
    mode: 'Both',
    rating: 4.9,
    reviewCount: 34,
    reviews: [
      { id: 'r1', author: 'Lemo S.', avatar: '👦🏾', rating: 5, text: 'Thandi explained debits and credits so simply. Passed my test!', date: '3 days ago' },
      { id: 'r2', author: 'Priya N.', avatar: '👩🏽', rating: 5, text: 'She makes accounting feel easy. Highly recommend!', date: '2 weeks ago' },
    ],
    bio: 'Passionate about making accounting accessible. I break down complex concepts into simple steps. I have helped 30+ students pass ACC1A1E this semester alone.',
    phone: '+27 73 123 4567',
    social: { whatsapp: '27731234567' },
    campus: 'University of Johannesburg',
    isVerified: true,
    isFeatured: true,
    totalSessions: 142,
    joinedDate: '2024-07-01',
  },
  {
    id: 'tutor-kwame',
    name: 'Kwame Asante',
    avatar: '👦🏾',
    coverColor: 'from-emerald-500 via-teal-500 to-cyan-600',
    subjects: ['Mathematics', 'Statistics', 'Calculus'],
    modules: ['MAT1A1E', 'MAT2A1E', 'STA1A1E'],
    yearLevel: '4th Year BSc Applied Mathematics',
    faculty: 'Faculty of Science',
    pricePerHour: 'R90',
    availability: [
      { day: 'Tuesday',   slots: ['08:00', '10:00', '14:00'] },
      { day: 'Thursday',  slots: ['09:00', '13:00', '16:00'] },
      { day: 'Saturday',  slots: ['10:00', '12:00'] },
    ],
    mode: 'Both',
    rating: 4.8,
    reviewCount: 58,
    reviews: [
      { id: 'r1', author: 'Santi M.', avatar: '👦🏽', rating: 5, text: 'I was failing maths and now I actually understand it. Best investment.', date: '1 week ago' },
    ],
    bio: "Maths doesn't have to be scary. I use visual techniques and real-world examples to make concepts stick. Specializing in 1st and 2nd year university mathematics.",
    phone: '+27 81 234 5678',
    social: { whatsapp: '27812345678' },
    campus: 'University of Johannesburg',
    isVerified: true,
    isFeatured: true,
    totalSessions: 213,
    joinedDate: '2024-02-15',
  },
  {
    id: 'tutor-amara',
    name: 'Amara Osei',
    avatar: '👩🏽',
    coverColor: 'from-pink-400 via-rose-500 to-red-500',
    subjects: ['English', 'Academic Writing', 'Communication'],
    modules: ['ENG1A1E', 'COM1A1E', 'ENGL2B'],
    yearLevel: '3rd Year BA English Language',
    faculty: 'Faculty of Humanities',
    pricePerHour: 'R70',
    availability: [
      { day: 'Monday',    slots: ['09:00', '11:00', '15:00'] },
      { day: 'Wednesday', slots: ['12:00', '14:00', '16:00'] },
      { day: 'Friday',    slots: ['10:00', '12:00'] },
    ],
    mode: 'Online',
    rating: 4.7,
    reviewCount: 22,
    reviews: [
      { id: 'r1', author: 'Bianca F.', avatar: '👩🏼', rating: 5, text: 'My essays have improved so much. She gives great feedback.', date: '5 days ago' },
    ],
    bio: 'I help students write with clarity and confidence. From essay structure to grammar, I cover it all. Also offer essay review services.',
    phone: '+27 76 345 6789',
    social: { whatsapp: '27763456789' },
    campus: 'University of Johannesburg',
    isVerified: false,
    isFeatured: false,
    totalSessions: 67,
    joinedDate: '2025-03-10',
  },
]

// ─── Deals ────────────────────────────────────────────────────────────────────

export const deals: Deal[] = [
  {
    id: 'deal-1',
    businessId: 'siphos-kitchen',
    businessName: "Sipho's Kitchen",
    businessLogo: '🍲',
    title: 'Thursday Hunger Buster',
    description: 'Every Thursday — pap, chicken & cold drink combo',
    discount: '20% OFF',
    originalPrice: 'R55',
    dealPrice: 'R44',
    expiresAt: 'Every Thursday',
    category: 'food',
    phone: '+27 71 234 5678',
    coverColor: 'from-orange-400 to-red-500',
    isHot: true,
  },
  {
    id: 'deal-2',
    businessId: 'glow-up-beauty',
    businessName: 'Glow Up Beauty',
    businessLogo: '💇',
    title: 'Student Nails Special',
    description: 'Full set gel nails — student price every Monday & Tuesday',
    discount: 'R180',
    originalPrice: 'R200',
    dealPrice: 'R180',
    expiresAt: 'Mon & Tue only',
    category: 'beauty',
    phone: '+27 79 567 8901',
    coverColor: 'from-rose-400 to-fuchsia-500',
    isHot: false,
  },
  {
    id: 'deal-3',
    businessId: 'pixel-studio',
    businessName: 'Pixel Studio',
    businessLogo: '🎨',
    title: 'Semester Starter Pack',
    description: 'Logo + flyer + social media template bundle',
    discount: 'Save R120',
    originalPrice: 'R620',
    dealPrice: 'R500',
    expiresAt: 'This month only',
    category: 'design',
    phone: '+27 82 345 6789',
    coverColor: 'from-purple-400 to-indigo-600',
    isHot: true,
  },
  {
    id: 'deal-4',
    businessId: 'print-hub',
    businessName: 'Print Hub UJ',
    businessLogo: '🖨',
    title: 'Assignment Bundle',
    description: '20 pages B&W + colour cover + binding',
    discount: 'Bundle Deal',
    originalPrice: 'R45',
    dealPrice: 'R35',
    expiresAt: 'Always available',
    category: 'printing',
    phone: '+27 61 890 1234',
    coverColor: 'from-gray-500 to-gray-800',
    isHot: false,
  },
]

// ─── Events ───────────────────────────────────────────────────────────────────

export const events: CampusEvent[] = [
  {
    id: 'event-1',
    title: 'Campus Pop-Up Market',
    description: 'Support student businesses at our monthly pop-up. Food, fashion, services and more — all in one place.',
    date: '2025-08-08',
    time: '10:00 – 16:00',
    location: 'Main Quad, UJ Auckland Park',
    organizer: 'SRC Entrepreneurship Committee',
    type: 'market',
    emoji: '🛍',
    rsvpLink: '#',
  },
  {
    id: 'event-2',
    title: 'How to Price Your Services',
    description: 'A practical workshop on setting prices, calculating profit, and avoiding common pricing mistakes as a student entrepreneur.',
    date: '2025-08-12',
    time: '14:00 – 16:00',
    location: 'Lecture Hall B, Arts Building',
    organizer: 'Mere Simplicity x EntreSoC',
    type: 'workshop',
    emoji: '📊',
    rsvpLink: '#',
  },
  {
    id: 'event-3',
    title: 'Accounting Bootcamp',
    description: 'Intensive 2-hour session covering ACC1A1E fundamentals. Limited to 15 students. Bring your notes.',
    date: '2025-08-14',
    time: '09:00 – 11:00',
    location: 'Library Study Room 3',
    organizer: 'Thandi Mahlangu (Hub Tutor)',
    type: 'tutor',
    emoji: '📚',
    rsvpLink: '#',
  },
  {
    id: 'event-4',
    title: 'Student Business Pitch Night',
    description: 'Pitch your campus business to a panel of mentors. Top 3 winners get free marketing support from Mere Simplicity.',
    date: '2025-08-22',
    time: '18:00 – 21:00',
    location: 'UJ Engineering Auditorium',
    organizer: 'Mere Simplicity',
    type: 'competition',
    emoji: '🏆',
    rsvpLink: '#',
  },
]

// ─── Activity Feed ────────────────────────────────────────────────────────────

export const feedItems: FeedItem[] = [
  { id: 'f1', emoji: '📢', text: 'Thandi just launched Accounting tutoring sessions — spots filling fast!', time: '2 min ago', link: '/hub/business/tutor-thandi', linkText: 'Book now' },
  { id: 'f2', emoji: '🍟', text: 'Sipho has 20% off his Thursday combo meal deal today.', time: '15 min ago', link: '/hub/deals', linkText: 'Grab the deal' },
  { id: 'f3', emoji: '🎨', text: 'Pixel Studio just dropped a new semester design bundle — R500 for logo, flyer & social templates.', time: '1 hr ago', link: '/hub/business/pixel-studio', linkText: 'View offer' },
  { id: 'f4', emoji: '🚀', text: "Sarah's Fits is new on the Hub! Custom hoodies from R280.", time: '2 hrs ago', link: '/hub/business/sarah-fits', linkText: 'See profile' },
  { id: 'f5', emoji: '📷', text: 'Capture Moments now offers content creator packages for R600.', time: '4 hrs ago', link: '/hub/business/capture-moments', linkText: 'Learn more' },
  { id: 'f6', emoji: '⭐', text: 'Glow Up Beauty just received her 80th 5-star review!', time: '6 hrs ago', link: '/hub/business/glow-up-beauty', linkText: 'View profile' },
  { id: 'f7', emoji: '📚', text: 'Kwame is now accepting Saturday morning maths sessions.', time: '1 day ago', link: '/hub/business/tutor-kwame', linkText: 'Book a session' },
  { id: 'f8', emoji: '🏆', text: 'Campus Business Pitch Night announced for August 22nd!', time: '1 day ago', link: '/hub/events', linkText: 'RSVP now' },
]

// ─── Resources ────────────────────────────────────────────────────────────────

export const resources: Resource[] = [
  { id: 'res-1', title: 'Pricing Calculator', description: 'Enter your costs and desired profit margin to calculate the perfect selling price.', emoji: '🧮', type: 'calculator' },
  { id: 'res-2', title: 'Profit Calculator',  description: 'Track your revenue, costs, and net profit in one simple tool.', emoji: '📈', type: 'calculator' },
  { id: 'res-3', title: 'Invoice Template',   description: 'Professional invoice template ready to fill in and send. Free download.', emoji: '📄', type: 'template' },
  { id: 'res-4', title: 'Business Plan Template', description: 'Simple 1-page business plan for campus entrepreneurs.', emoji: '📋', type: 'template' },
  { id: 'res-5', title: 'Social Media Guide',  description: 'How to grow your campus business on Instagram and TikTok — beginner guide.', emoji: '📱', type: 'guide' },
  { id: 'res-6', title: 'Branding 101',        description: 'Understanding colours, fonts, logos, and consistent branding for your brand.', emoji: '🎨', type: 'guide' },
  { id: 'res-7', title: 'SEFA Funding Guide',  description: 'Step-by-step guide to applying for SEFA small business funding.', emoji: '💰', type: 'funding' },
  { id: 'res-8', title: 'NYDA Grant Guide',    description: 'How to apply for NYDA business grants as a young entrepreneur.', emoji: '🏦', type: 'funding' },
]

// ─── Leaderboard ──────────────────────────────────────────────────────────────

export const leaderboard: LeaderboardEntry[] = [
  { rank: 1, name: 'Glow Up Beauty',     logo: '💇', category: 'Beauty',      metric: '4.9 ★ (81 reviews)', badge: '👑 Most Recommended', id: 'glow-up-beauty'   },
  { rank: 2, name: 'Pixel Studio',       logo: '🎨', category: 'Design',      metric: '487 profile views',   badge: '🔥 Most Viewed',      id: 'pixel-studio'     },
  { rank: 3, name: 'Thandi Mahlangu',    logo: '👩🏾', category: 'Tutors',    metric: '142 sessions',        badge: '📚 Top Tutor',        id: 'tutor-thandi'     },
  { rank: 4, name: "Sipho's Kitchen",    logo: '🍲', category: 'Food',        metric: '4.8 ★ (47 reviews)', badge: '🍔 Top Food Vendor',  id: 'siphos-kitchen'   },
  { rank: 5, name: 'Kwame Asante',       logo: '👦🏾', category: 'Tutors',    metric: '213 sessions',        badge: '⚡ Fastest Growing',  id: 'tutor-kwame'      },
  { rank: 6, name: 'Campus Rides',       logo: '🚗', category: 'Transport',   metric: '4.6 ★ (52 reviews)', badge: '🚗 Best Transport',   id: 'campus-rides'     },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function getBusinessById(id: string) {
  return businesses.find(b => b.id === id) ?? tutors.find(t => t.id === id) ?? null
}

export function getBusinessesByCategory(category: string) {
  return businesses.filter(b => b.category === category)
}

export function getFeaturedBusinesses() {
  return businesses.filter(b => b.isFeatured)
}

export function getNewBusinesses() {
  return businesses.filter(b => b.isNew)
}

export function getTrendingBusinesses() {
  return [...businesses].sort((a, b) => b.views - a.views).slice(0, 4)
}

export function searchBusinesses(query: string) {
  const q = query.toLowerCase()
  const biz = businesses.filter(b =>
    b.name.toLowerCase().includes(q) ||
    b.tags.some(t => t.toLowerCase().includes(q)) ||
    b.category.toLowerCase().includes(q)
  )
  const tut = tutors.filter(t =>
    t.name.toLowerCase().includes(q) ||
    t.subjects.some(s => s.toLowerCase().includes(q)) ||
    t.modules.some(m => m.toLowerCase().includes(q))
  )
  return { businesses: biz, tutors: tut }
}
