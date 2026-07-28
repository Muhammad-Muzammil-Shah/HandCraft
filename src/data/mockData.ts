import {
  SellerProfile,
  Product,
  JewelryCategory,
  MasterOrder,
  ProductReview,
  Coupon,
  DirectMessage,
  NotificationItem,
  SellerPayout,
  CustomJewelryRequest
} from '../types';

export const JEWELRY_CATEGORIES: { name: JewelryCategory; description: string; image: string; count: number }[] = [
  {
    name: 'Necklaces',
    description: 'Chokers, pendant necklaces, multi-strand & layer chains handcrafted by local artisans.',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80',
    count: 14
  },
  {
    name: 'Earrings',
    description: 'Handcrafted polymer clay studs, dangle hoops, gemstone drops & kundan chandelier earrings.',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80',
    count: 18
  },
  {
    name: 'Rings',
    description: 'Hand-hammered sterling silver, adjustable gemstone bands, resin flowers & personalized wire rings.',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80',
    count: 12
  },
  {
    name: 'Bracelets',
    description: 'Delicate chain bracelets, woven macrame cuffs, crystal charm bands & gemstone wristlets.',
    image: 'https://images.unsplash.com/photo-1611591475193-4a11b68904e5?auto=format&fit=crop&w=600&q=80',
    count: 10
  },
  {
    name: 'Anklets',
    description: 'Traditional ghungroo anklets, bead foot chains & boho sterling silver beach anklets.',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80',
    count: 6
  },
  {
    name: 'Bangles',
    description: 'Embossed raw brass bangles, velvet thread wrapped sets & silk thread artisan bangles.',
    image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=600&q=80',
    count: 8
  },
  {
    name: 'Pendants',
    description: 'Raw amethyst points, vintage hand-engraved lockets & pressed wildflower resin pendants.',
    image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=600&q=80',
    count: 9
  },
  {
    name: 'Charms',
    description: 'Custom zodiac charms, birthstone tags & personalized initial clip-ons for chains.',
    image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=600&q=80',
    count: 7
  },
  {
    name: 'Brooches',
    description: 'Hand-beaded insect lapel pins, embroidered felt brooches & vintage pearl coat pins.',
    image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80',
    count: 5
  },
  {
    name: 'Bridal Jewelry',
    description: 'Regal Kundan sets, pearl matha pattis, bridal maang tikkas & hand-crafted guluband chokers.',
    image: 'https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?auto=format&fit=crop&w=600&q=80',
    count: 11
  },
  {
    name: 'Beaded Jewelry',
    description: 'Intricate glass seed bead necklaces, Miyuki loom bracelets & multi-colored choker sets.',
    image: 'https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=600&q=80',
    count: 15
  },
  {
    name: 'Resin Jewelry',
    description: 'Botanical pressed flower necklaces, golden foil drop earrings & cloud resin bangles.',
    image: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=600&q=80',
    count: 9
  },
  {
    name: 'Clay Jewelry',
    description: 'Lightweight polymer clay dangles, terracotta floral studs & sculpted artistic neckpieces.',
    image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80',
    count: 13
  },
  {
    name: 'Pearl Jewelry',
    description: 'Genuine baroque pearl pendants, freshwater pearl chokers & hand-knotted pearl drop earrings.',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80',
    count: 10
  },
  {
    name: 'Gemstone Jewelry',
    description: 'Natural lapis lazuli, raw emeralds, rose quartz wire-wrapped rings & garnet necklaces.',
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=600&q=80',
    count: 14
  },
  {
    name: 'Personalized Jewelry',
    description: 'Custom nameplate necklaces, hand-stamped initial discs, coordinate rings & birthstone sets.',
    image: 'https://images.unsplash.com/photo-1611591475193-4a11b68904e5?auto=format&fit=crop&w=600&q=80',
    count: 16
  },
  {
    name: 'Jewelry Sets',
    description: 'Matching necklace and earring duos, bracelet & ring stacks, complete festive ensemble sets.',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80',
    count: 8
  }
];

export const DEMO_SELLERS: SellerProfile[] = [
  {
    id: 's-1',
    userId: 'u-s1',
    shopName: 'Noor Jewelry Studio',
    slug: 'noor-jewelry-studio',
    specialization: 'Hand-engraved Silver & Custom Nameplate Necklaces',
    about: 'Master artisan Ayesha Khan creates timeless 925 sterling silver jewelry with delicate hand engraving and traditional filigree techniques in Lahore.',
    location: 'Lahore, Punjab',
    logo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    reviewCount: 142,
    productCount: 18,
    completedOrders: 320,
    verificationStatus: 'approved',
    verificationDocsUploaded: true,
    commissionRate: 10,
    shippingFee: 250,
    freeShippingThreshold: 5000,
    payoutMethod: 'Meezan Bank Ltd',
    accountDetails: 'IBAN: PK36MEZN0001098239102391',
    socialLinks: { instagram: '@noorjewelry_studio', whatsapp: '+923001234567' },
    createdAt: '2024-01-15'
  },
  {
    id: 's-2',
    userId: 'u-s2',
    shopName: 'Pearl & Thread',
    slug: 'pearl-and-thread',
    specialization: 'Freshwater Pearls & Hand-Knotted Silk Chokers',
    about: 'Crafting minimalist luxury freshwater pearl necklaces, delicate thread bracelets, and heirloom bridal drops from our coastal atelier in Karachi.',
    location: 'Karachi, Sindh',
    logo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    reviewCount: 98,
    productCount: 14,
    completedOrders: 215,
    verificationStatus: 'approved',
    verificationDocsUploaded: true,
    commissionRate: 10,
    shippingFee: 200,
    freeShippingThreshold: 4500,
    payoutMethod: 'Easypaisa',
    accountDetails: 'Account: 03129876543 (Hira Pearl)',
    socialLinks: { instagram: '@pearlandthread_pk' },
    createdAt: '2024-02-01'
  },
  {
    id: 's-3',
    userId: 'u-s3',
    shopName: 'Aura Handmade',
    slug: 'aura-handmade',
    specialization: 'Polymer Clay Statement Earrings & Botanical Pins',
    about: 'Ultra lightweight, hand-mixed color palettes, and organic arch silhouettes. Each piece is slow-made in small batches in Islamabad.',
    location: 'Islamabad, ICT',
    logo: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    reviewCount: 184,
    productCount: 22,
    completedOrders: 410,
    verificationStatus: 'approved',
    verificationDocsUploaded: true,
    commissionRate: 10,
    shippingFee: 220,
    freeShippingThreshold: 4000,
    payoutMethod: 'JazzCash',
    accountDetails: 'Account: 03015554321 (Zainab Aura)',
    socialLinks: { instagram: '@aurahandmade.pk' },
    createdAt: '2023-11-10'
  },
  {
    id: 's-4',
    userId: 'u-s4',
    shopName: 'The Beaded Edit',
    slug: 'the-beaded-edit',
    specialization: 'Japanese Glass Bead Loom Bracelets & Y2K Chokers',
    about: 'Colorful, precision beaded loom bracelets and playful bohemian choker necklaces handcrafted using authentic Miyuki beads.',
    location: 'Rawalpindi, Punjab',
    logo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    reviewCount: 76,
    productCount: 16,
    completedOrders: 165,
    verificationStatus: 'approved',
    verificationDocsUploaded: true,
    commissionRate: 10,
    shippingFee: 200,
    freeShippingThreshold: 3500,
    payoutMethod: 'Bank Alfalah',
    accountDetails: 'IBAN: PK40ALFH00018820192',
    createdAt: '2024-03-12'
  },
  {
    id: 's-5',
    userId: 'u-s5',
    shopName: 'Clay Charm Studio',
    slug: 'clay-charm-studio',
    specialization: 'Custom Terracotta & Pastel Sculpted Clay Earrings',
    about: 'Artisanal terracotta and pastel sculpted clay jewelry celebrating heritage floral motifs and modern abstract shapes.',
    location: 'Faisalabad, Punjab',
    logo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    reviewCount: 62,
    productCount: 12,
    completedOrders: 130,
    verificationStatus: 'approved',
    verificationDocsUploaded: true,
    commissionRate: 10,
    shippingFee: 220,
    freeShippingThreshold: 4000,
    payoutMethod: 'Habib Bank Ltd',
    accountDetails: 'IBAN: PK12HABB0009823019231',
    createdAt: '2024-02-20'
  },
  {
    id: 's-6',
    userId: 'u-s6',
    shopName: 'The Jewelry Atelier',
    slug: 'the-jewelry-atelier',
    specialization: '14K Gold Plated Brass & Minimalist Stacking Rings',
    about: 'Handcrafted gold-vermeil architectural rings, hammered cuffs and dainty layered chains designed for everyday elegance.',
    location: 'Lahore, Punjab',
    logo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    reviewCount: 110,
    productCount: 15,
    completedOrders: 280,
    verificationStatus: 'approved',
    verificationDocsUploaded: true,
    commissionRate: 10,
    shippingFee: 250,
    freeShippingThreshold: 6000,
    payoutMethod: 'Standard Chartered',
    accountDetails: 'IBAN: PK89SCBL0000001827162',
    createdAt: '2023-12-05'
  },
  {
    id: 's-7',
    userId: 'u-s7',
    shopName: 'Rivaaz Gemstones',
    slug: 'rivaaz-gemstones',
    specialization: 'Raw Swat Emeralds, Lapis Lazuli & Ruby Silver Jewelry',
    about: 'Ethically sourced raw Pakistani gemstones set in raw-textured 925 silver frames. Each stone is unique and untouched by factory polish.',
    location: 'Peshawar, KP',
    logo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1200&q=80',
    rating: 4.95,
    reviewCount: 205,
    productCount: 25,
    completedOrders: 510,
    verificationStatus: 'approved',
    verificationDocsUploaded: true,
    commissionRate: 10,
    shippingFee: 250,
    freeShippingThreshold: 7000,
    payoutMethod: 'Bank of Punjab',
    accountDetails: 'IBAN: PK11BOPB00029102931023',
    createdAt: '2023-09-01'
  },
  {
    id: 's-8',
    userId: 'u-s8',
    shopName: 'Qamar Resin Art',
    slug: 'qamar-resin-art',
    specialization: 'Real Pressed Wildflower & Gold Foil Resin Jewelry',
    about: 'Preserving real botanicals from Northern Pakistan inside crystal clear jewelry grade resin pendants, earrings and bookmarks.',
    location: 'Multan, Punjab',
    logo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=1200&q=80',
    rating: 4.85,
    reviewCount: 88,
    productCount: 14,
    completedOrders: 190,
    verificationStatus: 'approved',
    verificationDocsUploaded: true,
    commissionRate: 10,
    shippingFee: 220,
    freeShippingThreshold: 3800,
    payoutMethod: 'United Bank Ltd',
    accountDetails: 'IBAN: PK55UBLP000109281920',
    createdAt: '2024-01-28'
  },
  {
    id: 's-9',
    userId: 'u-s9',
    shopName: 'Zarafshan Bridal',
    slug: 'zarafshan-bridal',
    specialization: 'Handmade Royal Kundan Sets & Heirloom Matha Pattis',
    about: 'Third-generation karigars crafting traditional royal bridal chokers, jhumkas, and passas infused with genuine pearl drop clusters.',
    location: 'Lahore, Punjab',
    logo: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?auto=format&fit=crop&w=1200&q=80',
    rating: 5.0,
    reviewCount: 94,
    productCount: 11,
    completedOrders: 140,
    verificationStatus: 'approved',
    verificationDocsUploaded: true,
    commissionRate: 10,
    shippingFee: 350,
    freeShippingThreshold: 15000,
    payoutMethod: 'Meezan Bank',
    accountDetails: 'IBAN: PK90MEZN000100293810293',
    createdAt: '2023-10-15'
  },
  {
    id: 's-10',
    userId: 'u-s10',
    shopName: 'Nazneen Macrame & Thread',
    slug: 'nazneen-macrame',
    specialization: 'Woven Silk Thread Bangles & Micro-Macrame Anklets',
    about: 'Vibrant hand-knotted micro macrame jewelry set with brass beads and natural cowrie shells inspired by coastal traditions.',
    location: 'Quetta, Balochistan',
    logo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1611591475193-4a11b68904e5?auto=format&fit=crop&w=1200&q=80',
    rating: 4.75,
    reviewCount: 45,
    productCount: 10,
    completedOrders: 95,
    verificationStatus: 'approved',
    verificationDocsUploaded: true,
    commissionRate: 10,
    shippingFee: 250,
    freeShippingThreshold: 4000,
    payoutMethod: 'Easypaisa',
    accountDetails: 'Account: 03338192019 (Nazneen Quetta)',
    createdAt: '2024-04-02'
  },
  {
    id: 's-11',
    userId: 'u-s11',
    shopName: 'Opal & Dusk',
    slug: 'opal-and-dusk',
    specialization: 'Raw Opal & Moonstone Wire-Wrapped Pendants',
    about: 'Ethereal wire wrapping using non-tarnish copper and silver wire around iridescent Ethiopian opal and Sri Lankan moonstone cabs.',
    location: 'Islamabad, ICT',
    logo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    reviewCount: 118,
    productCount: 16,
    completedOrders: 230,
    verificationStatus: 'approved',
    verificationDocsUploaded: true,
    commissionRate: 10,
    shippingFee: 220,
    freeShippingThreshold: 5000,
    payoutMethod: 'Faysal Bank',
    accountDetails: 'IBAN: PK18FAYS000291029310',
    createdAt: '2023-11-25'
  },
  {
    id: 's-12',
    userId: 'u-s12',
    shopName: 'Nisa Hair Jewels',
    slug: 'nisa-hair-jewels',
    specialization: 'Hand-beaded Bridal Hair Pins & Pearl Hair Combs',
    about: 'Exquisite hair pins, beaded floral vines, and zircon hair combs designed for brides, engagement parties and festivities.',
    location: 'Karachi, Sindh',
    logo: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    reviewCount: 52,
    productCount: 9,
    completedOrders: 110,
    verificationStatus: 'approved',
    verificationDocsUploaded: true,
    commissionRate: 10,
    shippingFee: 200,
    freeShippingThreshold: 4500,
    payoutMethod: 'Askari Bank',
    accountDetails: 'IBAN: PK09ASKA0001928102931',
    createdAt: '2024-03-01'
  },
  {
    id: 's-13',
    userId: 'u-s13',
    shopName: 'Luna Crafts Studio',
    slug: 'luna-crafts-studio',
    specialization: 'Boho Brass & Gemstone Charm Bracelets',
    about: 'Bohemian raw brass charms, moon phase lockets and turquoise accent jewelry lovingly crafted in our home studio.',
    location: 'Sialkot, Punjab',
    logo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1200&q=80',
    rating: 4.65,
    reviewCount: 38,
    productCount: 11,
    completedOrders: 82,
    verificationStatus: 'approved',
    verificationDocsUploaded: true,
    commissionRate: 10,
    shippingFee: 220,
    freeShippingThreshold: 3500,
    payoutMethod: 'JazzCash',
    accountDetails: 'Account: 03009988776',
    createdAt: '2024-04-10'
  },
  {
    id: 's-14',
    userId: 'u-s14',
    shopName: 'Handmade Spark',
    slug: 'handmade-spark',
    specialization: 'Enamel & Cubic Zirconia Dainty Studs',
    about: 'Sparkling colorful enamel floral pins, sterling silver tiny nose pins, and daily wear micro zircon earrings.',
    location: 'Gujranwala, Punjab',
    logo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    reviewCount: 41,
    productCount: 13,
    completedOrders: 98,
    verificationStatus: 'approved',
    verificationDocsUploaded: true,
    commissionRate: 10,
    shippingFee: 200,
    freeShippingThreshold: 3000,
    payoutMethod: 'Bank AL Habib',
    accountDetails: 'IBAN: PK22BAHL000102938102',
    createdAt: '2024-02-15'
  },
  {
    id: 's-15',
    userId: 'u-s15',
    shopName: 'Suraya Silver',
    slug: 'suraya-silver',
    specialization: 'Traditional Chandi (Silver) Payal & Ghungroo Anklets',
    about: 'Authentic 925 sterling silver anklets with soft jingling ghungroo bells, tribal Afghan silver pendants, and filigree rings.',
    location: 'Hyderabad, Sindh',
    logo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    reviewCount: 130,
    productCount: 17,
    completedOrders: 290,
    verificationStatus: 'approved',
    verificationDocsUploaded: true,
    commissionRate: 10,
    shippingFee: 230,
    freeShippingThreshold: 5000,
    payoutMethod: 'Meezan Bank',
    accountDetails: 'IBAN: PK77MEZN0001928102931',
    createdAt: '2023-10-01'
  }
];

export const DEMO_PRODUCTS: Product[] = [
  // 1. Noor Jewelry Studio
  {
    id: 'p-1',
    title: 'Custom Urdu Nameplate Necklace in 925 Silver',
    slug: 'custom-urdu-nameplate-necklace-925-silver',
    sellerId: 's-1',
    sellerShopName: 'Noor Jewelry Studio',
    sellerLogo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    category: 'Personalized Jewelry',
    material: '925 Sterling Silver',
    metalType: 'Sterling Silver',
    color: 'Silver',
    occasion: 'Anniversary, Birthday, Everyday',
    shortDescription: 'Custom hand-calligraved Urdu or English name necklace in solid 925 sterling silver.',
    fullDescription: 'Handcrafted by skilled Lahore calligraphers and jewelers. Every nameplate is carefully laser cut from solid 925 sterling silver, hand-polished to a mirror shine, and hooked onto a delicate yet durable curb chain. Water-resistant, nickel-free, and hypoallergenic.',
    price: 3850,
    originalPrice: 4500,
    stock: 25,
    sku: 'NJS-NAM-001',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1611591475193-4a11b68904e5?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.9,
    reviewCount: 54,
    salesCount: 140,
    isBestseller: true,
    isFeatured: true,
    isCustomizable: true,
    customizationConfig: {
      allowText: true,
      textLabel: 'Enter Name in Urdu or English (e.g. Ayesha / عائشہ)',
      maxCharacters: 15,
      allowFontSelection: true,
      fonts: ['Traditional Nastaliq', 'Modern Arabic Script', 'English Cursive'],
      allowNote: true,
      noteLabel: 'Special packaging note / gift message'
    },
    variants: [
      { id: 'v-1', name: '16 Inch Chain / Pure Silver', price: 3850, stock: 15, sku: 'NJS-NAM-16' },
      { id: 'v-2', name: '18 Inch Chain / Pure Silver', price: 4050, stock: 10, sku: 'NJS-NAM-18' },
      { id: 'v-3', name: '18 Inch Chain / 18K Gold Plated', price: 4450, stock: 8, sku: 'NJS-NAM-18G' }
    ],
    careInstructions: 'Avoid direct contact with heavy perfumes. Store in airtight velvet pouch provided.',
    handmadeProcess: 'Hand calligraved on brass/silver sheet, precision sawed, hand filed, and electroplated.',
    productionTimeDays: 3,
    status: 'published',
    createdAt: '2024-02-10'
  },
  {
    id: 'p-2',
    title: 'Vintage Filigree Silver Choker Necklace',
    slug: 'vintage-filigree-silver-choker-necklace',
    sellerId: 's-1',
    sellerShopName: 'Noor Jewelry Studio',
    sellerLogo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    category: 'Necklaces',
    material: '925 Sterling Silver',
    metalType: 'Sterling Silver',
    color: 'Oxidized Silver',
    occasion: 'Festive, Wedding, Eid',
    shortDescription: 'Intricate Mughal inspired filigree silver choker with tiny pearl drops.',
    fullDescription: 'An exquisite vintage oxidized sterling silver choker boasting delicate lace-like wire filigree work created by senior artisans in Lahore. Features adjustable velvet ribbon closure.',
    price: 6500,
    originalPrice: 7200,
    stock: 8,
    sku: 'NJS-FIL-002',
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 5.0,
    reviewCount: 22,
    salesCount: 45,
    isNew: true,
    isFeatured: true,
    isCustomizable: false,
    careInstructions: 'Wipe with soft silver polishing cloth after each wear.',
    handmadeProcess: 'Traditional silver wire twisting and soldering technique.',
    productionTimeDays: 2,
    status: 'published',
    createdAt: '2024-05-01'
  },
  {
    id: 'p-3',
    title: 'Engraved Initial Silver Coin Ring',
    slug: 'engraved-initial-silver-coin-ring',
    sellerId: 's-1',
    sellerShopName: 'Noor Jewelry Studio',
    sellerLogo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    category: 'Rings',
    material: '925 Sterling Silver',
    metalType: 'Sterling Silver',
    color: 'Silver',
    occasion: 'Everyday',
    shortDescription: 'Adjustable sterling silver signet ring with hand-stamped single initial.',
    fullDescription: 'Hand-hammered signet coin ring made from solid sterling silver. Features a subtle organic texture along the band and a hand-engraved initial of your choice.',
    price: 2450,
    originalPrice: 2800,
    stock: 18,
    sku: 'NJS-RNG-003',
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.8,
    reviewCount: 31,
    salesCount: 88,
    isCustomizable: true,
    customizationConfig: {
      allowText: true,
      textLabel: 'Enter 1 Initial (e.g. M, Z, A)',
      maxCharacters: 2
    },
    variants: [
      { id: 'v-4', name: 'US Size 6 (Adjustable)', price: 2450, stock: 10, sku: 'RNG-S6' },
      { id: 'v-5', name: 'US Size 8 (Adjustable)', price: 2450, stock: 8, sku: 'RNG-S8' }
    ],
    productionTimeDays: 2,
    status: 'published',
    createdAt: '2024-03-15'
  },

  // 2. Pearl & Thread
  {
    id: 'p-4',
    title: 'Freshwater Baroque Pearl Choker with Gold Clasp',
    slug: 'freshwater-baroque-pearl-choker-gold-clasp',
    sellerId: 's-2',
    sellerShopName: 'Pearl & Thread',
    sellerLogo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    category: 'Pearl Jewelry',
    material: 'Freshwater Pearl & 14K Gold Filled',
    color: 'White & Gold',
    occasion: 'Bridal, Dinner, Gift',
    shortDescription: 'Lustrous, organic shaped genuine freshwater baroque pearls hand-knotted on silk thread.',
    fullDescription: 'Every single baroque pearl possesses a unique organic shape and soft rainbow luster. Individually hand-knotted on strong Japanese silk wire to prevent wear, finished with a heavy 14K gold filled toggle clasp.',
    price: 5200,
    originalPrice: 6000,
    stock: 12,
    sku: 'PT-PRL-101',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.9,
    reviewCount: 41,
    salesCount: 92,
    isBestseller: true,
    isFeatured: true,
    careInstructions: 'Pearls love skin oils! Wear often, keep away from hairsprays and chlorine.',
    handmadeProcess: 'Hand strung and double knotted between every pearl.',
    productionTimeDays: 2,
    status: 'published',
    createdAt: '2024-01-20'
  },
  {
    id: 'p-5',
    title: 'Dainty Pearl Threader Earrings',
    slug: 'dainty-pearl-threader-earrings',
    sellerId: 's-2',
    sellerShopName: 'Pearl & Thread',
    sellerLogo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    category: 'Earrings',
    material: 'Freshwater Pearl & 14K Gold Plated Chain',
    color: 'Gold & Ivory',
    occasion: 'Everyday, Party',
    shortDescription: 'Ultra-delicate chain threader earrings ending in a luminous teardrop pearl.',
    fullDescription: 'Flowing 14K gold plated box chain threaders that glide through your ear lobe smoothly. Weightless and breathtaking when caught in natural light.',
    price: 2200,
    originalPrice: 2600,
    stock: 20,
    sku: 'PT-EAR-102',
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.7,
    reviewCount: 28,
    salesCount: 64,
    isNew: true,
    productionTimeDays: 1,
    status: 'published',
    createdAt: '2024-04-18'
  },

  // 3. Aura Handmade
  {
    id: 'p-6',
    title: 'Terracotta & Olive Arch Polymer Clay Earrings',
    slug: 'terracotta-olive-arch-polymer-clay-earrings',
    sellerId: 's-3',
    sellerShopName: 'Aura Handmade',
    sellerLogo: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80',
    category: 'Clay Jewelry',
    material: 'Polymer Clay & Surgical Steel Posts',
    color: 'Terracotta & Olive Green',
    occasion: 'Casual, Office, Art Gallery',
    shortDescription: 'Featherlight modern geometric polymer clay dangles with hypoallergenic stainless steel posts.',
    fullDescription: 'Custom hand-mixed clay colors featuring arch cutouts, textured linen embossing, and raw brass charm accents. So lightweight you will forget you are wearing statement earrings all day long!',
    price: 1850,
    originalPrice: 2200,
    stock: 30,
    sku: 'AURA-CLY-01',
    images: [
      'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.9,
    reviewCount: 78,
    salesCount: 210,
    isBestseller: true,
    isFeatured: true,
    careInstructions: 'Clean gently with damp cloth or isopropyl alcohol if makeup touches clay.',
    handmadeProcess: 'Conditioned, cut, oven-baked, sanded, drilled, and assembled with brass jump rings.',
    productionTimeDays: 2,
    status: 'published',
    createdAt: '2023-11-15'
  },
  {
    id: 'p-7',
    title: 'Earthy Botanical Monstera Leaf Clay Studs Set',
    slug: 'earthy-botanical-monstera-leaf-clay-studs-set',
    sellerId: 's-3',
    sellerShopName: 'Aura Handmade',
    sellerLogo: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80',
    category: 'Clay Jewelry',
    material: 'Polymer Clay',
    color: 'Sage & Sand',
    occasion: 'Everyday',
    shortDescription: 'Pack of 3 mini minimalist botanical stud pairs for multiple ear piercings.',
    fullDescription: 'Includes 1 pair monstera leaves, 1 pair textured sand circles, and 1 pair sage green arches. Hypoallergenic titanium ear posts.',
    price: 2100,
    originalPrice: 2500,
    stock: 15,
    sku: 'AURA-CLY-02',
    images: [
      'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.8,
    reviewCount: 33,
    salesCount: 85,
    productionTimeDays: 2,
    status: 'published',
    createdAt: '2024-02-28'
  },

  // 4. Rivaaz Gemstones
  {
    id: 'p-8',
    title: 'Raw Swat Emerald & Sterling Silver Solitaire Ring',
    slug: 'raw-swat-emerald-sterling-silver-solitaire-ring',
    sellerId: 's-7',
    sellerShopName: 'Rivaaz Gemstones',
    sellerLogo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    category: 'Gemstone Jewelry',
    material: 'Natural Swat Emerald & 925 Silver',
    metalType: '925 Silver',
    stoneType: 'Raw Uncut Emerald',
    color: 'Deep Emerald Green',
    occasion: 'Engagement, Special Gift, Festive',
    shortDescription: 'Authentic unpolished rough Swat emerald set in hand-bezel silver band.',
    fullDescription: 'Mined ethically in the Swat Valley of Pakistan, this raw emerald retains its natural crystal structure and vibrant forest green hue. Set securely in a textured rustic 925 sterling silver claw bezel.',
    price: 8900,
    originalPrice: 10500,
    stock: 6,
    sku: 'RIV-EME-801',
    images: [
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 5.0,
    reviewCount: 46,
    salesCount: 110,
    isBestseller: true,
    isFeatured: true,
    variants: [
      { id: 'v-10', name: 'Ring Size 6 (Adjustable)', price: 8900, stock: 2, sku: 'EME-S6' },
      { id: 'v-11', name: 'Ring Size 7 (Adjustable)', price: 8900, stock: 2, sku: 'EME-S7' },
      { id: 'v-12', name: 'Ring Size 8 (Adjustable)', price: 8900, stock: 2, sku: 'EME-S8' }
    ],
    productionTimeDays: 3,
    status: 'published',
    createdAt: '2023-10-10'
  },
  {
    id: 'p-9',
    title: 'Lapis Lazuli Raw Stone Pendant Necklace',
    slug: 'lapis-lazuli-raw-stone-pendant-necklace',
    sellerId: 's-7',
    sellerShopName: 'Rivaaz Gemstones',
    sellerLogo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    category: 'Pendants',
    material: 'Natural Lapis Lazuli & Silver Wire',
    color: 'Deep Royal Blue with Pyrite Gold Specks',
    occasion: 'Everyday, Birthday',
    shortDescription: 'Genuine Badakhshan lapis lazuli crystal pendant on a 20-inch silver box chain.',
    fullDescription: 'Royal blue natural lapis lazuli displaying golden pyrite flecks. Hand wire wrapped with non-tarnish silver wire.',
    price: 4200,
    originalPrice: 4800,
    stock: 14,
    sku: 'RIV-LAP-802',
    images: [
      'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.9,
    reviewCount: 29,
    salesCount: 75,
    productionTimeDays: 2,
    status: 'published',
    createdAt: '2023-12-01'
  },

  // 5. Zarafshan Bridal
  {
    id: 'p-10',
    title: 'Royal Kundan Guluband Choker & Jhumka Set',
    slug: 'royal-kundan-guluband-choker-jhumka-set',
    sellerId: 's-9',
    sellerShopName: 'Zarafshan Bridal',
    sellerLogo: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=200&q=80',
    category: 'Bridal Jewelry',
    material: 'Brass Alloy with 22K Gold Foil & Genuine Pearls',
    color: 'Antique Gold & Emerald Green Accents',
    occasion: 'Barat, Walima, Nikkah, Festive',
    shortDescription: 'Heirloom quality handcrafted royal Kundan choker set complete with matching statement jhumkas and maang tikka.',
    fullDescription: 'Hand-set glass Kundan stones encircled by micro-pearl drops and emerald gemstone beads. Crafted by master karigars adhering to heritage royal court techniques. Comes in velvet wooden heirloom presentation box.',
    price: 24500,
    originalPrice: 28000,
    stock: 4,
    sku: 'ZAR-BDL-901',
    images: [
      'https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 5.0,
    reviewCount: 38,
    salesCount: 62,
    isBestseller: true,
    isFeatured: true,
    isCustomizable: true,
    customizationConfig: {
      allowNote: true,
      noteLabel: 'Custom pearl drop color request (e.g. Ruby Red, Pearl White, Turquoise)'
    },
    careInstructions: 'Store flat in velvet case. Do not apply liquid cleaner.',
    handmadeProcess: 'Takes 14 days of manual Kundan setting and thread stringing per set.',
    productionTimeDays: 5,
    status: 'published',
    createdAt: '2023-09-20'
  },
  {
    id: 'p-11',
    title: 'Handcrafted Pearl & Zircon Matha Patti',
    slug: 'handcrafted-pearl-zircon-matha-patti',
    sellerId: 's-9',
    sellerShopName: 'Zarafshan Bridal',
    sellerLogo: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=200&q=80',
    category: 'Bridal Jewelry',
    material: 'Gold Plated & Pearl Clusters',
    color: 'Gold & Ivory',
    occasion: 'Nikkah, Mehndi',
    shortDescription: 'Intricate three-tier bridal forehead band embellished with pearl strings and central tikka.',
    fullDescription: 'Frames the bride face with royal grace. Flexible light wire construction allows secure pinning into hair doughs or braid hairstyles.',
    price: 9800,
    originalPrice: 11500,
    stock: 5,
    sku: 'ZAR-MTH-902',
    images: [
      'https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.95,
    reviewCount: 19,
    salesCount: 40,
    productionTimeDays: 4,
    status: 'published',
    createdAt: '2024-01-10'
  },

  // 6. The Beaded Edit
  {
    id: 'p-12',
    title: 'Miyuki Japanese Bead Loom Bracelet - Pastel Geo Pattern',
    slug: 'miyuki-japanese-bead-loom-bracelet-pastel-geo',
    sellerId: 's-4',
    sellerShopName: 'The Beaded Edit',
    sellerLogo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    category: 'Beaded Jewelry',
    material: 'Miyuki Delica Glass Beads & Adjustable Cord',
    color: 'Pastel Pink, Lavender & Gold',
    occasion: 'Everyday, Gift, Summer',
    shortDescription: 'Precision loom woven glass seed bead bracelet with sliding cord closure.',
    fullDescription: 'Over 800 individual Japanese Miyuki glass beads woven row by row on a bead loom. Soft against skin, water resistant, and easily adjustable to fit wrist sizes from 5.5 to 8 inches.',
    price: 1950,
    originalPrice: 2300,
    stock: 22,
    sku: 'TBE-BD-401',
    images: [
      'https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1611591475193-4a11b68904e5?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.8,
    reviewCount: 27,
    salesCount: 78,
    isFeatured: true,
    productionTimeDays: 2,
    status: 'published',
    createdAt: '2024-03-20'
  },
  {
    id: 'p-13',
    title: 'Boho Multi-Strand Seed Bead Daisy Choker',
    slug: 'boho-multi-strand-seed-bead-daisy-choker',
    sellerId: 's-4',
    sellerShopName: 'The Beaded Edit',
    sellerLogo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    category: 'Beaded Jewelry',
    material: 'Glass Beads & Stainless Steel Clasp',
    color: 'White Daisies on Clear Cord',
    occasion: 'Vacation, Casual',
    shortDescription: 'Hand-beaded flower chain necklace popular for summer layering.',
    fullDescription: 'Each tiny daisy flower is beaded by hand using vibrant glass seed beads. Light and playful.',
    price: 1450,
    originalPrice: 1750,
    stock: 25,
    sku: 'TBE-BD-402',
    images: [
      'https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.7,
    reviewCount: 18,
    salesCount: 52,
    productionTimeDays: 1,
    status: 'published',
    createdAt: '2024-04-05'
  },

  // 7. Qamar Resin Art
  {
    id: 'p-14',
    title: 'Pressed Northern Wildflower Gold Resin Pendant',
    slug: 'pressed-northern-wildflower-gold-resin-pendant',
    sellerId: 's-8',
    sellerShopName: 'Qamar Resin Art',
    sellerLogo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    category: 'Resin Jewelry',
    material: 'UV Resin, Real Dried Flowers, 24K Gold Flakes',
    color: 'Crystal Clear, Violet & Gold',
    occasion: 'Birthday Gift, Spring, Anniversary',
    shortDescription: 'Real dried forget-me-not blossoms and golden leaf suspended inside crystal resin medallion.',
    fullDescription: 'Flowers hand-harvested from Hunza Valley and pressed for 3 weeks before being permanently preserved inside crystal UV clear resin. Suspended on an 18K gold-plated stainless steel chain.',
    price: 2850,
    originalPrice: 3200,
    stock: 16,
    sku: 'QMR-RSN-501',
    images: [
      'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.9,
    reviewCount: 42,
    salesCount: 115,
    isBestseller: true,
    isFeatured: true,
    productionTimeDays: 2,
    status: 'published',
    createdAt: '2024-02-01'
  },

  // 8. Suraya Silver
  {
    id: 'p-15',
    title: 'Traditional 925 Silver Ghungroo Payal (Anklets Pair)',
    slug: 'traditional-925-silver-ghungroo-payal-anklets-pair',
    sellerId: 's-15',
    sellerShopName: 'Suraya Silver',
    sellerLogo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    category: 'Anklets',
    material: '925 Solid Sterling Silver',
    color: 'Silver',
    occasion: 'Wedding, Eid, Daily',
    shortDescription: 'Pair of hand-twisted solid silver anklets featuring musical jingle ghungroo bell drops.',
    fullDescription: 'A classic Pakistani tradition. Pair of heavy 925 solid sterling silver foot chains crafted with delicate spiral link connectors and tiny chiming ghungroos.',
    price: 7400,
    originalPrice: 8200,
    stock: 10,
    sku: 'SUR-ANK-701',
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.95,
    reviewCount: 36,
    salesCount: 95,
    isBestseller: true,
    isFeatured: true,
    productionTimeDays: 3,
    status: 'published',
    createdAt: '2023-11-05'
  },

  // 9. Opal & Dusk
  {
    id: 'p-16',
    title: 'Ethiopian Fire Opal Wire Wrapped Tree of Life Pendant',
    slug: 'ethiopian-fire-opal-wire-wrapped-tree-of-life-pendant',
    sellerId: 's-11',
    sellerShopName: 'Opal & Dusk',
    sellerLogo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    category: 'Pendants',
    material: 'Ethiopian Fire Opal & German Silver Wire',
    color: 'Iridescent Rainbow & Antique Silver',
    occasion: 'Special Gift, Spiritual, Birthday',
    shortDescription: 'Mesmerizing opal cabochon woven with intricate silver tree roots.',
    fullDescription: 'A 100% natural, uncut Ethiopian fire opal displaying brilliant flashes of red, orange and green fire when lit from any angle. Intricately wrapped by hand into a symbolic Tree of Life design.',
    price: 6800,
    originalPrice: 7500,
    stock: 7,
    sku: 'OPL-OPL-601',
    images: [
      'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.9,
    reviewCount: 25,
    salesCount: 50,
    isNew: true,
    productionTimeDays: 3,
    status: 'published',
    createdAt: '2024-04-12'
  },

  // 10. The Jewelry Atelier
  {
    id: 'p-17',
    title: '14K Gold Plated Hammered Dome Bangle Set',
    slug: '14k-gold-plated-hammered-dome-bangle-set',
    sellerId: 's-6',
    sellerShopName: 'The Jewelry Atelier',
    sellerLogo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    category: 'Bangles',
    material: '14K Gold Plated Brass',
    color: 'Warm Gold',
    occasion: 'Festive, Party, Office',
    shortDescription: 'Set of 3 minimalist open cuff bangles with artisan hand-hammered light reflecting facets.',
    fullDescription: 'Heavy-gauge solid brass electroplated in 2.5 microns of 14K yellow gold. High polished inner smooth band for comfortable skin wear.',
    price: 4600,
    originalPrice: 5200,
    stock: 14,
    sku: 'TJA-BNG-301',
    images: [
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.85,
    reviewCount: 31,
    salesCount: 72,
    productionTimeDays: 2,
    status: 'published',
    createdAt: '2024-01-25'
  },

  // 11. Clay Charm Studio
  {
    id: 'p-18',
    title: 'Embossed Terracotta Jhumkas with Brass Drops',
    slug: 'embossed-terracotta-jhumkas-brass-drops',
    sellerId: 's-5',
    sellerShopName: 'Clay Charm Studio',
    sellerLogo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    category: 'Earrings',
    material: 'Terracotta Clay & Brass Ghungroos',
    color: 'Terracotta & Gold',
    occasion: 'Mehndi, Cultural Events',
    shortDescription: 'Hand-molded terracotta clay bell jhumkas with hand-painted gold leaf detail.',
    fullDescription: 'Fired local clay bells painted with non-fading lacquer seal. Weightless traditional silhouette.',
    price: 1650,
    originalPrice: 1950,
    stock: 20,
    sku: 'CCS-TER-201',
    images: [
      'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.75,
    reviewCount: 19,
    salesCount: 48,
    productionTimeDays: 2,
    status: 'published',
    createdAt: '2024-03-01'
  },

  // 12. Nisa Hair Jewels
  {
    id: 'p-19',
    title: 'Freshwater Pearl & Crystal Bridal Hair Vine',
    slug: 'freshwater-pearl-crystal-bridal-hair-vine',
    sellerId: 's-12',
    sellerShopName: 'Nisa Hair Jewels',
    sellerLogo: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80',
    category: 'Bridal Jewelry',
    material: 'Freshwater Pearls, Austrian Crystals & Gold Wire',
    color: 'Ivory & Gold',
    occasion: 'Bridal, Barat, Engagement',
    shortDescription: '12-inch flexible hair vine that molds seamlessly into bridal updos or open curls.',
    fullDescription: 'Handcrafted pearl branch loops and glistening marquise crystal leaves wired together into a soft, malleable crown piece.',
    price: 3950,
    originalPrice: 4600,
    stock: 9,
    sku: 'NHJ-HIR-101',
    images: [
      'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.9,
    reviewCount: 22,
    salesCount: 55,
    isFeatured: true,
    productionTimeDays: 2,
    status: 'published',
    createdAt: '2024-02-14'
  },

  // 13. Handmade Spark
  {
    id: 'p-20',
    title: 'Hand-Enameled Poppy Floral Lapel Brooch',
    slug: 'hand-enameled-poppy-floral-lapel-brooch',
    sellerId: 's-14',
    sellerShopName: 'Handmade Spark',
    sellerLogo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    category: 'Brooches',
    material: 'Brass & Cold Enamel',
    color: 'Crimson Red & Black',
    occasion: 'Coat Pin, Dupatta Pin, Gift',
    shortDescription: 'Vibrant hand-painted cold enamel poppy blossom coat pin.',
    fullDescription: 'Sculpted brass petal backing painted with glossy scratch-resistant hard enamel.',
    price: 1550,
    originalPrice: 1800,
    stock: 18,
    sku: 'HMS-BRC-01',
    images: [
      'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.8,
    reviewCount: 14,
    salesCount: 38,
    productionTimeDays: 1,
    status: 'published',
    createdAt: '2024-03-28'
  }
];

export const DEMO_REVIEWS: ProductReview[] = [
  {
    id: 'r-1',
    productId: 'p-1',
    productTitle: 'Custom Urdu Nameplate Necklace in 925 Silver',
    customerId: 'u-c1',
    customerName: 'Fatima Zohra',
    rating: 5,
    reviewText: 'MashAllah the Urdu calligraphy quality is beyond my expectations! Solid 925 silver with beautiful finish. Fast delivery from Lahore to Karachi within 3 days.',
    date: '2024-06-12',
    verifiedPurchase: true,
    sellerReply: 'Thank you so much Fatima! It was an absolute pleasure carving this piece for you.'
  },
  {
    id: 'r-2',
    productId: 'p-1',
    productTitle: 'Custom Urdu Nameplate Necklace in 925 Silver',
    customerId: 'u-c2',
    customerName: 'Maryam Shahid',
    rating: 5,
    reviewText: 'Bought this as a graduation gift for my sister with her name in Cursive script. She cried tears of joy! The packaging box was so premium too.',
    date: '2024-06-02',
    verifiedPurchase: true
  },
  {
    id: 'r-3',
    productId: 'p-4',
    productTitle: 'Freshwater Baroque Pearl Choker with Gold Clasp',
    customerId: 'u-c3',
    customerName: 'Saba Parvez',
    rating: 5,
    reviewText: 'Genuine baroque pearls with real luster! You can tell each pearl was individually hand-knotted. Loved supporting Pearl & Thread Karachi!',
    date: '2024-05-20',
    verifiedPurchase: true
  },
  {
    id: 'r-4',
    productId: 'p-6',
    productTitle: 'Terracotta & Olive Arch Polymer Clay Earrings',
    customerId: 'u-c4',
    customerName: 'Amina Tariq',
    rating: 5,
    reviewText: 'Super lightweight! I wore them all day to an outdoor art exhibit in Islamabad and didn\'t feel any pull on my earlobes.',
    date: '2024-05-18',
    verifiedPurchase: true
  },
  {
    id: 'r-5',
    productId: 'p-8',
    productTitle: 'Raw Swat Emerald & Sterling Silver Solitaire Ring',
    customerId: 'u-c5',
    customerName: 'Bilal Ahmed',
    rating: 5,
    reviewText: 'Proposed to my fiancee with this raw Pakistani emerald ring from Rivaaz Gemstones Peshawar! She loves raw stone jewelry and was amazed by the natural green color.',
    date: '2024-04-29',
    verifiedPurchase: true
  }
];

export const DEMO_COUPONS: Coupon[] = [
  {
    code: 'ZAVERI10',
    discountType: 'percentage',
    discountValue: 10,
    minSpend: 2000,
    expiryDate: '2026-12-31',
    active: true
  },
  {
    code: 'ARTISAN500',
    discountType: 'fixed',
    discountValue: 500,
    minSpend: 4000,
    expiryDate: '2026-12-31',
    active: true
  },
  {
    code: 'EIDGIFT15',
    discountType: 'percentage',
    discountValue: 15,
    minSpend: 6000,
    maxDiscount: 1500,
    expiryDate: '2026-12-31',
    active: true
  }
];

export const DEMO_ORDERS: MasterOrder[] = [
  {
    id: 'ORD-98210',
    customerId: 'c-101',
    customerName: 'Sana Malik',
    customerEmail: 'sana.malik@example.com',
    customerPhone: '+923214567890',
    shippingAddress: {
      id: 'addr-1',
      fullName: 'Sana Malik',
      phone: '+923214567890',
      addressLine: 'House 42-B, Street 12, Phase 5 DHA',
      city: 'Lahore',
      province: 'Punjab',
      postalCode: '54000',
      isDefault: true
    },
    paymentMethod: 'COD',
    paymentStatus: 'Paid',
    totalItems: 2,
    subtotal: 5700,
    discountAmount: 500,
    totalShipping: 450,
    grandTotal: 5650,
    couponCode: 'ARTISAN500',
    masterStatus: 'Processing',
    createdAt: '2026-07-25T14:30:00Z',
    updatedAt: '2026-07-26T09:00:00Z',
    sellerOrders: [
      {
        id: 'SO-98210-A',
        masterOrderId: 'ORD-98210',
        sellerId: 's-1',
        sellerShopName: 'Noor Jewelry Studio',
        items: [
          {
            productId: 'p-1',
            productTitle: 'Custom Urdu Nameplate Necklace in 925 Silver',
            productImage: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=400&q=80',
            price: 3850,
            quantity: 1,
            variantName: '16 Inch Chain / Pure Silver',
            customization: {
              customText: 'Sana / ثناء',
              selectedFont: 'Traditional Nastaliq'
            }
          }
        ],
        subtotal: 3850,
        shippingFee: 250,
        total: 4100,
        status: 'Processing',
        trackingNumber: 'TCS-92810291',
        courierName: 'TCS Express'
      },
      {
        id: 'SO-98210-B',
        masterOrderId: 'ORD-98210',
        sellerId: 's-3',
        sellerShopName: 'Aura Handmade',
        items: [
          {
            productId: 'p-6',
            productTitle: 'Terracotta & Olive Arch Polymer Clay Earrings',
            productImage: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=400&q=80',
            price: 1850,
            quantity: 1
          }
        ],
        subtotal: 1850,
        shippingFee: 200,
        total: 2050,
        status: 'Confirmed',
        trackingNumber: '',
        courierName: 'Leopard Courier'
      }
    ]
  },
  {
    id: 'ORD-98195',
    customerId: 'c-102',
    customerName: 'Hassan Raza',
    customerEmail: 'hassan.raza@example.com',
    customerPhone: '+923009876543',
    shippingAddress: {
      id: 'addr-2',
      fullName: 'Hassan Raza',
      phone: '+923009876543',
      addressLine: 'Flat 402, Al-Najeebi Heights, PECHS Block 2',
      city: 'Karachi',
      province: 'Sindh',
      postalCode: '75400',
      isDefault: true
    },
    paymentMethod: 'Bank Transfer',
    paymentStatus: 'Paid',
    paymentProofUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80',
    totalItems: 1,
    subtotal: 8900,
    discountAmount: 0,
    totalShipping: 250,
    grandTotal: 9150,
    masterStatus: 'Shipped',
    createdAt: '2026-07-22T10:15:00Z',
    updatedAt: '2026-07-24T16:00:00Z',
    sellerOrders: [
      {
        id: 'SO-98195-A',
        masterOrderId: 'ORD-98195',
        sellerId: 's-7',
        sellerShopName: 'Rivaaz Gemstones',
        items: [
          {
            productId: 'p-8',
            productTitle: 'Raw Swat Emerald & Sterling Silver Solitaire Ring',
            productImage: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=400&q=80',
            price: 8900,
            quantity: 1,
            variantName: 'Ring Size 7 (Adjustable)'
          }
        ],
        subtotal: 8900,
        shippingFee: 250,
        total: 9150,
        status: 'Shipped',
        trackingNumber: 'M&P-8819201',
        courierName: 'M&P Express',
        shippedAt: '2026-07-24'
      }
    ]
  }
];

export const DEMO_MESSAGES: DirectMessage[] = [
  {
    id: 'm-1',
    conversationId: 'conv-c1-s1',
    customerId: 'u-c1',
    customerName: 'Fatima Zohra',
    sellerId: 's-1',
    sellerShopName: 'Noor Jewelry Studio',
    senderRole: 'customer',
    text: 'Assalam o Alaikum! Can I order a custom Urdu nameplate necklace with 2 names connected on the same chain?',
    timestamp: '2026-07-26T10:14:00Z',
    read: true
  },
  {
    id: 'm-2',
    conversationId: 'conv-c1-s1',
    customerId: 'u-c1',
    customerName: 'Fatima Zohra',
    sellerId: 's-1',
    sellerShopName: 'Noor Jewelry Studio',
    senderRole: 'seller',
    text: 'Walaikum Assalam Fatima! Yes absolutely! We can do two names joined with a delicate heart connector. You can place the order under custom option and write both names.',
    timestamp: '2026-07-26T10:22:00Z',
    read: true
  }
];

export const DEMO_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n-1',
    targetRole: 'seller',
    targetSellerId: 's-1',
    title: 'New Order Received!',
    message: 'You have a new order SO-98210-A for PKR 4,100 from Sana Malik.',
    link: '/seller-dashboard/orders/SO-98210-A',
    read: false,
    createdAt: '2026-07-25T14:30:00Z'
  },
  {
    id: 'n-2',
    targetRole: 'admin',
    title: 'New Seller Application Submitted',
    message: 'Crafty Threads has submitted a new jewelry seller application for review.',
    link: '/admin/sellers',
    read: false,
    createdAt: '2026-07-26T11:00:00Z'
  },
  {
    id: 'n-3',
    targetRole: 'customer',
    targetUserId: 'c-101',
    title: 'Order Status Update',
    message: 'Your order ORD-98210 is now being processed by Noor Jewelry Studio.',
    link: '/account/orders/ORD-98210',
    read: false,
    createdAt: '2026-07-26T09:00:00Z'
  }
];

export const DEMO_PAYOUTS: SellerPayout[] = [
  {
    id: 'pay-1',
    sellerId: 's-1',
    sellerShopName: 'Noor Jewelry Studio',
    amount: 18500,
    period: 'July 1 - July 15, 2026',
    status: 'Paid',
    requestedAt: '2026-07-16',
    paidAt: '2026-07-18',
    payoutMethod: 'Meezan Bank Ltd (IBAN: PK36MEZN...)'
  },
  {
    id: 'pay-2',
    sellerId: 's-7',
    sellerShopName: 'Rivaaz Gemstones',
    amount: 24200,
    period: 'July 1 - July 15, 2026',
    status: 'Pending',
    requestedAt: '2026-07-16',
    payoutMethod: 'Bank of Punjab (IBAN: PK11BOPB...)'
  }
];

export const DEMO_CUSTOM_REQUESTS: CustomJewelryRequest[] = [
  {
    id: 'req-1',
    customerId: 'u-c1',
    customerName: 'Zainab Qureshi',
    customerEmail: 'zainab.q@example.com',
    customerPhone: '+923001122334',
    jewelryType: 'Bridal Jewelry',
    budgetPKR: 35000,
    preferredMaterial: 'Kundan & Fresh Pearls',
    description: 'Looking for a custom royal choker with dark maroon pearl droplets matching my wedding lehenga. Attached my dress picture.',
    preferredSellerId: 's-9',
    status: 'In Review',
    createdAt: '2026-07-24'
  }
];
