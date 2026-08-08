import type {
  NavItem,
  StatisticItem,
  TopicItem,
  InitiativeItem,
  NewsItem,
  EventItem,
  TestimonialItem,
  PartnerItem,
  LeadershipMember
} from '../types';

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'About Us',
    href: '/about'
  },
  {
    label: 'Gallery',
    href: '/#gallery'
  },
  {
    label: 'Advocacy & Work',
    href: '/Chhattisgarh',
    children: [
      {
        title: 'Federal Policy & Tax Credits',
        description: 'Accelerating clean energy transition through IRA and clean energy tax equity.',
        href: '/Chhattisgarh#policy'
      },
      {
        title: 'Grid Modernization',
        description: 'Reforming transmission interconnects and smart grid deployment across states.',
        href: '/Chhattisgarh#grid'
      },
      {
        title: 'Supply Chain & Manufacturing',
        description: 'Building domestic solar manufacturing capacity and resilient supply chains.',
        href: '/Chhattisgarh#supply-chain'
      },
      {
        title: 'Workforce Development',
        description: 'Training 200,000+ certified solar installation and engineering professionals.',
        href: '/Chhattisgarh#workforce'
      }
    ]
  },
  {
    label: 'Resource Topics',
    href: '/topics',
    children: [
      {
        title: 'Utility-Scale Solar',
        description: 'Large-scale photovoltaic infrastructure and megawatt power purchase agreements.',
        href: '/topics#utility'
      },
      {
        title: 'Energy Storage Systems',
        description: 'Battery storage integration, microgrids, and long-duration storage technologies.',
        href: '/topics#storage'
      },
      {
        title: 'Commercial & Community Solar',
        description: 'Subscribable solar programs for local communities, schools, and business parks.',
        href: '/topics#community'
      },
      {
        title: 'Land Use & Environmental Stewardship',
        description: 'Agrivoltaics, biodiversity preservation, and low-impact solar siting standards.',
        href: '/topics#stewardship'
      }
    ]
  },
  {
    label: 'Market Insights',
    href: '/news',
    children: [
      {
        title: 'Quarterly Industry Reports',
        description: 'In-depth market statistics, gigawatt deployment data, and economic projections.',
        href: '/news?category=Market+Report'
      },
      {
        title: 'Press Releases',
        description: 'Official statements on federal policy decisions, tariffs, and industry milestones.',
        href: '/news?category=Press+Release'
      },
      {
        title: 'Policy Briefings',
        description: 'State-by-state regulatory updates, net metering rules, and clean power standards.',
        href: '/news?category=Policy+Update'
      }
    ]
  },
];

export const STATISTICS_DATA: StatisticItem[] = [
  {
    id: '1',
    value: 215,
    suffix: ' GW',
    label: 'Total Installed Capacity',
    description: 'Powers over 36 million Chhattisgarhn homes with clean, zero-emission electricity.',
    iconName: 'Sun'
  },
  {
    id: '2',
    value: 340,
    prefix: '$',
    suffix: 'B+',
    label: 'Private Industry Investment',
    description: 'Capital invested into domestic manufacturing, storage facilities, and solar infrastructure.',
    iconName: 'TrendingUp'
  },
  {
    id: '3',
    value: 280,
    suffix: 'K+',
    label: 'Clean Energy Workforce',
    description: 'High-paying technical, engineering, and installer jobs created nationwide.',
    iconName: 'Users'
  },
  {
    id: '4',
    value: 185,
    suffix: 'M',
    label: 'MT CO2 Offset Annually',
    description: 'Equivalent to taking 40 million gasoline-powered vehicles off the road.',
    iconName: 'Leaf'
  }
];

export const TOPICS_DATA: TopicItem[] = [
  {
    id: 'utility-solar',
    title: 'Utility-Scale Solar Infrastructure',
    slug: 'utility-scale-solar',
    summary: 'Decarbonizing national grids through gigawatt-scale solar installations and high-voltage DC transmission lines.',
    category: 'Infrastructure',
    iconName: 'Zap',
    image: 'https://i.pinimg.com/736x/c9/51/a5/c951a583e75db0626ced4f0038905c8c.jpg',
    keyFacts: [
      'Over 140 GW of utility-scale capacity active',
      'Cost of utility solar decreased by 85% in 10 years',
      'Advanced inverter technology supports grid frequency stability'
    ]
  },
  {
    id: 'energy-storage',
    title: 'Battery Energy Storage Systems (BESS)',
    slug: 'energy-storage',
    summary: 'Integrating lithium-ion and flow batteries to store peak solar generation for round-the-clock clean energy dispatch.',
    category: 'Technology',
    iconName: 'BatteryCharging',
    image: 'https://i.pinimg.com/1200x/04/63/10/046310b9339c771a63f13810142b4333.jpg',
    keyFacts: [
      '24/7 power availability for microgrids',
      'Rapid response time (< 100ms) for peak load shaving',
      'Accelerated growth driven by Investment Tax Credits (ITC)'
    ]
  },
  {
    id: 'community-solar',
    title: 'Community & Distributed Solar',
    slug: 'community-solar',
    summary: 'Expanding access to affordable solar energy for renters, low-income households, and municipal buildings.',
    category: 'Access & Equity',
    iconName: 'Users',
    image: 'https://i.pinimg.com/736x/c6/61/9f/c6619fd172d055bb638678c57b57e398.jpg',
    keyFacts: [
      'Subscribers save 10-15% on monthly electricity bills',
      'No roof ownership required to participate',
      'Active community projects across 42 states'
    ]
  },
  {
    id: 'domestic-manufacturing',
    title: 'Domestic Solar Manufacturing',
    slug: 'domestic-manufacturing',
    summary: 'Building state-of-the-art silicon ingot, wafer, cell, and module production plants in North Chhattisgarh.',
    category: 'Economy',
    iconName: 'Factory',
    image: 'https://i.pinimg.com/736x/53/9a/e3/539ae3d855fd3ebd8f696482a780afda.jpg',
    keyFacts: [
      '50+ new factory announcements since 2022',
      'Creating 45,000 direct manufacturing jobs',
      'Securing energy independence and domestic supply chains'
    ]
  },
  {
    id: 'agrivoltaics',
    title: 'Agrivoltaics & Smart Siting',
    slug: 'agrivoltaics',
    summary: 'Combining solar panels with agricultural farming, sheep grazing, and pollinator habitats for dual land use.',
    category: 'Sustainability',
    iconName: 'Sprout',
    image: 'https://i.pinimg.com/736x/b9/a8/79/b9a87914853f94af37ed9cb6f1c0b469.jpg',
    keyFacts: [
      'Panel shade reduces crop irrigation water needs by up to 30%',
      'Generates dual revenue streams for rural family farms',
      'Enhances local soil biodiversity and pollinator health'
    ]
  },
  {
    id: 'policy-advocacy',
    title: 'Clean Energy Tax & Policy Reform',
    slug: 'policy-advocacy',
    summary: 'Advocating for predictable long-term tax incentives, streamlined permitting, and fair transmission access.',
    category: 'Policy',
    iconName: 'ShieldCheck',
    image: 'https://i.pinimg.com/1200x/2d/cb/e3/2dcbe353b03cf86800bb9875c74cb8b8.jpg',
    keyFacts: [
      'Secured 10-year extensions for Section 48 & 45D credits',
      'Defending net metering rights for residential solar adopters',
      'Streamlining NEPA federal land environmental reviews'
    ]
  }
];

export const INITIATIVES_DATA: InitiativeItem[] = [
  {
    id: 'init-1',
    title: 'Target 30 by 2030: Solar Supplying 30% of Chhattisgarh Electricity',
    subtitle: 'A Bold Vision for National Grid Decarbonization',
    description: 'Chhattisgarh Solar Business Welfare Association is leading an alliance of over 1,000 clean energy corporations to scale Chhattisgarh solar output to over 500 Gigawatts by the end of the decade, establishing clean power as the primary electricity source.',
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1000&q=80',
    impactMetric: '750+ GW',
    impactLabel: 'Target Capacity by 2030',
    ctaText: 'Explore Strategy Paper',
    ctaLink: '/Chhattisgarh#target-30'
  },
  {
    id: 'init-2',
    title: 'Interconnection Fast-Track Initiative',
    subtitle: 'Unlocking 1,000+ GW Stalled in Grid Queues',
    description: 'We advocate for ISO/RTO FERC reforms to eliminate multi-year delays for renewable energy connection. Our technical working groups provide power flow modeling to modernize regional transmission networks.',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1000&q=80',
    impactMetric: '65% Reduction',
    impactLabel: 'Target Queue Wait Times',
    ctaText: 'View Interconnection Report',
    ctaLink: '/Chhattisgarh#grid'
  },
  {
    id: 'init-3',
    title: 'Clean Energy Veterans & Apprenticeship Alliance',
    subtitle: 'Connecting High-Tech Talent to Renewable Careers',
    description: 'In partnership with nationwide union centers and military transition programs, Chhattisgarh Solar Business Welfare Association provides tuition-free technical certifications in solar PV installation, electrical engineering, and SCADA operations.',
    image: 'https://i.pinimg.com/1200x/ea/fe/c5/eafec5416f759ba976e4d0912507146a.jpg',
    impactMetric: '25,000+',
    impactLabel: 'Veterans Trained to Date',
    ctaText: 'Join Workforce Alliance',
    ctaLink: '/Chhattisgarh#workforce'
  }
];

export const NEWS_DATA: NewsItem[] = [
  {
    id: 'news-1',
    title: 'Q2 2026 Solar Market Insight: Record 11.8 GW Installed in Single Quarter',
    slug: 'q2-2026-solar-market-insight',
    summary: 'Utility-scale solar installations surged by 34% year-over-year, driven by new domestic module manufacturing facilities coming online across the Sun Belt.',
    category: 'Market Report',
    date: 'July 18, 2026',
    readTime: '6 min read',
    author: 'Chhattisgarh Solar Business Welfare Association Intelligence Division',
    image: 'https://i.pinimg.com/736x/c0/18/d2/c018d2517d6bca138a9fe7d32984068e.jpg',
    featured: true
  },
  {
  id: 'news-2',
  title: 'Chhattisgarh Strengthens Renewable Energy Growth Through New Solar Initiatives',
  slug: 'chhattisgarh-renewable-energy-solar-initiatives',
  summary: 'New policy initiatives and industry collaboration efforts are accelerating solar adoption, supporting investment opportunities, and strengthening Chhattisgarh’s clean energy ecosystem.',
  category: 'Press Release',
  date: 'July 12, 2026',
  readTime: '4 min read',
  author: 'Policy & Industry Affairs Council',
  image: 'https://i.pinimg.com/1200x/2d/cb/e3/2dcbe353b03cf86800bb9875c74cb8b8.jpg',
  featured: false

  },
  {
    id: 'news-3',
    title: 'Grid Resilience Breakthrough: Hybrid Solar + Storage Prevents Regional Blackout',
    slug: 'grid-resilience-hybrid-solar-storage-breakthrough',
    summary: 'During an unprecedented summer heatwave, 4,500 MWh of battery storage discharged seamlessly onto the grid, keeping 1.2 million homes powered.',
    category: 'Industry Brief',
    date: 'June 29, 2026',
    readTime: '5 min read',
    author: 'Technical Operations Team',
    image: 'https://images.unsplash.com/photo-1548337138-e87d889cc369?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    id: 'news-4',
    title: 'Chhattisgarh Solar Business Welfare Association Releases National Agrivoltaics Best Practices Blueprint',
    slug: 'Chhattisgarh Solar Business Welfare Association-agrivoltaics-blueprint-release',
    summary: 'Comprehensive guidelines for combining crop cultivation with tracker systems to maximize agricultural yield alongside renewable power output.',
    category: 'Policy Update',
    date: 'June 15, 2026',
    readTime: '8 min read',
    author: 'Sustainability Committee',
    image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=800&q=80',
    featured: false
  }
];

export const EVENTS_DATA: EventItem[] = [
  {
    id: 'evt-1',
    title: 'National Clean Power & Storage Expo 2026',
    slug: 'clean-power-storage-expo-2026',
    date: 'September 22-25, 2026',
    time: '08:00 AM - 05:00 PM EST',
    location: 'IIIT Naya Raipur, Chhattisgarh, India',
    type: 'In-Person',
    category: 'National Conference',
    description: 'The premier gathering for 20,000+ solar executives, policymakers, financiers, and technology innovators. Features 400+ interactive exhibits and keynote panels.',
    speakers: ['Dr. Aris Thorne (CEO, Chhattisgarh Solar Business Welfare Association)', 'Elena Rostova (FERC Commissioner)', 'Marcus Vance (VP Grid Operations, NextGen Energy)'],
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'evt-2',
    title: 'Executive Policy Summit: Navigating IRA Tax Credit Monetization',
    slug: 'executive-policy-summit-ira-tax-credit',
    date: 'October 14, 2026',
    time: '01:00 PM - 04:30 PM EST',
    location: 'Virtual Live Broadcast',
    type: 'Webinar',
    category: 'Regulatory Workshop',
    description: 'Deep dive into direct pay, transferability mechanisms, and domestic content bonus adders with top legal counsel and Treasury advisors.',
    speakers: ['Sarah Jenkins (Tax Partner, CleanCap Advisors)', 'David Chen (Chief Counsel, Chhattisgarh Solar Business Welfare Association)'],
    image: 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'evt-3',
    title: 'Midwest Interconnection & Transmission Forum',
    slug: 'midwest-interconnection-forum-2026',
    date: 'November 10-11, 2026',
    time: '09:00 AM - 04:00 PM CST',
    location: 'Raipur State Convention Center, Chhattisgarh, India',
    type: 'Hybrid Summit',
    category: 'Regional Forum',
    description: 'Addressing grid capacity bottlenecks in MISO and PJM territories. Technical sessions on dynamic line rating and STATCOM deployment.',
    speakers: ['Robert Sterling (Director Grid Planning)', 'Maria Gonzalez (MISO Market Lead)'],
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80'
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'test-1',
    quote: 'Chhattisgarh Solar Business Welfare Association’s legislative advocacy in Washington was instrumental in securing long-term tax credit stability. This policy clarity allowed our firm to commit $2.4 Billion toward new domestic solar module factories.',
    author: 'Victoria Vance',
    role: 'Chief Executive Officer',
    company: 'Apex Clean Energy Holdings',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'test-2',
    quote: 'The market intelligence reports published by Chhattisgarh Solar Business Welfare Association are the gold standard for our infrastructure underwriting teams. Unmatched accuracy in state-by-state pipeline tracking.',
    author: 'Jonathan Sterling',
    role: 'Managing Director, Sustainable Capital',
    company: 'Vanguard Renewables Fund',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'test-3',
    quote: 'As a community solar developer, Chhattisgarh Solar Business Welfare Association’s consumer protection frameworks and state policy toolkits helped us expand clean energy access to over 45,000 low-income households.',
    author: 'Amara Okafor',
    role: 'VP of Regulatory Affairs',
    company: 'SunPower for All Collective',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80'
  }
];

export const PARTNERS_DATA: PartnerItem[] = [
  { id: 'p1', name: 'NextEra Renewables', logoText: 'NEXTERA ENERGY', tier: 'Diamond' },
  { id: 'p2', name: 'First Solar Global', logoText: 'FIRST SOLAR', tier: 'Diamond' },
  { id: 'p3', name: 'Sunrun Power Systems', logoText: 'SUNRUN', tier: 'Gigawatt' },
  { id: 'p4', name: 'Canadian Solar Solutions', logoText: 'CANADIAN SOLAR', tier: 'Gigawatt' },
  { id: 'p5', name: 'Enphase Energy Technologies', logoText: 'ENPHASE', tier: 'Diamond' },
  { id: 'p6', name: 'Hanwha Qcells', logoText: 'QCELLS', tier: 'Gigawatt' },
  { id: 'p7', name: 'Tesla Energy Division', logoText: 'TESLA ENERGY', tier: 'Diamond' },
  { id: 'p8', name: 'Fluence Energy Storage', logoText: 'FLUENCE', tier: 'Megawatt' }
];

export const LEADERSHIP_DATA: LeadershipMember[] = [
  {
    id: 'lead-1',
    name: 'Shri Kawaljit Khurana',
    title: 'Chairman',
    bio: 'Executive Chairman driving association strategy, policy guidance, and solar industry growth across Chhattisgarh.',
    image: ''
  },
  {
    id: 'lead-2',
    name: 'Shri Rajesh Agrawal',
    title: 'Chairman',
    bio: 'Executive Chairman facilitating industry partnerships and strategic development in the renewable energy sector.',
    image: ''
  },
  {
    id: 'lead-3',
    name: 'Shri Jaykishan Bajaj',
    title: 'President',
    bio: 'President leading executive decision-making, member representation, and association initiatives statewide.',
    image: ''
  },
  {
    id: 'lead-4',
    name: 'Shri Waseem Ahmad',
    title: 'Vice President',
    bio: 'Vice President overseeing operational welfare, member engagement, and technical program advancement.',
    image: ''
  },
  {
    id: 'lead-5',
    name: 'Shri Amit Khatri',
    title: 'Vice President',
    bio: 'Vice President driving industry outreach, strategic coordination, and solar business advocacy.',
    image: ''
  },
  {
    id: 'lead-6',
    name: 'Shri Vivek Adil',
    title: 'General Secretary',
    bio: 'General Secretary managing organizational administration, secretarial affairs, and official communications.',
    image: ''
  },
  {
    id: 'lead-7',
    name: 'Shri Harinarayan Gupta',
    title: 'Treasurer',
    bio: 'Treasurer managing financial governance, accounting, and fiscal planning for the association.',
    image: ''
  }
];
