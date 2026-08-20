export type Currency = 'SLE' | 'USD';

export type SpotArea = 
  | 'vip_lounge'
  | 'rooftop_terrace'
  | 'main_bar'
  | 'garden_pavilion'
  | 'guest_suite';

export type SpotStatus = 'available' | 'occupied' | 'reserved' | 'bill_requested' | 'cleaning' | 'maintenance';

export type MenuCategory = 
  | 'cocktails'
  | 'beers_ciders'
  | 'spirits_bottles'
  | 'kitchen_grill'
  | 'shisha_lounge'
  | 'guest_rooms'
  | 'soft_beverages'
  | 'lounge_services';

export interface LoungeService {
  id: string;
  name: string;
  category: 'lodging' | 'nightlife' | 'dining' | 'logistics' | 'security';
  description: string;
  priceSLE: number;
  priceUSD: number;
  icon: string;
  isComplimentary?: boolean;
  isAvailable: boolean;
  operatingHours: string;
  popularFor: string;
  features: string[];
}

export interface ServiceRequest {
  id: string;
  serviceId: string;
  serviceName: string;
  spotId?: string;
  spotName: string;
  guestName: string;
  guestPhone?: string;
  requestedAt: string;
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  assignedStaff?: string;
  notes?: string;
  chargeSLE?: number;
}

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
  isAvailable?: boolean;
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
  pricePerNightSLE?: number;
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
  reservationDate?: string;
  reservationTime?: string;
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
  role: 'General Manager' | 'Head Bartender' | 'Floor Captain' | 'Senior Server' | 'Cashier & Night Auditor' | 'Front Desk Concierge' | 'Administrator';
  phone: string;
  status: 'on_shift' | 'break' | 'off_shift';
  shiftStartedAt: string;
  shift?: string;
  salesLoggedSLE: number;
  ordersHandled: number;
  avatarColor: string;
  pin?: string;
  email?: string;
}

export type AdminRole = 'Super Admin' | 'General Manager' | 'Shift Supervisor' | 'POS Cashier';

export interface SystemSettings {
  loungeName: string;
  shortName: string;
  tagline: string;
  address: string;
  landmark: string;
  city: string;
  primaryPhone: string;
  secondaryPhone: string;
  usdRate: number;
  serviceChargeRate: number;
  enableServiceCharge: boolean;
  gstTaxRate: number;
  enableGstTax: boolean;
  orangeMerchantCode: string;
  afrimoneyMerchantCode: string;
  adminPin: string;
  wifiSsid: string;
  wifiPassword: string;
  receiptHeaderMessage: string;
  receiptFooterMessage: string;
  bankName: string;
  bankAccountName: string;
  bankAccountNumber: string;
  bankSwiftCode: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  role: string;
  action: string;
  details: string;
  category: 'menu' | 'spots' | 'staff' | 'finance' | 'settings' | 'order' | 'security' | 'stock' | 'system';
}

