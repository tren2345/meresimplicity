// ─── Core Entities ───────────────────────────────────────────────────────────

export type Category =
  | 'food'
  | 'tutors'
  | 'tech'
  | 'design'
  | 'clothing'
  | 'beauty'
  | 'photography'
  | 'printing'
  | 'transport'
  | 'other'

export interface CategoryMeta {
  id: Category
  label: string
  emoji: string
  description: string
  color: string  // tailwind bg class
  count: number
}

export interface Review {
  id: string
  author: string
  avatar: string
  rating: number // 1-5
  text: string
  date: string
}

export interface PriceItem {
  name: string
  description?: string
  price: string
}

export interface GalleryImage {
  src: string
  alt: string
}

export interface SocialLinks {
  whatsapp?: string
  instagram?: string
  tiktok?: string
  facebook?: string
  twitter?: string
  email?: string
}

export interface OpeningHours {
  day: string
  hours: string
}

// ─── Business ─────────────────────────────────────────────────────────────────

export interface Business {
  id: string
  name: string
  tagline: string
  description: string
  category: Category
  logo: string         // emoji or image path
  coverColor: string   // tailwind gradient classes
  owner: string
  campus: string
  location: string     // e.g. "Res Block C, Room 12"
  phone: string
  social: SocialLinks
  rating: number
  reviewCount: number
  reviews: Review[]
  priceList: PriceItem[]
  gallery: GalleryImage[]
  openingHours: OpeningHours[]
  tags: string[]
  isVerified: boolean
  isFeatured: boolean
  isNew: boolean
  views: number
  joinedDate: string
}

// ─── Tutor ────────────────────────────────────────────────────────────────────

export interface Availability {
  day: string
  slots: string[]
}

export interface Tutor {
  id: string
  name: string
  avatar: string        // emoji or image path
  coverColor: string
  subjects: string[]
  modules: string[]
  yearLevel: string     // e.g. "3rd Year"
  faculty: string
  pricePerHour: string
  availability: Availability[]
  mode: 'Online' | 'In-Person' | 'Both'
  rating: number
  reviewCount: number
  reviews: Review[]
  bio: string
  phone: string
  social: SocialLinks
  campus: string
  isVerified: boolean
  isFeatured: boolean
  totalSessions: number
  joinedDate: string
}

// ─── Deal ─────────────────────────────────────────────────────────────────────

export interface Deal {
  id: string
  businessId: string
  businessName: string
  businessLogo: string
  title: string
  description: string
  discount: string     // e.g. "20% OFF" or "Buy 2 Get 1"
  originalPrice?: string
  dealPrice?: string
  expiresAt: string
  category: Category
  phone: string
  coverColor: string
  isHot: boolean
}

// ─── Event ────────────────────────────────────────────────────────────────────

export interface CampusEvent {
  id: string
  title: string
  description: string
  date: string
  time: string
  location: string
  organizer: string
  type: 'market' | 'workshop' | 'tutor' | 'networking' | 'competition'
  emoji: string
  rsvpLink?: string
}

// ─── Activity Feed ────────────────────────────────────────────────────────────

export interface FeedItem {
  id: string
  emoji: string
  text: string
  time: string
  link?: string
  linkText?: string
}

// ─── Resources ────────────────────────────────────────────────────────────────

export interface Resource {
  id: string
  title: string
  description: string
  emoji: string
  type: 'calculator' | 'template' | 'guide' | 'funding'
  link?: string
}

// ─── Leaderboard ─────────────────────────────────────────────────────────────

export interface LeaderboardEntry {
  rank: number
  name: string
  logo: string
  category: string
  metric: string    // e.g. "4.9 ★" or "312 views"
  badge: string     // e.g. "Top Tutor"
  id: string
}
