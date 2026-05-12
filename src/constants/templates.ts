import { WebsiteTemplate } from '../types';

export const BUSINESS_CATEGORIES = [
  'Gym', 'Cafe', 'Restaurant', 'Clothing Brand', 'Real Estate', 'Salon', 'School', 'Coaching', 
  'Hospital', 'AI Agency', 'Startup', 'E-commerce', 'Portfolio', 'Hotel', 'Fitness', 
  'Automobile', 'Photography', 'Construction', 'Interior Design', 'Finance', 'Crypto', 
  'NFT', 'Tech Company', 'SaaS', 'Lawyer', 'Doctor', 'Travel', 'Event Management', 
  'Music', 'Gaming', 'Influencer', 'Barber Shop', 'Electronics', 'Furniture', 'Jewelry', 
  'Bakery', 'Food Delivery', 'NGO', 'Political Campaign', 'Architecture', 'Logistics',
  'Dentist', 'Spa', 'Yoga Studio', 'Nightclub', 'Bookstore', 'Pet Shop', 'Car Rental',
  'Cleaning Service', 'Marketing Agency', 'Art Gallery', 'Pharmacy', 'Coffee Shop',
  'Co-working Space', 'Venture Capital', 'E-sports', 'Personal Trainer'
];

const CATEGORY_IMAGE_KEYWORDS: Record<string, string> = {
  'Gym': 'gym,fitness,workout',
  'Cafe': 'cafe,coffee,bakery',
  'Restaurant': 'restaurant,food,dining',
  'Clothing Brand': 'fashion,clothes,boutique',
  'Real Estate': 'architecture,luxury-home,modern-building',
  'Salon': 'salon,spa,beauty',
  'School': 'school,university,education',
  'Coaching': 'mentorship,learning,webinar',
  'Hospital': 'hospital,medical,healthcare',
  'AI Agency': 'artificial-intelligence,robotics,technology',
  'Startup': 'office,innovation,teamwork',
  'E-commerce': 'shopping,store,retail',
  'Portfolio': 'design,creative,portfolio',
  'Hotel': 'hotel,resort,vacation',
  'Fitness': 'fitness,yoga,wellness',
  'Automobile': 'car,luxury-car,automotive',
  'Photography': 'photography,camera,lens',
  'Construction': 'construction,crane,building',
  'Interior Design': 'interior-design,furniture,living-room',
  'Finance': 'finance,trading,stock-market',
  'Crypto': 'cryptocurrency,bitcoin,blockchain',
  'NFT': 'digital-art,nft,metamask',
  'Tech Company': 'technology,software,server',
  'SaaS': 'software,dashboard,cloud',
  'Lawyer': 'law,court,legal',
  'Doctor': 'doctor,surgeon,medical',
  'Travel': 'travel,adventure,mountains',
  'Event Management': 'event,concert,party',
  'Music': 'music,studio,concert',
  'Gaming': 'gaming,esports,controller',
  'Influencer': 'influencer,streaming,vlog',
  'Barber Shop': 'barber,haircut,shave',
  'Electronics': 'gadget,laptop,smartphone',
  'Furniture': 'furniture,modern-home,decor',
  'Jewelry': 'jewelry,gold,diamonds',
  'Bakery': 'bakery,bread,cake',
  'Food Delivery': 'food-delivery,scooter,package',
  'NGO': 'charity,volunteer,help',
  'Political Campaign': 'politics,voting,rally',
  'Architecture': 'architecture,blueprint,design',
  'Logistics': 'logistics,truck,warehouse',
  'Dentist': 'dentist,teeth,clinic',
  'Spa': 'spa,massage,wellness',
  'Yoga Studio': 'yoga,meditation,zen',
  'Nightclub': 'nightclub,party,dj',
  'Bookstore': 'bookstore,library,books',
  'Pet Shop': 'pet,dog,cat',
  'Car Rental': 'car-rental,luxury-car,fleet',
  'Cleaning Service': 'cleaning,janitor,housekeeping',
  'Marketing Agency': 'marketing,ads,social-media',
  'Art Gallery': 'art,gallery,painting',
  'Pharmacy': 'pharmacy,medicine,apothecary',
  'Coffee Shop': 'coffee,espresso,cafe',
  'Co-working Space': 'coworking,office,startup',
  'Venture Capital': 'investment,finance,pitch',
  'E-sports': 'esports,gaming,competition',
  'Personal Trainer': 'personal-trainer,fitness,muscle'
};

export const MOCK_TEMPLATES: WebsiteTemplate[] = BUSINESS_CATEGORIES.map((cat, index) => {
  const keyword = CATEGORY_IMAGE_KEYWORDS[cat] || 'business,modern,tech';
  return {
    id: `temp-${cat.toLowerCase().replace(/\s+/g, '-')}`,
    name: `${cat} Elite`,
    description: `A futuristic, high-performance platform designed specifically for ${cat} businesses focusing on conversion and brand authority.`,
    businessType: cat,
    price: [5000, 10000, 20000, 50000][index % 4],
    features: ['AI Integration', 'Responsive Design', 'Custom Dashboard', 'SEO Optimized', 'Fast Loading'],
    thumbnailUrl: `https://source.unsplash.com/featured/1600x900?${encodeURIComponent(keyword)}`,
    previewUrl: `/preview/${cat.toLowerCase().replace(/\s+/g, '-')}`,
    category: ['Basic', 'Normal', 'Advanced', 'Premium'][index % 4] as any,
    tags: [cat, 'Modern', 'Futuristic'],
    isAiPowered: index % 3 === 0,
    stats: {
      views: Math.floor(Math.random() * 5000) + 1000,
      saves: Math.floor(Math.random() * 1000) + 200
    }
  };
});
