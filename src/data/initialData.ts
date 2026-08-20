import { LoungeSpot, MenuItem, PaymentTransaction, Reservation, InventoryItem, StaffMember, SystemSettings, AuditLogEntry, LoungeService, ServiceRequest } from '../types';

export const LOUNGE_INFO = {
  name: "My Tripple A's Lounge & Guest House",
  shortName: "My Tripple A's",
  tagline: "Premier Hospitality, VIP Lounge & Luxury Guest Rooms",
  address: "26 Tiangay Street, Lewabu, Bo",
  landmark: "Behind the Musa St. Market, Bo - Kenema Highway",
  city: "Bo, Southern Province, Sierra Leone",
  phoneNumbers: [
    "+232 76 646 324",
    "+232 76 665 910",
    "+232 72 345 793",
    "+232 32 562 676"
  ],
  primaryPhone: "+232 76 646 324",
  usdRate: 22.5, // 1 USD = 22.5 SLE (New Leones)
  currencySymbolSLE: "NLe",
  orangeMerchantCode: "OM-884210",
  afrimoneyMerchantCode: "AF-55209",
  bankDetails: {
    bankName: "Rokel Commercial Bank (SL) Ltd",
    accountName: "MY TRIPPLE A'S ENTERPRISE",
    accountNumber: "02-10894726-01",
    swiftCode: "ROKLSLFR"
  }
};

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  // Signature Cocktails & Drinks
  {
    id: 'm1',
    name: "Tripple A's Gold Sunset",
    category: 'cocktails',
    description: 'House secret blend of spiced rum, passion fruit puree, fresh lime, mango nectar & gold dust shimmer',
    priceSLE: 120,
    priceUSD: 5.33,
    stock: 45,
    isPopular: true,
    badge: 'Signature',
    image: '🍹'
  },
  {
    id: 'm2',
    name: 'Lewabu Tropical Mojito',
    category: 'cocktails',
    description: 'White rum, fresh garden mint, raw cane sugar, lime wedges & sparkling club soda',
    priceSLE: 95,
    priceUSD: 4.22,
    stock: 60,
    isPopular: true,
    badge: 'Bestseller',
    image: '🍸'
  },
  {
    id: 'm3',
    name: 'Blue Lagoon VIP Sparkle',
    category: 'cocktails',
    description: 'Vodka, Blue Curaçao, lemonade, splash of fresh pineapple & crushed ice',
    priceSLE: 110,
    priceUSD: 4.88,
    stock: 38,
    image: '🥂'
  },
  {
    id: 'm4',
    name: 'Bo Highway Long Island Iced Tea',
    category: 'cocktails',
    description: 'Five premium spirits, triple sec, citrus sour & cola float',
    priceSLE: 140,
    priceUSD: 6.22,
    stock: 25,
    badge: 'High Octane',
    image: '🍹'
  },

  // Beers & Ciders
  {
    id: 'm5',
    name: 'Star Beer (Chilled 650ml)',
    category: 'beers_ciders',
    description: 'Sierra Leone national favorite lager, ice cold draft bottle',
    priceSLE: 45,
    priceUSD: 2.00,
    stock: 120,
    isPopular: true,
    badge: 'Local Pride',
    image: '🍺'
  },
  {
    id: 'm6',
    name: 'Guinness Foreign Extra Stout',
    category: 'beers_ciders',
    description: 'Rich, bold, full-bodied dark malt brew',
    priceSLE: 55,
    priceUSD: 2.44,
    stock: 75,
    image: '🍺'
  },
  {
    id: 'm7',
    name: 'Heineken Premium (Bottle)',
    category: 'beers_ciders',
    description: 'Crisp international pure malt lager',
    priceSLE: 60,
    priceUSD: 2.67,
    stock: 50,
    image: '🍾'
  },
  {
    id: 'm8',
    name: 'Savanna Dry Cider',
    category: 'beers_ciders',
    description: 'Crisp dry apple cider served with lemon wedge',
    priceSLE: 55,
    priceUSD: 2.44,
    stock: 35,
    image: '🥂'
  },

  // Spirits & Bottle Service
  {
    id: 'm9',
    name: 'Hennessy VSOP (750ml Bottle)',
    category: 'spirits_bottles',
    description: 'VIP Bottle Service with 4 complimentary Red Bulls & ice bucket',
    priceSLE: 2100,
    priceUSD: 93.33,
    stock: 12,
    badge: 'VIP Service',
    image: '🥃'
  },
  {
    id: 'm10',
    name: 'Johnnie Walker Black Label (Bottle)',
    category: 'spirits_bottles',
    description: '12-year blended Scotch whisky bottle service with ice & mixers',
    priceSLE: 1500,
    priceUSD: 66.67,
    stock: 18,
    image: '🍾'
  },
  {
    id: 'm11',
    name: 'Don Julio Reposado Tequila (Tot)',
    category: 'spirits_bottles',
    description: 'Double shot served with lime slice & salt rim',
    priceSLE: 130,
    priceUSD: 5.78,
    stock: 40,
    image: '🥃'
  },

  // Kitchen & African / Continental Grill
  {
    id: 'm12',
    name: 'Bo Special Grilled Tilapia Fish',
    category: 'kitchen_grill',
    description: 'Whole fresh Tilapia fish marinated in traditional Sierra Leone pepper spices, served with sweet fried plantains & spicy onion gravy',
    priceSLE: 250,
    priceUSD: 11.11,
    stock: 30,
    isPopular: true,
    isKitchenSpecial: true,
    badge: 'Chef Special',
    image: '🐟'
  },
  {
    id: 'm13',
    name: 'Highway Suya Beef Skewers Platter',
    category: 'kitchen_grill',
    description: '4 tender chargrilled beef skewers coated in roasted peanut suya spice with fresh onion rings & tomatoes',
    priceSLE: 160,
    priceUSD: 7.11,
    stock: 45,
    isPopular: true,
    image: '🍢'
  },
  {
    id: 'm14',
    name: 'Rich Cassava Leaf with Assorted Meat & Rice',
    category: 'kitchen_grill',
    description: 'Authentic Sierra Leone cassava leaf stew simmered with smoked fish, cow foot, tender beef & steamed fragrant jasmine rice',
    priceSLE: 180,
    priceUSD: 8.00,
    stock: 25,
    badge: 'Traditional',
    image: '🍲'
  },
  {
    id: 'm15',
    name: 'Smoky Party Jollof Rice & Crispy Chicken',
    category: 'kitchen_grill',
    description: 'Woodsmoke firewood jollof rice served with seasoned quarter chicken, coleslaw and fried dodo (plantain)',
    priceSLE: 175,
    priceUSD: 7.78,
    stock: 35,
    isPopular: true,
    image: '🍗'
  },
  {
    id: 'm16',
    name: 'Hot Spicy Goat Meat Pepper Soup',
    category: 'kitchen_grill',
    description: 'Aromatic medicinal broth infused with African spices, habanero chili, and slow-cooked tender goat meat cuts',
    priceSLE: 140,
    priceUSD: 6.22,
    stock: 30,
    image: '🥣'
  },

  // Shisha Lounge
  {
    id: 'm17',
    name: 'Double Apple VIP Hookah',
    category: 'shisha_lounge',
    description: 'Al Fakher premium double apple with iced hose & charcoal refill',
    priceSLE: 150,
    priceUSD: 6.67,
    stock: 20,
    badge: 'Lounge Vibe',
    image: '💨'
  },
  {
    id: 'm18',
    name: 'Mint & Grape Berry Shisha Bowl',
    category: 'shisha_lounge',
    description: 'Cooling iced mint mixed with sweet Concord grape',
    priceSLE: 150,
    priceUSD: 6.67,
    stock: 20,
    image: '💨'
  },

  // Guest House Rooms (My Tripple A's Overnight & Rest Rates)
  {
    id: 'm19',
    name: 'Executive Deluxe Room (Overnight Stay)',
    category: 'guest_rooms',
    description: 'Air-conditioned luxury room, King bed, private en-suite bathroom, 43" Smart TV with DSTV & fast Wi-Fi',
    priceSLE: 850,
    priceUSD: 37.78,
    stock: 6,
    badge: 'Guest Room',
    image: '🛏️'
  },
  {
    id: 'm20',
    name: 'Presidential Penthouse Suite (Nightly)',
    category: 'guest_rooms',
    description: 'Spacious 2-room VIP suite with private balcony terrace, refrigerator, sofa lounge, bathtub & breakfast',
    priceSLE: 1500,
    priceUSD: 66.67,
    stock: 2,
    badge: 'VIP Suite',
    image: '👑'
  },
  {
    id: 'm21',
    name: 'Day-Rest Pass (4-Hour Stay)',
    category: 'guest_rooms',
    description: 'Short day pass room access for resting, refreshing, and private meetings',
    priceSLE: 400,
    priceUSD: 17.78,
    stock: 4,
    image: '🔑'
  },

  // Soft Beverages
  {
    id: 'm22',
    name: 'Red Bull Energy Drink',
    category: 'soft_beverages',
    description: 'Ice chilled 250ml can',
    priceSLE: 40,
    priceUSD: 1.78,
    stock: 90,
    image: '🥤'
  },
  {
    id: 'm23',
    name: 'Fresh Bo Coconut Water (Chilled)',
    category: 'soft_beverages',
    description: 'Natural sweet young coconut with lime slice',
    priceSLE: 30,
    priceUSD: 1.33,
    stock: 40,
    image: '🥥'
  },
  {
    id: 'm24',
    name: 'Maltina / VitaMalt',
    category: 'soft_beverages',
    description: 'Non-alcoholic fortified malt drink',
    priceSLE: 35,
    priceUSD: 1.56,
    stock: 65,
    image: '🍺'
  },

  // VIP Lounge Experiences & Guest House Services
  {
    id: 'm25',
    name: 'VIP Private Karaoke Suite (2-Hour Pass)',
    category: 'lounge_services',
    description: 'Soundproof private karaoke suite equipped with Bose surround sound, 2 wireless Shure mics, 65" 4K Smart Screen and private host',
    priceSLE: 350,
    priceUSD: 15.56,
    stock: 10,
    isPopular: true,
    badge: 'VIP Favorite',
    image: '🎤'
  },
  {
    id: 'm26',
    name: 'VIP Bottle Sparkler & DJ Shoutout Celebration',
    category: 'lounge_services',
    description: 'Glamorous champagne/spirit sparkler presentation with custom LED board, VIP showgirls parade & live DJ shoutout',
    priceSLE: 200,
    priceUSD: 8.89,
    stock: 50,
    isPopular: true,
    badge: 'Celebration',
    image: '✨'
  },
  {
    id: 'm27',
    name: 'Bo-to-Freetown Executive SUV Private Shuttle',
    category: 'lounge_services',
    description: 'Dedicated air-conditioned luxury SUV private transfer between Bo and Freetown / Lungi Airport with professional chauffeur',
    priceSLE: 2800,
    priceUSD: 124.44,
    stock: 4,
    badge: 'Executive Travel',
    image: '🚘'
  },
  {
    id: 'm28',
    name: 'Bo-to-Kenema Highway Fast Chauffeur Shuttle',
    category: 'lounge_services',
    description: 'Fast, secure private transfer along the Bo-Kenema highway corridor',
    priceSLE: 1200,
    priceUSD: 53.33,
    stock: 6,
    image: '🚐'
  },
  {
    id: 'm29',
    name: 'Express Guest Laundry & Steam Press (5-Item Bag)',
    category: 'lounge_services',
    description: '2-hour express washing, drying, sanitization & crisp steam ironing for guest house residents and VIP lounge guests',
    priceSLE: 150,
    priceUSD: 6.67,
    stock: 30,
    badge: 'Express Service',
    image: '👔'
  },
  {
    id: 'm30',
    name: 'Executive Vehicle Hand Wash & Detailing',
    category: 'lounge_services',
    description: 'Exterior high-pressure foam wash, tire shine, interior vacuum & scenting while you dine and relax in the lounge',
    priceSLE: 100,
    priceUSD: 4.44,
    stock: 25,
    image: '🚗'
  },
  {
    id: 'm31',
    name: 'Tournament Snooker Table 1-Hour Exclusive Pass',
    category: 'lounge_services',
    description: 'Private 1-hour session on our slate tournament pool table with chalk, cues, and digital scoring monitor',
    priceSLE: 80,
    priceUSD: 3.56,
    stock: 12,
    image: '🎱'
  },
  {
    id: 'm32',
    name: 'Rooftop Terrace Banquet & Event Setup Deposit',
    category: 'lounge_services',
    description: 'Exclusive rental package including sound system, banquet seating, ambient lighting & dedicated bar team for up to 60 guests',
    priceSLE: 3500,
    priceUSD: 155.56,
    stock: 2,
    badge: 'Events',
    image: '🎉'
  },
  {
    id: 'm33',
    name: 'Late 4:00 PM Extended Checkout Privilege',
    category: 'lounge_services',
    description: 'Extended room access until 4:00 PM for guest rooms and suites',
    priceSLE: 300,
    priceUSD: 13.33,
    stock: 6,
    image: '⏰'
  },
  {
    id: 'm34',
    name: 'VIP Fruit & Artisan Cheese Platter',
    category: 'kitchen_grill',
    description: 'Selection of tropical sliced fruits (pineapple, papaya, mango), imported cheeses, crackers & honey glaze',
    priceSLE: 220,
    priceUSD: 9.78,
    stock: 20,
    badge: 'Suite Special',
    image: '🧀'
  },
  {
    id: 'm35',
    name: 'Full Sierra Leone Breakfast & Fresh Juice Set',
    category: 'kitchen_grill',
    description: 'Fresh scrambled eggs, grilled sausages, baked beans, toast, sweet plantains, roasted groundnut butter and freshly squeezed orange juice',
    priceSLE: 150,
    priceUSD: 6.67,
    stock: 40,
    badge: 'Morning Special',
    image: '🍳'
  }
];

export const INITIAL_SPOTS: LoungeSpot[] = [
  // VIP Lounge
  {
    id: 'spot-vip-1',
    name: 'VIP Gold Booth 01',
    code: 'VIP-01',
    area: 'vip_lounge',
    type: 'table',
    capacity: 6,
    status: 'occupied',
    amenities: ['Plush Velvet Sofas', 'Dedicated Server', 'LED Mood Lamp', 'Phone Fast Charger'],
    position: { x: 18, y: 22 },
    currentSession: {
      id: 'sess-01',
      spotId: 'spot-vip-1',
      spotName: 'VIP Gold Booth 01',
      guestName: 'Chief Lansana Sesay',
      guestPhone: '+232 76 892 101',
      guestsCount: 4,
      serverName: 'Mariatu Kamara',
      startedAt: '19:15',
      items: [
        {
          id: 'item-1',
          menuItemId: 'm1',
          name: "Tripple A's Gold Sunset",
          category: 'cocktails',
          quantity: 3,
          unitPriceSLE: 120,
          unitPriceUSD: 5.33,
          totalPriceSLE: 360,
          totalPriceUSD: 15.99,
          addedAt: '19:20'
        },
        {
          id: 'item-2',
          menuItemId: 'm12',
          name: 'Bo Special Grilled Tilapia Fish',
          category: 'kitchen_grill',
          quantity: 2,
          unitPriceSLE: 250,
          unitPriceUSD: 11.11,
          totalPriceSLE: 500,
          totalPriceUSD: 22.22,
          notes: 'Extra pepper on the side, well crispy',
          addedAt: '19:25'
        },
        {
          id: 'item-3',
          menuItemId: 'm17',
          name: 'Double Apple VIP Hookah',
          category: 'shisha_lounge',
          quantity: 1,
          unitPriceSLE: 150,
          unitPriceUSD: 6.67,
          totalPriceSLE: 150,
          totalPriceUSD: 6.67,
          addedAt: '19:40'
        }
      ],
      subtotalSLE: 1010,
      subtotalUSD: 44.88,
      serviceChargeSLE: 50.5,
      discountSLE: 0,
      totalSLE: 1060.5,
      totalUSD: 47.13,
      status: 'active'
    }
  },
  {
    id: 'spot-vip-2',
    name: 'VIP Diamond Booth 02',
    code: 'VIP-02',
    area: 'vip_lounge',
    type: 'table',
    capacity: 8,
    status: 'bill_requested',
    amenities: ['Private TV Screen', 'Bottle Chiller Stand', 'Executive Privacy Drape'],
    position: { x: 38, y: 22 },
    currentSession: {
      id: 'sess-02',
      spotId: 'spot-vip-2',
      spotName: 'VIP Diamond Booth 02',
      guestName: 'Dr. Aminata Koroma',
      guestPhone: '+232 78 441 902',
      guestsCount: 6,
      serverName: 'Ibrahim Bangura',
      startedAt: '18:30',
      items: [
        {
          id: 'item-4',
          menuItemId: 'm9',
          name: 'Hennessy VSOP (750ml Bottle)',
          category: 'spirits_bottles',
          quantity: 1,
          unitPriceSLE: 2100,
          unitPriceUSD: 93.33,
          totalPriceSLE: 2100,
          totalPriceUSD: 93.33,
          addedAt: '18:40'
        },
        {
          id: 'item-5',
          menuItemId: 'm13',
          name: 'Highway Suya Beef Skewers Platter',
          category: 'kitchen_grill',
          quantity: 3,
          unitPriceSLE: 160,
          unitPriceUSD: 7.11,
          totalPriceSLE: 480,
          totalPriceUSD: 21.33,
          addedAt: '18:50'
        }
      ],
      subtotalSLE: 2580,
      subtotalUSD: 114.66,
      serviceChargeSLE: 129,
      discountSLE: 100, // VIP discount applied
      totalSLE: 2609,
      totalUSD: 115.95,
      status: 'bill_requested'
    }
  },

  // Rooftop Terrace
  {
    id: 'spot-roof-1',
    name: 'Rooftop Palm Gazebo 01',
    code: 'ROOF-01',
    area: 'rooftop_terrace',
    type: 'table',
    capacity: 4,
    status: 'occupied',
    amenities: ['Sunset Panoramic View', 'Breeze Fans', 'Ambient Lanterns'],
    position: { x: 62, y: 22 },
    currentSession: {
      id: 'sess-03',
      spotId: 'spot-roof-1',
      spotName: 'Rooftop Palm Gazebo 01',
      guestName: 'Foday Mansaray',
      guestPhone: '+232 30 119 554',
      guestsCount: 3,
      serverName: 'Mariatu Kamara',
      startedAt: '20:00',
      items: [
        {
          id: 'item-6',
          menuItemId: 'm5',
          name: 'Star Beer (Chilled 650ml)',
          category: 'beers_ciders',
          quantity: 6,
          unitPriceSLE: 45,
          unitPriceUSD: 2.00,
          totalPriceSLE: 270,
          totalPriceUSD: 12.00,
          addedAt: '20:05'
        },
        {
          id: 'item-7',
          menuItemId: 'm15',
          name: 'Smoky Party Jollof Rice & Crispy Chicken',
          category: 'kitchen_grill',
          quantity: 2,
          unitPriceSLE: 175,
          unitPriceUSD: 7.78,
          totalPriceSLE: 350,
          totalPriceUSD: 15.56,
          addedAt: '20:15'
        }
      ],
      subtotalSLE: 620,
      subtotalUSD: 27.56,
      serviceChargeSLE: 31,
      discountSLE: 0,
      totalSLE: 651,
      totalUSD: 28.93,
      status: 'active'
    }
  },
  {
    id: 'spot-roof-2',
    name: 'Rooftop Gazebo 02',
    code: 'ROOF-02',
    area: 'rooftop_terrace',
    type: 'table',
    capacity: 6,
    status: 'reserved',
    amenities: ['Highway View', 'Candle Light Setting'],
    position: { x: 82, y: 22 }
  },

  // Main Bar
  {
    id: 'spot-bar-1',
    name: 'Bar Counter Stool A1-A2',
    code: 'BAR-01',
    area: 'main_bar',
    type: 'bar_seat',
    capacity: 2,
    status: 'occupied',
    amenities: ['Direct Bar Access', 'Live Sports TV'],
    position: { x: 18, y: 58 },
    currentSession: {
      id: 'sess-04',
      spotId: 'spot-bar-1',
      spotName: 'Bar Counter Stool A1-A2',
      guestName: 'Kelvin Conteh',
      guestPhone: '+232 76 339 881',
      guestsCount: 2,
      serverName: 'Mohamed Turay',
      startedAt: '20:10',
      items: [
        {
          id: 'item-8',
          menuItemId: 'm2',
          name: 'Lewabu Tropical Mojito',
          category: 'cocktails',
          quantity: 2,
          unitPriceSLE: 95,
          unitPriceUSD: 4.22,
          totalPriceSLE: 190,
          totalPriceUSD: 8.44,
          addedAt: '20:12'
        }
      ],
      subtotalSLE: 190,
      subtotalUSD: 8.44,
      serviceChargeSLE: 9.5,
      discountSLE: 0,
      totalSLE: 199.5,
      totalUSD: 8.86,
      status: 'active'
    }
  },
  {
    id: 'spot-bar-2',
    name: 'Bar Counter Stool B1-B2',
    code: 'BAR-02',
    area: 'main_bar',
    type: 'bar_seat',
    capacity: 2,
    status: 'available',
    amenities: ['High Top Seating'],
    position: { x: 38, y: 58 }
  },

  // Garden Pavilion & Cabana
  {
    id: 'spot-gard-1',
    name: 'Garden Terrace Table G1',
    code: 'GARD-01',
    area: 'garden_pavilion',
    type: 'table',
    capacity: 4,
    status: 'available',
    amenities: ['Tropical Palms Garden Setting', 'Fresh Air Lounge'],
    position: { x: 62, y: 58 }
  },
  {
    id: 'spot-gard-2',
    name: 'Garden Pavilion Table G2',
    code: 'GARD-02',
    area: 'garden_pavilion',
    type: 'table',
    capacity: 6,
    status: 'cleaning',
    amenities: ['Family Dining Setup'],
    position: { x: 82, y: 58 }
  },

  // Guest House Suites (26 Tiangay St)
  {
    id: 'spot-room-101',
    name: 'Guest Room 101 (Standard Deluxe)',
    code: 'RM-101',
    area: 'guest_suite',
    type: 'room',
    capacity: 2,
    status: 'occupied',
    amenities: ['AC', 'DSTV 43"', 'Hot Shower En-suite', 'King Bed', 'Room Service'],
    position: { x: 18, y: 88 },
    currentSession: {
      id: 'sess-rm-101',
      spotId: 'spot-room-101',
      spotName: 'Guest Room 101 (Standard Deluxe)',
      guestName: 'Engr. Alpha Kamara (Kenema)',
      guestPhone: '+232 79 552 144',
      guestsCount: 1,
      serverName: 'Sia Bundu (Concierge)',
      startedAt: '14:00',
      items: [
        {
          id: 'item-9',
          menuItemId: 'm19',
          name: 'Executive Deluxe Room (Overnight Stay)',
          category: 'guest_rooms',
          quantity: 1,
          unitPriceSLE: 850,
          unitPriceUSD: 37.78,
          totalPriceSLE: 850,
          totalPriceUSD: 37.78,
          addedAt: '14:00'
        },
        {
          id: 'item-10',
          menuItemId: 'm16',
          name: 'Hot Spicy Goat Meat Pepper Soup',
          category: 'kitchen_grill',
          quantity: 1,
          unitPriceSLE: 140,
          unitPriceUSD: 6.22,
          totalPriceSLE: 140,
          totalPriceUSD: 6.22,
          notes: 'Delivered to room with 2 bottles of water',
          addedAt: '19:45'
        }
      ],
      subtotalSLE: 990,
      subtotalUSD: 44.00,
      serviceChargeSLE: 49.5,
      discountSLE: 0,
      totalSLE: 1039.5,
      totalUSD: 46.20,
      status: 'active'
    }
  },
  {
    id: 'spot-room-102',
    name: 'Guest Room 102 (Twin Deluxe)',
    code: 'RM-102',
    area: 'guest_suite',
    type: 'room',
    capacity: 2,
    status: 'available',
    amenities: ['2 Single Luxury Beds', 'AC', 'DSTV', 'Desk'],
    position: { x: 38, y: 88 }
  },
  {
    id: 'spot-suite-201',
    name: 'Presidential VIP Suite 201',
    code: 'STE-201',
    area: 'guest_suite',
    type: 'room',
    capacity: 4,
    status: 'occupied',
    amenities: ['Private Balcony', 'Mini Bar', 'Bathtub', 'Living Lounge Room', '24/7 Security'],
    position: { x: 62, y: 88 },
    currentSession: {
      id: 'sess-ste-201',
      spotId: 'spot-suite-201',
      spotName: 'Presidential VIP Suite 201',
      guestName: 'Hon. Saidu Bangura',
      guestPhone: '+232 76 991 223',
      guestsCount: 2,
      serverName: 'Sia Bundu (Concierge)',
      startedAt: '16:30',
      items: [
        {
          id: 'item-11',
          menuItemId: 'm20',
          name: 'Presidential Penthouse Suite (Nightly)',
          category: 'guest_rooms',
          quantity: 1,
          unitPriceSLE: 1500,
          unitPriceUSD: 66.67,
          totalPriceSLE: 1500,
          totalPriceUSD: 66.67,
          addedAt: '16:30'
        },
        {
          id: 'item-12',
          menuItemId: 'm10',
          name: 'Johnnie Walker Black Label (Bottle)',
          category: 'spirits_bottles',
          quantity: 1,
          unitPriceSLE: 1500,
          unitPriceUSD: 66.67,
          totalPriceSLE: 1500,
          totalPriceUSD: 66.67,
          addedAt: '18:15'
        }
      ],
      subtotalSLE: 3000,
      subtotalUSD: 133.33,
      serviceChargeSLE: 150,
      discountSLE: 0,
      totalSLE: 3150,
      totalUSD: 140.00,
      status: 'active'
    }
  },
  {
    id: 'spot-suite-202',
    name: 'Executive Suite 202 (Garden & City View)',
    code: 'STE-202',
    area: 'guest_suite',
    type: 'room',
    capacity: 2,
    status: 'reserved',
    amenities: ['24/7 Solar Power', 'Starlink 200Mbps Wi-Fi', 'Solar Hot Shower', 'Smart DSTV 50"', 'Balcony Garden View', 'King Bed', 'Executive Workstation Desk'],
    position: { x: 82, y: 88 }
  },

  // Entertainment, Gaming & Specialized Spaces
  {
    id: 'spot-karaoke-1',
    name: 'VIP Private Soundproof Karaoke Lounge',
    code: 'KARAOKE-01',
    area: 'vip_lounge',
    type: 'cabana',
    capacity: 10,
    status: 'available',
    amenities: ['Bose 5.1 Surround Audio', 'Dual Shure Wireless Mics', '65" 4K Smart Display', 'RGB Disco Mood Lights', 'Dedicated Private Server', 'Acoustic Soundproofing'],
    position: { x: 50, y: 22 }
  },
  {
    id: 'spot-snooker-1',
    name: 'Snooker & Tournament Pool Lounge',
    code: 'SNOOKER-01',
    area: 'main_bar',
    type: 'table',
    capacity: 6,
    status: 'available',
    amenities: ['Championship Slate Pool Table', 'Digital Scoreboard Monitor', 'High-top Spectator Seating', 'Cue Sticks & Chalk Set', 'Bar Service'],
    position: { x: 50, y: 58 }
  },
  {
    id: 'spot-roof-3',
    name: 'Rooftop DJ Stage & Afrobeats Lounge 03',
    code: 'ROOF-03',
    area: 'rooftop_terrace',
    type: 'table',
    capacity: 12,
    status: 'available',
    amenities: ['Resident DJ Front Row View', 'Stage Lighting & Laser Effects', 'Nightly Afrobeats Live Sound', 'Highway Skyline View', 'Private Ice Chiller'],
    position: { x: 92, y: 22 }
  }
];

export const INITIAL_SERVICES: LoungeService[] = [
  // 1. Lodging & Guest House
  {
    id: 'srv-power',
    name: '24/7 Uninterrupted Solar & Standby Gen Power',
    category: 'lodging',
    description: 'Continuous 24-hour dual-source electrical supply via high-capacity solar inverter battery banks paired with heavy-duty backup Perkins diesel generator.',
    priceSLE: 0,
    priceUSD: 0,
    icon: '⚡',
    isComplimentary: true,
    isAvailable: true,
    operatingHours: '24 Hours / 7 Days',
    popularFor: 'All Guest Rooms & VIP Lounges',
    features: ['Zero blackout transition', 'Powers air conditioners & refrigerators 24/7', 'Surge protected sockets throughout']
  },
  {
    id: 'srv-wifi',
    name: 'Ultra High-Speed Starlink & 4G Wi-Fi',
    category: 'lodging',
    description: 'Low-latency satellite internet (up to 220 Mbps download) blanketing the entire facility with seamless mesh roaming from guest rooms to the rooftop terrace.',
    priceSLE: 0,
    priceUSD: 0,
    icon: '📶',
    isComplimentary: true,
    isAvailable: true,
    operatingHours: '24 Hours / 7 Days',
    popularFor: 'Remote work, video streaming, sports betting & WhatsApp calls',
    features: ['220 Mbps low-latency Starlink connection', 'QR Code fast login without typing passwords', 'Separate high-priority bandwidth for overnight guests']
  },
  {
    id: 'srv-hotwater',
    name: 'Solar Pressurized Hot Water Rain Showers',
    category: 'lodging',
    description: 'High-pressure multi-function rainfall showers supplied with 24/7 solar thermo-heated clean water in every en-suite guest bathroom.',
    priceSLE: 0,
    priceUSD: 0,
    icon: '🚿',
    isComplimentary: true,
    isAvailable: true,
    operatingHours: '24 Hours / 7 Days',
    popularFor: 'Guest House Residents & Rest Pass Visitors',
    features: ['Instant hot water on demand', 'Imported eco-rainfall shower heads', 'Complimentary herbal bath amenities']
  },
  {
    id: 'srv-laundry',
    name: 'Express Laundry, Sanitization & Steam Pressing',
    category: 'lodging',
    description: 'Fast 2-hour laundry and professional steam ironing service for business suits, traditional Sierra Leonean ronko / agbada attire, and casual wear.',
    priceSLE: 150,
    priceUSD: 6.67,
    icon: '👔',
    isComplimentary: false,
    isAvailable: true,
    operatingHours: '07:00 - 22:00 Daily',
    popularFor: 'Traveling executives, wedding guests & overnight residents',
    features: ['2-Hour express turnaround available', 'Delicate fabric care for African lace & linen', 'Delivered directly on hangers to your room/suite']
  },
  {
    id: 'srv-turndown',
    name: 'Daily Housekeeping & Fresh Linen Turndown',
    category: 'lodging',
    description: 'Daily room servicing with 400-thread-count sanitized Egyptian cotton sheets, fresh plush bath towels, and soothing lavender room aromatizer.',
    priceSLE: 0,
    priceUSD: 0,
    icon: '🛏️',
    isComplimentary: true,
    isAvailable: true,
    operatingHours: '08:00 - 18:00 Daily',
    popularFor: 'Overnight Guest House Stays',
    features: ['Antiseptic UV bed sterilization', 'Nightly evening turndown with complimentary mint chocolates', 'Extra pillows & duvet upon request']
  },

  // 2. VIP Lounge & Nightlife Experiences
  {
    id: 'srv-karaoke',
    name: 'VIP Private Soundproof Karaoke Room',
    category: 'nightlife',
    description: 'Fully soundproof private lounge equipped with Bose 5.1 surround sound, dual Shure wireless microphones, 65" 4K Smart TV, and 50,000+ international & Afrobeats karaoke tracks.',
    priceSLE: 350,
    priceUSD: 15.56,
    icon: '🎤',
    isComplimentary: false,
    isAvailable: true,
    operatingHours: '16:00 - 04:00 Daily',
    popularFor: 'Birthday celebrations, private bachelor parties & VIP sing-alongs',
    features: ['Bose 5.1 surround sound amplifier', 'Dual wireless microphones with pitch reverb', 'Dedicated private server call button', 'Up to 10 guests capacity']
  },
  {
    id: 'srv-sparkler',
    name: 'VIP Bottle Sparkler & DJ Celebration Show',
    category: 'nightlife',
    description: 'Sensational bottle presentation featuring glowing LED ice buckets, pyrotechnic sparkler flares, VIP hostess parade, and personalized live DJ shoutout over the soundstage.',
    priceSLE: 200,
    priceUSD: 8.89,
    icon: '✨',
    isComplimentary: false,
    isAvailable: true,
    operatingHours: '18:00 - 04:00 Daily',
    popularFor: 'Champagne unboxings, birthdays, graduations & high-roller tables',
    features: ['Handheld illuminated sparkler flares', 'Custom glowing alphanumeric marquee letters', 'Dedicated resident DJ hype announcement', 'Photo & video coverage']
  },
  {
    id: 'srv-shisha',
    name: 'Exotic Flavored Shisha & Hookah Lounge',
    category: 'nightlife',
    description: 'Custom premium Khalil Mamoon hookahs with ice cooling hoses, coconut shell coals, and premium imported Al Fakher / Starbuzz molasses flavors.',
    priceSLE: 150,
    priceUSD: 6.67,
    icon: '💨',
    isComplimentary: false,
    isAvailable: true,
    operatingHours: '14:00 - 04:00 Daily',
    popularFor: 'Rooftop terrace chilling, garden pavilion relaxation & VIP booth groups',
    features: ['Flavors: Double Apple, Mint Grape, Blueberry Ice, Love 66, Citrus Mint', 'Iced cooling hose attachment for smooth draw', 'Free coal refills managed by shisha masters']
  },
  {
    id: 'srv-dj',
    name: 'Resident DJ & Rooftop Afrobeats Soundstage',
    category: 'nightlife',
    description: 'Live DJ performances spinning the best of Afrobeats, Amapiano, Dancehall, R&B, Hip Hop and Sierra Leonean hits every evening on the open-air rooftop terrace.',
    priceSLE: 0,
    priceUSD: 0,
    icon: '🎧',
    isComplimentary: true,
    isAvailable: true,
    operatingHours: '19:00 - Late (Wednesday to Sunday)',
    popularFor: 'Weekend nightlife, dancing & rooftop terrace vibes',
    features: ['Pioneer Pro DJ Console & Line Array Sound', 'Dynamic moving head laser & strobe lighting', 'Guest song requests via our digital portal']
  },
  {
    id: 'srv-snooker',
    name: 'Championship Snooker & American Pool Arena',
    category: 'nightlife',
    description: 'Full-size slate pool table with imported tournament felt, precision cues, digital score display, and cocktail service right at the table.',
    priceSLE: 80,
    priceUSD: 3.56,
    icon: '🎱',
    isComplimentary: false,
    isAvailable: true,
    operatingHours: '12:00 - 03:00 Daily',
    popularFor: 'Friendly challenges, weekend pool tournaments & casual bar gaming',
    features: ['Tournament grade slate bed & reactive cushions', 'Full set of Aramith phenolic balls', 'Chalk, cue rests and spectator bar stools']
  },
  {
    id: 'srv-sports',
    name: 'Giant HD Sports Projector & DSTV Supersport',
    category: 'nightlife',
    description: 'Live broadcast of English Premier League, UEFA Champions League, La Liga, NBA, and African Cup of Nations across dual 120" HD laser screens and multiple 65" 4K TVs.',
    priceSLE: 0,
    priceUSD: 0,
    icon: '⚽',
    isComplimentary: true,
    isAvailable: true,
    operatingHours: 'Match Days & 24/7 Highlights',
    popularFor: 'Football fans, weekend match days & sports enthusiasts',
    features: ['Ultra-bright 5000 Lumens HD projector', 'DSTV Premium with multiple decoders for concurrent matches', 'Stadium-feel crystal clear audio']
  },

  // 3. Dining & Culinary Services
  {
    id: 'srv-kitchen',
    name: '24/7 Night Owl Kitchen & Pepper Soup Grill',
    category: 'dining',
    description: 'Full kitchen operating around the clock, serving piping hot goat meat pepper soup, whole grilled fresh Tilapia, spicy beef suya, and party jollof rice at any hour of the night.',
    priceSLE: 0,
    priceUSD: 0,
    icon: '🍲',
    isComplimentary: true,
    isAvailable: true,
    operatingHours: '24 Hours / 7 Days Non-Stop',
    popularFor: 'Late night cravings, post-party dining & room service delivery',
    features: ['Freshly cooked on-order never reheated', 'Secret Bo traditional pepper spice marinade', 'Delivered piping hot to your table or room in under 25 mins']
  },
  {
    id: 'srv-roomservice',
    name: 'VIP In-Room Dining & Suite Service',
    category: 'dining',
    description: 'Full menu delivery to all guest rooms, presidential suites, and garden gazebos with stainless steel cloche covers, elegant glassware, and ice buckets.',
    priceSLE: 0,
    priceUSD: 0,
    icon: '🛎️',
    isComplimentary: true,
    isAvailable: true,
    operatingHours: '24 Hours / 7 Days',
    popularFor: 'In-house residents seeking privacy and convenience',
    features: ['Zero delivery surcharge for overnight guests', 'Full cocktail & champagne bottle menu delivered', 'Breakfast-in-bed pre-ordering for early mornings']
  },
  {
    id: 'srv-breakfast',
    name: 'Complimentary Continental & African Breakfast',
    category: 'dining',
    description: 'Hot breakfast buffet served with eggs, sausages, baked beans, fried plantains, fresh Sierra Leone bread, locally roasted groundnut spread, tea, coffee & fresh fruit.',
    priceSLE: 0,
    priceUSD: 0,
    icon: '🍳',
    isComplimentary: true,
    isAvailable: true,
    operatingHours: '07:00 - 10:30 Daily',
    popularFor: 'All confirmed overnight suite guests',
    features: ['Included free with all Executive & Presidential Rooms', 'Freshly brewed Sierra Leone coffee & herbal teas', 'Available for outside guests at NLe 150 ($6.67)']
  },

  // 4. Logistics, Transportation & Events
  {
    id: 'srv-shuttle-freetown',
    name: 'Bo-to-Freetown & Lungi Airport Private SUV Chauffeur',
    category: 'logistics',
    description: 'Private chauffeur service in a modern air-conditioned Toyota Prado / Highlander SUV with luggage assistance, highway tolls included, and complimentary cold drinks.',
    priceSLE: 2800,
    priceUSD: 124.44,
    icon: '🚘',
    isComplimentary: false,
    isAvailable: true,
    operatingHours: 'On-Demand / 24-Hour Advance Booking',
    popularFor: 'Airport arrivals/departures, embassy delegates & business travelers',
    features: ['Professional licensed executive chauffeur', 'Full air-conditioning & mobile charging ports on board', 'Direct door-to-door transit between Bo and Freetown / Lungi']
  },
  {
    id: 'srv-carwash',
    name: 'VIP Hand Car Wash & Premium Detailing',
    category: 'logistics',
    description: 'On-site vehicle detailing while you enjoy food and drinks. High-pressure foam wash, tire dressing, interior vacuuming, dashboard conditioning & air freshening.',
    priceSLE: 100,
    priceUSD: 4.44,
    icon: '🚗',
    isComplimentary: false,
    isAvailable: true,
    operatingHours: '09:00 - 21:00 Daily',
    popularFor: 'Lounge guests & highway travelers arriving in Bo',
    features: ['High-gloss foam shampoo & spot-free rinse', 'Tire shine & rim brake dust cleaning', 'Interior deep vacuum & leather treatment']
  },
  {
    id: 'srv-events',
    name: 'Rooftop Hall & Garden Banquet Private Event Rental',
    category: 'logistics',
    description: 'Versatile indoor and outdoor event venues for up to 150 guests. Ideal for wedding receptions, birthday galas, corporate seminars, product launches & private banquets.',
    priceSLE: 3500,
    priceUSD: 155.56,
    icon: '🎉',
    isComplimentary: false,
    isAvailable: true,
    operatingHours: 'By Reservation & Event Schedule',
    popularFor: 'Weddings, birthday galas, corporate annual dinners & family reunions',
    features: ['Dedicated event coordinator & service staff', 'Full PA audio setup, wireless microphones & projector', 'Customizable catering packages and bar tabs']
  },

  // 5. Security, Financials & Facilities
  {
    id: 'srv-security',
    name: '24/7 Armed Security & CCTV Perimeter Surveillance',
    category: 'security',
    description: 'Comprehensive security perimeter with professional armed security guards at main gates, secure vehicle parking barrier, and 32 high-definition night-vision CCTV cameras.',
    priceSLE: 0,
    priceUSD: 0,
    icon: '🛡️',
    isComplimentary: true,
    isAvailable: true,
    operatingHours: '24 Hours / 365 Days Non-Stop',
    popularFor: 'Total peace of mind for all guests, vehicles & overnight rooms',
    features: ['24/7 Gated security guards with metal detector screening', 'Monitored vehicle parking with secure entry tickets', 'Continuous CCTV recording across all public perimeters']
  },
  {
    id: 'srv-cashdesk',
    name: 'Orange Money & Afrimoney Cash-In / Cash-Out Desk',
    category: 'security',
    description: 'On-site instant mobile money liquidity support. Guests can cash out, pay tabs via USSD, exchange USD/SLE currency, or settle bills without carrying large cash bundles.',
    priceSLE: 0,
    priceUSD: 0,
    icon: '📱',
    isComplimentary: true,
    isAvailable: true,
    operatingHours: '10:00 - 02:00 Daily',
    popularFor: 'Seamless bill settlement, currency exchange & local banking convenience',
    features: ['Official Orange Money merchant point (OM-884210)', 'Official Afrimoney merchant point (AF-55209)', 'Central Bank verified USD/SLE exchange rate']
  }
];

export const INITIAL_SERVICE_REQUESTS: ServiceRequest[] = [
  {
    id: 'req-101',
    serviceId: 'srv-laundry',
    serviceName: 'Express Laundry & Steam Pressing',
    spotId: 'spot-room-101',
    spotName: 'Guest Room 101 (Standard Deluxe)',
    guestName: 'Engr. Alpha Kamara (Kenema)',
    guestPhone: '+232 79 552 144',
    requestedAt: '2026-08-20 18:30',
    status: 'in_progress',
    assignedStaff: 'Sia Bundu (Concierge)',
    notes: '2 business shirts + 1 navy suit. Needs steam press before 21:00 for meeting.',
    chargeSLE: 150
  },
  {
    id: 'req-102',
    serviceId: 'srv-sparkler',
    serviceName: 'VIP Bottle Sparkler & DJ Celebration Show',
    spotId: 'spot-vip-1',
    spotName: 'VIP Gold Booth 01',
    guestName: 'Chief Lansana Sesay',
    guestPhone: '+232 76 892 101',
    requestedAt: '2026-08-20 19:45',
    status: 'pending',
    assignedStaff: 'Mariatu Kamara',
    notes: 'Birthday celebration for Chief Lansana. Sparklers with Hennessy bottle + DJ shoutout.',
    chargeSLE: 200
  },
  {
    id: 'req-103',
    serviceId: 'srv-shuttle-freetown',
    serviceName: 'Bo-to-Freetown Executive SUV Private Shuttle',
    spotId: 'spot-suite-201',
    spotName: 'Presidential VIP Suite 201',
    guestName: 'Hon. Saidu Bangura',
    guestPhone: '+232 76 991 223',
    requestedAt: '2026-08-20 17:15',
    status: 'completed',
    assignedStaff: 'Francis Koroma (Driver)',
    notes: 'Departing 07:00 AM tomorrow from 26 Tiangay St to Lungi International Airport.',
    chargeSLE: 2800
  }
];

export const INITIAL_TRANSACTIONS: PaymentTransaction[] = [
  {
    id: 'tx-1001',
    transactionRef: 'OM-BO-892101',
    spotName: 'VIP Gold Booth 01 (Previous Session)',
    guestName: 'Mohamed Jalloh',
    guestPhone: '+232 76 492 881',
    amountSLE: 1850,
    amountUSD: 82.22,
    method: 'orange_money',
    status: 'completed',
    timestamp: '2026-08-20 18:22:15',
    verificationCode: '7729',
    cashierName: 'Fatima Tarawally',
    ussdRef: '*144*2*884210*1850#',
    notes: 'Paid via Orange Money Sierra Leone Push (Fast USSD)'
  },
  {
    id: 'tx-1002',
    transactionRef: 'AFM-BO-394012',
    spotName: 'Garden Terrace Table G1',
    guestName: 'Hawa Sesay',
    guestPhone: '+232 77 602 119',
    amountSLE: 540,
    amountUSD: 24.00,
    method: 'afrimoney',
    status: 'completed',
    timestamp: '2026-08-20 18:55:40',
    verificationCode: '4821',
    cashierName: 'Fatima Tarawally',
    ussdRef: '*161*1*55209*540#',
    notes: 'Africell Afrimoney wallet settlement'
  },
  {
    id: 'tx-1003',
    transactionRef: 'CARD-BO-771920',
    spotName: 'Presidential Suite 201 (Advance Deposit)',
    guestName: 'Hon. Saidu Bangura',
    guestPhone: '+232 76 991 223',
    amountSLE: 1500,
    amountUSD: 66.67,
    method: 'card_stripe',
    status: 'completed',
    timestamp: '2026-08-20 16:30:10',
    verificationCode: '9012',
    cashierName: 'Sia Bundu (Concierge)',
    notes: 'Visa Card 3D Secure Verified (Stripe/Flutterwave)'
  },
  {
    id: 'tx-1004',
    transactionRef: 'CSH-BO-441029',
    spotName: 'Bar Counter Stool A1',
    guestName: 'Patrick Macauley',
    guestPhone: '+232 76 220 994',
    amountSLE: 230,
    amountUSD: 10.22,
    method: 'cash',
    status: 'completed',
    timestamp: '2026-08-20 19:10:05',
    verificationCode: '1183',
    cashierName: 'Fatima Tarawally',
    notes: 'Cash in New Leones (NLe 250 tendered, NLe 20 change)'
  },
  {
    id: 'tx-1005',
    transactionRef: 'SPLIT-BO-902148',
    spotName: 'Rooftop Palm Gazebo 01 (Dinner)',
    guestName: 'Kallon & Friends',
    guestPhone: '+232 72 345 793',
    amountSLE: 920,
    amountUSD: 40.89,
    method: 'split',
    splitDetails: {
      methodA: 'Orange Money (NLe 500)',
      amountA: 500,
      methodB: 'Cash (NLe 420)',
      amountB: 420
    },
    status: 'completed',
    timestamp: '2026-08-20 19:48:22',
    verificationCode: '6651',
    cashierName: 'Fatima Tarawally',
    notes: 'Split payment verified across Mobile Money & Cash drawer'
  }
];

export const INITIAL_RESERVATIONS: Reservation[] = [
  {
    id: 'res-201',
    guestName: 'Ambassador Samuel Pratt',
    guestPhone: '+232 76 554 112',
    guestEmail: 'samuel.pratt@embassy-sl.org',
    date: '2026-08-20',
    time: '21:30',
    spotId: 'spot-roof-2',
    spotName: 'Rooftop Gazebo 02',
    type: 'vip_section',
    partySize: 5,
    status: 'confirmed',
    depositSLE: 300,
    depositPaid: true,
    specialRequests: 'Chilled Champagne on arrival + 2 VIP Hookahs prepped',
    createdAt: '2026-08-20 11:20'
  },
  {
    id: 'res-202',
    guestName: 'Bintu Mansaray',
    guestPhone: '+232 78 901 334',
    date: '2026-08-20',
    time: '22:00',
    spotId: 'spot-suite-202',
    spotName: 'Executive Suite 202',
    type: 'room',
    partySize: 2,
    status: 'confirmed',
    depositSLE: 500,
    depositPaid: true,
    specialRequests: 'Late check-in, traveling from Freetown along Bo highway',
    createdAt: '2026-08-20 14:15'
  },
  {
    id: 'res-203',
    guestName: 'Rotary Club of Bo District',
    guestPhone: '+232 76 665 910',
    date: '2026-08-21',
    time: '18:00',
    spotId: 'spot-vip-2',
    spotName: 'VIP Diamond Booth 02',
    type: 'vip_section',
    partySize: 8,
    status: 'confirmed',
    depositSLE: 1000,
    depositPaid: true,
    specialRequests: 'Grilled Tilapia banquet platter reservation',
    createdAt: '2026-08-19 16:00'
  }
];

export const INITIAL_INVENTORY: InventoryItem[] = [
  {
    id: 'inv-1',
    name: 'Star Beer 650ml Bottles',
    category: 'Beers & Ciders',
    currentStock: 18,
    minThreshold: 30,
    unit: 'Bottles',
    costSLE: 32,
    sellingPriceSLE: 45,
    supplier: 'Sierra Leone Brewery Ltd',
    lastRestocked: '2026-08-18'
  },
  {
    id: 'inv-2',
    name: 'Guinness Foreign Extra Stout',
    category: 'Beers & Ciders',
    currentStock: 42,
    minThreshold: 24,
    unit: 'Bottles',
    costSLE: 38,
    sellingPriceSLE: 55,
    supplier: 'Sierra Leone Brewery Ltd',
    lastRestocked: '2026-08-18'
  },
  {
    id: 'inv-3',
    name: 'Hennessy VSOP 750ml',
    category: 'Spirits & Cognac',
    currentStock: 5,
    minThreshold: 8,
    unit: 'Bottles',
    costSLE: 1650,
    sellingPriceSLE: 2100,
    supplier: 'Bo Premium Spirits Depot',
    lastRestocked: '2026-08-15'
  },
  {
    id: 'inv-4',
    name: 'Fresh Bo River Tilapia Fish (Whole)',
    category: 'Kitchen Meats & Seafood',
    currentStock: 12,
    minThreshold: 15,
    unit: 'Fish (kg)',
    costSLE: 140,
    sellingPriceSLE: 250,
    supplier: 'Musa Street Fishery Market, Bo',
    lastRestocked: '2026-08-20'
  },
  {
    id: 'inv-5',
    name: 'Suya Spiced Tender Beef Flank',
    category: 'Kitchen Meats & Seafood',
    currentStock: 24,
    minThreshold: 10,
    unit: 'Portions',
    costSLE: 80,
    sellingPriceSLE: 160,
    supplier: 'Lewabu Central Abattoir',
    lastRestocked: '2026-08-19'
  },
  {
    id: 'inv-6',
    name: 'Al Fakher Shisha Molasses (Double Apple)',
    category: 'Shisha Bar',
    currentStock: 9,
    minThreshold: 10,
    unit: 'Tins (500g)',
    costSLE: 75,
    sellingPriceSLE: 150,
    supplier: 'Crown Tobacco SL',
    lastRestocked: '2026-08-16'
  },
  {
    id: 'inv-7',
    name: 'Red Bull Energy Drink Cans',
    category: 'Beverages',
    currentStock: 68,
    minThreshold: 24,
    unit: 'Cans',
    costSLE: 26,
    sellingPriceSLE: 40,
    supplier: 'Bo Wholesale Distributors',
    lastRestocked: '2026-08-19'
  },
  {
    id: 'inv-8',
    name: 'Fresh Sweet Plantains (Dodo)',
    category: 'Kitchen Produce',
    currentStock: 40,
    minThreshold: 20,
    unit: 'Bunches',
    costSLE: 12,
    sellingPriceSLE: 35,
    supplier: 'Bo-Kenema Highway Farmers Market',
    lastRestocked: '2026-08-20'
  }
];

export const INITIAL_STAFF: StaffMember[] = [
  {
    id: 'st-1',
    name: 'Alhaji Abu Bakarr (Triple A)',
    role: 'General Manager',
    phone: '+232 76 646 324',
    status: 'on_shift',
    shiftStartedAt: '12:00',
    salesLoggedSLE: 5400,
    ordersHandled: 24,
    avatarColor: 'bg-amber-600'
  },
  {
    id: 'st-2',
    name: 'Fatima Tarawally',
    role: 'Cashier & Night Auditor',
    phone: '+232 76 665 910',
    status: 'on_shift',
    shiftStartedAt: '16:00',
    salesLoggedSLE: 7040,
    ordersHandled: 19,
    avatarColor: 'bg-emerald-600'
  },
  {
    id: 'st-3',
    name: 'Mohamed Turay (Mo-Bar)',
    role: 'Head Bartender',
    phone: '+232 72 345 793',
    status: 'on_shift',
    shiftStartedAt: '17:00',
    salesLoggedSLE: 3200,
    ordersHandled: 31,
    avatarColor: 'bg-blue-600'
  },
  {
    id: 'st-4',
    name: 'Mariatu Kamara',
    role: 'Senior Server',
    phone: '+232 32 562 676',
    status: 'on_shift',
    shiftStartedAt: '17:30',
    salesLoggedSLE: 2450,
    ordersHandled: 15,
    avatarColor: 'bg-purple-600'
  },
  {
    id: 'st-5',
    name: 'Sia Bundu',
    role: 'Front Desk Concierge',
    phone: '+232 79 123 456',
    status: 'on_shift',
    shiftStartedAt: '14:00',
    salesLoggedSLE: 4650,
    ordersHandled: 8,
    avatarColor: 'bg-rose-600'
  },
  {
    id: 'st-6',
    name: 'Ibrahim Bangura',
    role: 'Floor Captain',
    phone: '+232 78 887 654',
    status: 'on_shift',
    shiftStartedAt: '17:00',
    salesLoggedSLE: 2609,
    ordersHandled: 11,
    avatarColor: 'bg-cyan-600'
  }
];

export const HOURLY_SALES_TREND = [
  { time: '14:00', salesSLE: 1200, guests: 6 },
  { time: '16:00', salesSLE: 2100, guests: 12 },
  { time: '18:00', salesSLE: 4600, guests: 28 },
  { time: '20:00', salesSLE: 7800, guests: 45 },
  { time: '22:00', salesSLE: 9400, guests: 62 },
  { time: '00:00', salesSLE: 6500, guests: 38 },
  { time: '02:00', salesSLE: 3200, guests: 18 }
];

export const REVENUE_BY_CATEGORY = [
  { category: 'Cocktails', salesSLE: 4200 },
  { category: 'Beers & Cider', salesSLE: 3850 },
  { category: 'Bottle Service', salesSLE: 8600 },
  { category: 'Kitchen Grill', salesSLE: 6400 },
  { category: 'Guest Rooms', salesSLE: 5200 },
  { category: 'VIP Shisha', salesSLE: 1800 }
];

export const PAYMENT_METHOD_STATS = [
  { name: 'Orange Money SL', value: 45, color: '#F59E0B' },
  { name: 'Afrimoney (Africell)', value: 25, color: '#9333EA' },
  { name: 'Cards (Visa/MC)', value: 15, color: '#0EA5E9' },
  { name: 'Cash Register', value: 10, color: '#10B981' },
  { name: 'Split / Other', value: 5, color: '#F43F5E' }
];

export const INITIAL_SETTINGS: SystemSettings = {
  loungeName: "My Tripple A's Lounge & Guest House",
  shortName: "My Tripple A's",
  tagline: "VIP Nightlife, Craft Cocktails & Luxury Guest Rooms",
  address: "26 Tiangay Street, Lewabu",
  landmark: "Behind Musa St. Market, Bo - Kenema Highway",
  city: "Bo, Sierra Leone",
  primaryPhone: "+232 76 646 324",
  secondaryPhone: "+232 76 665 910",
  usdRate: 22.5,
  serviceChargeRate: 0.05,
  enableServiceCharge: true,
  gstTaxRate: 0.15,
  enableGstTax: false,
  orangeMerchantCode: "OM-884210",
  afrimoneyMerchantCode: "AF-55209",
  adminPin: "1234",
  wifiSsid: "Tripple_As_VIP_Guest",
  wifiPassword: "BoNightlife2026",
  receiptHeaderMessage: "WELCOME TO MY TRIPPLE A'S LOUNGE & GUEST HOUSE",
  receiptFooterMessage: "Thank you for patronizing Bo's Premier Hospitality Hub! Come again soon.",
  bankName: "Rokel Commercial Bank (SL) Ltd",
  bankAccountName: "MY TRIPPLE A'S ENTERPRISE",
  bankAccountNumber: "02-10894726-01",
  bankSwiftCode: "ROKLSLFR"
};

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'log-1',
    timestamp: '2026-08-20 04:30:15',
    actor: 'Administrator (Admin)',
    role: 'Super Admin',
    action: 'System Boot & Configuration',
    details: 'Loaded POS parameters, Orange Money & Afrimoney merchant endpoints for Bo branch.',
    category: 'system'
  },
  {
    id: 'log-2',
    timestamp: '2026-08-20 04:45:20',
    actor: 'Fatima Tarawally',
    role: 'Cashier & Night Auditor',
    action: 'Cash Float Initialized',
    details: 'Opening drawer cash float set to NLe 1,500.00 at Shift 1.',
    category: 'finance'
  },
  {
    id: 'log-3',
    timestamp: '2026-08-20 05:10:00',
    actor: 'Alhaji Mansaray',
    role: 'Head Bartender',
    action: 'Stock Audit Verified',
    details: 'Bar stock verified: Star Beers (48 bottles), Hennessy VSOP (4 bottles).',
    category: 'stock'
  },
  {
    id: 'log-4',
    timestamp: '2026-08-20 05:22:40',
    actor: 'Administrator (Admin)',
    role: 'Super Admin',
    action: 'Menu Price Adjustment',
    details: 'Updated Tripple A Gold Sunset price to NLe 120.00.',
    category: 'menu'
  }
];

