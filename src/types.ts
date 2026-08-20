export type Currency = 'SLE' | 'USD';

export type SpotArea = 
  | 'vip_lounge'
  | 'rooftop_terrace'
  | 'main_bar'
  | 'garden_pavilion'
  | 'guest_suite'
  | 'poolside_cabana';

export type SpotStatus = 'available' | 'occupied' | 'reserved' | 'bill_requested' | 'cleaning';

export type MenuCategory = 
  | 'cocktails'
  | 'beers_ciders'
  | 'spirits_bottles'
  | 'kitchen_grill'
  | 'shisha_lounge'
  | 'guest_rooms'
  | 'soft_beverages';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  priceSLE: number;
  priceUSD: number;
  stock: number;
  isPopular?: boolean;
  isKitchenSpecial?: boolean;
  badge?: string;
  image?: string;
}

export interface OrderItem {
  id: string;
  menuItemId: string;
  name: string;
  category: MenuCategory;
  quantity: number;
  unitPriceSLE: number;
  unitPriceUSD: number;
  totalPriceSLE: number;
  totalPriceUSD: number;
  notes?: string;
  addedAt: string;
}

export interface TableSession {
  id: string;
  spotId: string;
  spotName: string;
  guestName: string;
  guestPhone?: string;
  guestsCount: number;
  serverName: string;
  startedAt: string;
  items: OrderItem[];
  subtotalSLE: number;
  subtotalUSD: number;
  serviceChargeSLE: number; // 5% default or custom
  discountSLE: number;
  totalSLE: number;
  totalUSD: number;
  status: 'active' | 'bill_requested' | 'paid' | 'closed';
  notes?: string;
}

export interface LoungeSpot {
  id: string;
  name: string;
  code: string;
  area: SpotArea;
  type: 'table' | 'room' | 'bar_seat' | 'cabana';
  capacity: number;
  status: SpotStatus;
  currentSession?: TableSession;
  amenities?: string[]; // e.g., ["AC", "DSTV", "VIP Plush Sofa", "USB Fast Charge"]
  position: { x: number; y: number }; // For visual 2D floor diagram layout
}

export type PaymentMethod = 
  | 'orange_money'
  | 'afrimoney'
  | 'card_stripe'
  | 'bank_transfer'
  | 'cash'
  | 'split';

export type PaymentStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'refunded';

export interface PaymentTransaction {
  id: string;
  transactionRef: string;
  sessionId?: string;
  spotId?: string;
  spotName: string;
  guestName: string;
  guestPhone: string;
  amountSLE: number;
  amountUSD: number;
  method: PaymentMethod;
  status: PaymentStatus;
  timestamp: string;
  verificationCode: string;
  cashierName: string;
  splitDetails?: {
    methodA: string;
    amountA: number;
    methodB: string;
    amountB: number;
  };
  notes?: string;
  ussdRef?: string;
}

export interface Reservation {
  id: string;
  guestName: string;
  guestPhone: string;
  guestEmail?: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  spotId?: string;
  spotName?: string;
  spotArea?: SpotArea;
  type?: 'table' | 'room' | 'vip_section';
  partySize: number;
  status: 'confirmed' | 'checked_in' | 'cancelled' | 'no_show';
  depositSLE?: number;
  depositPaidSLE?: number;
  depositPaid?: boolean;
  specialRequests?: string;
  createdAt: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  currentStock: number;
  minThreshold: number;
  unit: string;
  costSLE?: number;
  unitCostSLE?: number;
  sellingPriceSLE?: number;
  supplier: string;
  lastRestocked: string;
}

export interface StaffMember {
  id: string;
  name: string;
  role: 'General Manager' | 'Head Bartender' | 'Floor Captain' | 'Senior Server' | 'Cashier & Night Auditor' | 'Front Desk Concierge';
  phone: string;
  status: 'on_shift' | 'break' | 'off_shift';
  shiftStartedAt: string;
  salesLoggedSLE: number;
  ordersHandled: number;
  avatarColor: string;
}
