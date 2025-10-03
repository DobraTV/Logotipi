// Mock data for mPWR Media TV platform

export const mockChannels = {
  basic: [
    { id: 1, name: 'mPWR News HD', category: 'News', logo: 'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=100&h=100&fit=crop' },
    { id: 2, name: 'mPWR Sports', category: 'Sports', logo: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=100&h=100&fit=crop' },
    { id: 3, name: 'mPWR Movies', category: 'Movies', logo: 'https://images.unsplash.com/photo-1489599316261-2b8d8b6e1c5e?w=100&h=100&fit=crop' },
    { id: 4, name: 'mPWR Kids', category: 'Kids', logo: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=100&h=100&fit=crop' },
    { id: 5, name: 'mPWR Music', category: 'Music', logo: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop' },
    { id: 6, name: 'mPWR Documentary', category: 'Documentary', logo: 'https://images.unsplash.com/photo-1554774853-719586f82d77?w=100&h=100&fit=crop' },
    { id: 7, name: 'mPWR Lifestyle', category: 'Lifestyle', logo: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=100&h=100&fit=crop' },
    { id: 8, name: 'mPWR Drama', category: 'Drama', logo: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=100&h=100&fit=crop' }
  ],
  premium: [
    { id: 9, name: 'mPWR Premium Sports', category: 'Sports', logo: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=100&h=100&fit=crop' },
    { id: 10, name: 'mPWR Premium Movies', category: 'Movies', logo: 'https://images.unsplash.com/photo-1489599316261-2b8d8b6e1c5e?w=100&h=100&fit=crop' },
    { id: 11, name: 'mPWR International', category: 'International', logo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&h=100&fit=crop' },
    { id: 12, name: 'mPWR Adult', category: 'Adult', logo: 'https://images.unsplash.com/photo-1564866657315-3abe72a71128?w=100&h=100&fit=crop' }
  ]
};

export const mockPackages = [
  {
    id: 1,
    name: 'Basic Package',
    description: 'Essential entertainment for the whole family',
    price: 15.00,
    currency: 'EUR',
    period: 'month',
    channels: mockChannels.basic.length,
    features: [
      'HD Quality streaming',
      'Mobile app access', 
      'Basic channel lineup',
      'SMS interaction',
      '24/7 customer support'
    ],
    popular: false,
    channelList: mockChannels.basic
  },
  {
    id: 2,
    name: 'Premium Package',
    description: 'Complete entertainment experience with premium content',
    price: 29.99,
    currency: 'EUR', 
    period: 'month',
    channels: mockChannels.basic.length + mockChannels.premium.length,
    features: [
      'All Basic Package features',
      'Premium HD channels',
      'Sports & Movie channels',
      'Multi-device streaming',
      'Cloud DVR storage',
      'International channels'
    ],
    popular: true,
    channelList: [...mockChannels.basic, ...mockChannels.premium]
  },
  {
    id: 3,
    name: 'Ultimate Package',
    description: 'Everything you need for ultimate entertainment',
    price: 49.99,
    currency: 'EUR',
    period: 'month', 
    channels: mockChannels.basic.length + mockChannels.premium.length + 50,
    features: [
      'All Premium Package features',
      'Adult content channels',
      'Pay-per-view events',
      'Unlimited cloud storage',
      '4K Ultra HD quality',
      'Priority customer support'
    ],
    popular: false,
    channelList: [...mockChannels.basic, ...mockChannels.premium]
  }
];

export const mockProducts = [
  {
    id: 1,
    name: 'Android TV Box',
    description: 'Stream mPWR Media TV on your television',
    price: 190.00,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop',
    features: [
      '4K Ultra HD support',
      'Android TV OS',
      'Voice remote control',
      'Built-in WiFi',
      'Multiple streaming apps'
    ]
  },
  {
    id: 2,
    name: 'MAG TV Box',
    description: 'Professional IPTV set-top box for premium experience',
    price: 212.00,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=400&h=300&fit=crop',
    features: [
      'Linux-based system',
      'Full HD 1080p',
      'HDMI output',
      'Ethernet connection',
      'Remote control included'
    ]
  }
];

export const mockFeatures = [
  {
    title: 'Stream Anywhere',
    description: 'Watch your favorite shows on any device, anywhere, anytime',
    icon: 'Smartphone'
  },
  {
    title: 'HD Quality',
    description: 'Enjoy crystal-clear HD and 4K streaming quality',
    icon: 'Monitor'
  },
  {
    title: '24/7 Support',
    description: 'Our customer support team is available around the clock',
    icon: 'Headphones'
  },
  {
    title: 'Multi-Device',
    description: 'Stream on multiple devices simultaneously',
    icon: 'Tv'
  }
];

export const mockTestimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Family Customer',
    comment: 'mPWR Media TV has transformed our family entertainment. Great quality and affordable pricing!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b601?w=100&h=100&fit=crop&crop=face'
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Sports Fan',
    comment: 'The sports coverage is amazing. Never miss a game with the mobile streaming feature.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
  },
  {
    id: 3,
    name: 'Emma Rodriguez',
    role: 'Movie Enthusiast',
    comment: 'Incredible movie selection and the HD quality is outstanding. Highly recommended!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
  }
];

export const mockNavigation = [
  { name: 'Home', href: '/' },
  { name: 'Packages', href: '/packages' },
  { name: 'Channels', href: '/channels' },
  { name: 'Products', href: '/products' },
  { name: 'Support', href: '/support' },
  { name: 'Contact', href: '/contact' }
];

export const mockStats = [
  { label: 'Happy Customers', value: '100K+' },
  { label: 'HD Channels', value: '250+' },
  { label: 'Countries', value: '50+' },
  { label: 'Years Experience', value: '35+' }
];