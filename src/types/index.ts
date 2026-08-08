export interface NavItem {
  label: string;
  href: string;
  children?: {
    title: string;
    description: string;
    href: string;
    icon?: string;
  }[];
}

export interface StatisticItem {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  description: string;
  iconName: string;
}

export interface TopicItem {
  id: string;
  title: string;
  slug: string;
  summary: string;
  category: string;
  iconName: string;
  image: string;
  keyFacts: string[];
}

export interface InitiativeItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  impactMetric: string;
  impactLabel: string;
  ctaText: string;
  ctaLink: string;
}

export interface NewsItem {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content?: string;
  category: 'Press Release' | 'Market Report' | 'Policy Update' | 'Industry Brief';
  date: string;
  readTime: string;
  author: string;
  image: string;
  featured?: boolean;
}

export interface EventItem {
  id: string;
  title: string;
  slug: string;
  date: string;
  time: string;
  location: string;
  type: 'In-Person' | 'Webinar' | 'Hybrid Summit';
  category: string;
  description: string;
  speakers: string[];
  image: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  logoUrl?: string;
  avatarUrl: string;
}

export interface PartnerItem {
  id: string;
  name: string;
  logoText: string;
  tier: 'Diamond' | 'Gigawatt' | 'Megawatt';
}

export interface LeadershipMember {
  id: string;
  name: string;
  title: string;
  bio: string;
  image: string;
  linkedin?: string;
}
