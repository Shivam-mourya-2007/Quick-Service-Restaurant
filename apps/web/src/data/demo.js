import bankAxisImg from '@/assets/booking/bank-axis.webp'
import districtSqImg from '@/assets/booking/district-sq.webp'
import easydinerSqImg from '@/assets/booking/easydiner-sq.webp'
import swiggySqImg from '@/assets/booking/swiggy-sq.webp'
import zomatoSqImg from '@/assets/booking/zomato-sq.webp'
import bankAmexImg from '@/assets/deals/bank-amex.webp'
import bankHdfcImg from '@/assets/deals/bank-hdfc.webp'
import bankIciciImg from '@/assets/deals/bank-icici.webp'
import bankKotakImg from '@/assets/deals/bank-kotak.webp'
import bankSbiImg from '@/assets/deals/bank-sbi.webp'
import bowlImg from '@/assets/deals/bowl.webp'
import burgerImg from '@/assets/deals/burger.webp'
import pastaImg from '@/assets/deals/pasta.webp'
import pin1Img from '@/assets/map/pin-1.webp'
import pin2Img from '@/assets/map/pin-2.webp'
import pin3Img from '@/assets/map/pin-3.webp'
import estoroHeroImg from '@/assets/place/estoro-hero.webp'
import menu1Img from '@/assets/place/menu-1.webp'
import menu2Img from '@/assets/place/menu-2.webp'
import photo1Img from '@/assets/place/photo-1.webp'
import photo2Img from '@/assets/place/photo-2.webp'
import photo3Img from '@/assets/place/photo-3.webp'

export function calculateSaving(originalPrice, dealPrice) {
  const saving = Math.max(0, originalPrice - dealPrice)
  const discountPercent = originalPrice > 0 ? Math.round((saving / originalPrice) * 100) : 0
  return { saving, discountPercent }
}

function buildPlatformOffers(originalPrice, dealsByPlatform) {
  const platforms = [
    {
      id: 'district',
      name: 'District',
      logo: districtSqImg,
      cardName: 'HDFC Card Applied',
      cardLogo: bankHdfcImg,
      cardExtra: 'Extra 10% OFF',
      dealPrice: dealsByPlatform.district,
    },
    {
      id: 'swiggy',
      name: 'Swiggy',
      logo: swiggySqImg,
      cardName: 'ICICI Card Applied',
      cardLogo: bankIciciImg,
      cardExtra: 'Extra 5% OFF',
      dealPrice: dealsByPlatform.swiggy,
    },
    {
      id: 'zomato',
      name: 'Zomato',
      logo: zomatoSqImg,
      cardName: 'SBI Card Applied',
      cardLogo: bankSbiImg,
      cardExtra: 'Extra 5% OFF',
      dealPrice: dealsByPlatform.zomato,
    },
    {
      id: 'easydiner',
      name: 'EasyDiner',
      logo: easydinerSqImg,
      cardName: 'Axis Card Applied',
      cardLogo: bankAxisImg,
      cardExtra: 'Extra 5% OFF',
      dealPrice: dealsByPlatform.easydiner,
    },
  ]

  return platforms
    .map((p) => {
      const { saving, discountPercent } = calculateSaving(originalPrice, p.dealPrice)
      return {
        ...p,
        originalPrice,
        saving,
        discountPercent,
      }
    })
    .sort((a, b) => a.dealPrice - b.dealPrice)
}

export const DEAL_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'near-me', label: 'Near Me' },
  { id: 'popular', label: 'Popular' },
  { id: 'new', label: 'New' },
]

export const TIME_SLOTS = [
  '12:00 PM',
  '1:00 PM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM',
  '5:00 PM',
  '6:00 PM',
  '6:30 PM',
  '7:00 PM',
]

export const RESTAURANTS = [
  {
    id: 'estoro',
    name: 'Estoro',
    cuisine: 'ITALIAN',
    cuisineSubtitle: 'Modern European . Fine Dining',
    tagline: 'Authentic Italian flavors with a modern twist.',
    description:
      'Estoro brings a modern European dining experience with a touch of local flavors, offering a curated menu in a warm and inviting atmosphere.',
    rating: 4.7,
    reviewsLabel: '300 Reviews',
    reviewsShort: '(1.2k)',
    reviewsCountLabel: '(300+ reviews)',
    validTill: 'Valid Till 2pm - 4pm',
    badgeTone: 'mint',
    partySize: 2,
    originalPrice: 2000,
    dealPrice: 1200,
    cardOffer: {
      bank: 'HDFC',
      logo: bankHdfcImg,
      text: 'Extra 10% with HDFC',
      subtext: 'Applicable on dining via linked cards',
    },
    hours: 'Open till 11:00 PM',
    openingHours: 'Mon - Sun: 12pm - 11pm',
    distance: '2.4 km away',
    address: '123 City Center, Downtown',
    shortLocation: 'Virar East, Mumbai',
    phone: '+1 (555) 012-3456',
    amenities: 'Wi-Fi, Parking, Outdoor Seating',
    tags: ['near-me', 'popular'],
    image: pastaImg,
    heroImage: estoroHeroImg,
    menuImages: [menu1Img, menu2Img],
    galleryImages: [photo1Img, photo2Img, photo3Img],
    mapPin: { x: 22, y: 31, pinImage: pastaImg, dotColor: 'teal' },
    platforms: buildPlatformOffers(2000, {
      district: 1200,
      swiggy: 1282,
      zomato: 1378,
      easydiner: 1440,
    }),
  },
  {
    id: 'ibunch',
    name: 'Ibunch',
    cuisine: 'INDIAN',
    cuisineSubtitle: 'Contemporary Indian . Casual Dining',
    tagline: 'Vibrant flavors, modern vibes.',
    description:
      'Ibunch pairs classic regional Indian recipes with bold contemporary plating in an energetic, sunlit dining room.',
    rating: 4.3,
    reviewsLabel: '980 Reviews',
    reviewsShort: '(980)',
    reviewsCountLabel: '(980+ reviews)',
    validTill: 'Valid Till 2pm - 5pm',
    badgeTone: 'amber',
    partySize: 2,
    originalPrice: 2000,
    dealPrice: 1300,
    cardOffer: {
      bank: 'ICICI',
      logo: bankIciciImg,
      text: 'Extra 10% with ICICI',
      subtext: 'Applicable on dining via linked cards',
    },
    hours: 'Open till 11:30 PM',
    openingHours: 'Mon - Sun: 12pm - 11:30pm',
    distance: '1.8 km away',
    address: '45 Palm Avenue, Virar East',
    shortLocation: 'Virar East, Mumbai',
    phone: '+1 (555) 014-8821',
    amenities: 'Wi-Fi, Valet Parking, Family Seating',
    tags: ['near-me', 'new'],
    image: bowlImg,
    heroImage: estoroHeroImg,
    menuImages: [menu1Img, menu2Img],
    galleryImages: [photo2Img, photo1Img, photo3Img],
    mapPin: { x: 69, y: 22, pinImage: pin1Img, dotColor: 'orange' },
    platforms: buildPlatformOffers(2000, {
      swiggy: 1300,
      district: 1360,
      zomato: 1420,
      easydiner: 1490,
    }),
  },
  {
    id: 'louis-burger',
    name: 'Louis Burger',
    cuisine: 'AMERICAN',
    cuisineSubtitle: 'Gourmet Burgers . Craft Kitchen',
    tagline: 'Made for messy eaters with love.',
    description:
      'Hand-smashed brioche burgers, truffle fries, and house-fermented sauces crafted fresh to order.',
    rating: 4.6,
    reviewsLabel: '2.1k Reviews',
    reviewsShort: '(2.1k)',
    reviewsCountLabel: '(2.1k+ reviews)',
    validTill: 'Valid Till 2pm - 4pm',
    badgeTone: 'mint',
    partySize: 2,
    originalPrice: 1500,
    dealPrice: 900,
    cardOffer: {
      bank: 'Amex',
      logo: bankAmexImg,
      text: 'Extra 10% with Amex',
      subtext: 'Applicable on dining via linked cards',
    },
    hours: 'Open till 12:00 AM',
    openingHours: 'Mon - Sun: 11am - 12am',
    distance: '1.2 km away',
    address: '18 Station Road, Virar East',
    shortLocation: 'Virar East, Mumbai',
    phone: '+1 (555) 019-2240',
    amenities: 'Wi-Fi, Takeaway, Late Night',
    tags: ['near-me', 'popular'],
    image: burgerImg,
    heroImage: estoroHeroImg,
    menuImages: [menu1Img, menu2Img],
    galleryImages: [photo3Img, photo1Img, photo2Img],
    mapPin: { x: 52, y: 40, pinImage: pin2Img, dotColor: 'teal' },
    platforms: buildPlatformOffers(1500, {
      district: 900,
      swiggy: 960,
      easydiner: 1020,
      zomato: 1050,
    }),
  },
  {
    id: 'stream',
    name: 'Stream',
    cuisine: 'NORTHERN',
    cuisineSubtitle: 'North Indian . Rooftop Grill',
    tagline: 'Vibrant flavors, modern vibes.',
    description:
      'Charcoal-grilled kebabs and slow-simmered curries served under warm rooftop string lights.',
    rating: 4.2,
    reviewsLabel: '640 Reviews',
    reviewsShort: '(640)',
    reviewsCountLabel: '(640+ reviews)',
    validTill: 'Valid Till 2pm - 5pm',
    badgeTone: 'amber',
    partySize: 2,
    originalPrice: 2000,
    dealPrice: 1500,
    cardOffer: {
      bank: 'SBI',
      logo: bankSbiImg,
      text: 'Extra 10% with SBI',
      subtext: 'Applicable on dining via linked cards',
    },
    hours: 'Open till 11:00 PM',
    openingHours: 'Mon - Sun: 12:30pm - 11pm',
    distance: '3.1 km away',
    address: '88 Lakeview Plaza, Virar East',
    shortLocation: 'Virar East, Mumbai',
    phone: '+1 (555) 017-7732',
    amenities: 'Rooftop, Live Music, Parking',
    tags: ['popular'],
    image: bowlImg,
    heroImage: estoroHeroImg,
    menuImages: [menu1Img, menu2Img],
    galleryImages: [photo1Img, photo3Img, photo2Img],
    mapPin: { x: 25, y: 52, pinImage: pin3Img, dotColor: 'orange' },
    platforms: buildPlatformOffers(2000, {
      zomato: 1500,
      district: 1540,
      swiggy: 1580,
      easydiner: 1620,
    }),
  },
  {
    id: 'asian-fusion',
    name: 'ASIAN FUSION',
    cuisine: 'ASIAN',
    cuisineSubtitle: 'Pan-Asian . Sushi & Dimsum',
    tagline: 'Bold flavours, unforgettable bites.',
    description:
      'Steamed dim sum baskets, wok-tossed noodles, and signature sushi rolls made with fresh coastal ingredients.',
    rating: 4.5,
    reviewsLabel: '1.4k Reviews',
    reviewsShort: '(1.4k)',
    reviewsCountLabel: '(1.4k+ reviews)',
    validTill: 'Valid Till 2pm - 4pm',
    badgeTone: 'mint',
    partySize: 2,
    originalPrice: 1500,
    dealPrice: 1125,
    cardOffer: {
      bank: 'Kotak',
      logo: bankKotakImg,
      text: 'Extra 10% with Kotak',
      subtext: 'Applicable on dining via linked cards',
    },
    hours: 'Open till 11:30 PM',
    openingHours: 'Mon - Sun: 12pm - 11:30pm',
    distance: '2.9 km away',
    address: '72 Harmony Arcade, Virar East',
    shortLocation: 'Virar East, Mumbai',
    phone: '+1 (555) 018-4490',
    amenities: 'Wi-Fi, Private Dining, Parking',
    tags: ['new', 'popular'],
    image: burgerImg,
    heroImage: estoroHeroImg,
    menuImages: [menu1Img, menu2Img],
    galleryImages: [photo2Img, photo3Img, photo1Img],
    mapPin: { x: 70, y: 58, pinImage: pin1Img, dotColor: 'orange' },
    platforms: buildPlatformOffers(1500, {
      easydiner: 1125,
      district: 1170,
      swiggy: 1200,
      zomato: 1245,
    }),
  },
]

export const INITIAL_BOOKINGS = [
  {
    id: 'bk-estoro-1',
    restaurantId: 'estoro',
    restaurantName: 'Estoro',
    image: photo1Img,
    dateLabel: '11 Dec 2025',
    time: '7:00 PM',
    guests: 2,
    platformName: 'District',
    dealPrice: 1200,
    originalPrice: 2000,
    saving: 800,
    status: 'Confirmed',
  },
  {
    id: 'bk-local-1',
    restaurantId: 'ibunch',
    restaurantName: 'The Local',
    image: photo2Img,
    dateLabel: '5 Sep 2025',
    time: '8:30 PM',
    guests: 2,
    platformName: 'Swiggy',
    dealPrice: 1300,
    originalPrice: 1620,
    saving: 320,
    status: 'Completed',
  },
  {
    id: 'bk-saz-1',
    restaurantId: 'louis-burger',
    restaurantName: 'Saz',
    image: photo3Img,
    dateLabel: '2 Aug 2025',
    time: '7:30 PM',
    guests: 4,
    platformName: 'Zomato',
    dealPrice: 1200,
    originalPrice: 1500,
    saving: 300,
    status: 'Completed',
  },
]

export function getRestaurantById(id) {
  return RESTAURANTS.find((r) => r.id === id) || null
}

export function getBestPlatform(restaurant) {
  if (!restaurant?.platforms?.length) return null
  return restaurant.platforms[0]
}
