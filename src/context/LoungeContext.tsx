import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  LoungeSpot, 
  MenuItem, 
  PaymentTransaction, 
  Reservation, 
  InventoryItem, 
  StaffMember, 
  Currency,
  OrderItem,
  PaymentMethod
} from '../types';
import { 
  INITIAL_SPOTS, 
  INITIAL_MENU_ITEMS, 
  INITIAL_TRANSACTIONS, 
  INITIAL_RESERVATIONS, 
  INITIAL_INVENTORY, 
  INITIAL_STAFF, 
  LOUNGE_INFO 
} from '../data/initialData';
import { generateTxRef, generateVerificationCode } from '../utils/formatters';
import { playBeep } from '../utils/audio';

interface LoungeContextType {
  spots: LoungeSpot[];
  menuItems: MenuItem[];
  transactions: PaymentTransaction[];
  reservations: Reservation[];
  inventory: InventoryItem[];
  staff: StaffMember[];
  currency: Currency;
  setCurrency: (c: Currency) => void;
  activeTab: 'floor' | 'pos' | 'payments' | 'reservations' | 'inventory' | 'analytics' | 'staff';
  setActiveTab: (tab: 'floor' | 'pos' | 'payments' | 'reservations' | 'inventory' | 'analytics' | 'staff') => void;
  selectedSpotId: string | null;
  setSelectedSpotId: (id: string | null) => void;
  soundEnabled: boolean;
  setSoundEnabled: (v: boolean) => void;
  
  // Spot & Order actions
  openSession: (spotId: string, guestName: string, guestPhone?: string, guestsCount?: number, serverName?: string) => void;
  addItemToSpot: (spotId: string, menuItem: MenuItem, quantity?: number, notes?: string) => void;
  removeItemFromSpot: (spotId: string, orderItemId: string) => void;
  updateSpotStatus: (spotId: string, status: LoungeSpot['status']) => void;
  requestBillForSpot: (spotId: string) => void;
  closeSessionAndClearSpot: (spotId: string) => void;

  // Payment Processing
  processPayment: (params: {
    spotId?: string;
    spotName: string;
    guestName: string;
    guestPhone: string;
    amountSLE: number;
    amountUSD: number;
    method: PaymentMethod;
    cashierName?: string;
    splitDetails?: { methodA: string; amountA: number; methodB: string; amountB: number };
    notes?: string;
  }) => Promise<PaymentTransaction>;

  // Reservation actions
  addReservation: (reservation: Omit<Reservation, 'id' | 'createdAt'>) => void;
  updateReservationStatus: (id: string, status: Reservation['status']) => void;
  checkInReservation: (resId: string, targetSpotId: string) => void;

  // Inventory actions
  updateInventoryStock: (id: string, newStock: number) => void;
  restockItem: (id: string, addQty: number) => void;

  // AI & Simulators
  triggerAiInsights: (action: 'shift_handover' | 'receipt_sms' | 'revenue_optimization' | 'chat', extraData?: any) => Promise<string>;
  simulateIncomingOrder: () => void;
  simulateQuickPayment: () => void;
  resetToDefaultData: () => void;

  // Modals & UI Triggers
  activePaymentModal: { isOpen: boolean; spot?: LoungeSpot; amountSLE?: number; guestName?: string; guestPhone?: string };
  openPaymentModal: (spot?: LoungeSpot, amountSLE?: number, guestName?: string, guestPhone?: string) => void;
  closePaymentModal: () => void;
  latestReceiptTx: PaymentTransaction | null;
  setLatestReceiptTx: (tx: PaymentTransaction | null) => void;
  isAiDrawerOpen: boolean;
  setIsAiDrawerOpen: (v: boolean) => void;
}

const LoungeContext = createContext<LoungeContextType | undefined>(undefined);

const STORAGE_KEYS = {
  SPOTS: 'tripple_a_spots_v1',
  TRANSACTIONS: 'tripple_a_transactions_v1',
  RESERVATIONS: 'tripple_a_reservations_v1',
  INVENTORY: 'tripple_a_inventory_v1',
  MENU: 'tripple_a_menu_v1',
  STAFF: 'tripple_a_staff_v1',
  CURRENCY: 'tripple_a_currency_v1',
};

export const LoungeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [spots, setSpots] = useState<LoungeSpot[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SPOTS);
      return saved ? JSON.parse(saved) : INITIAL_SPOTS;
    } catch {
      return INITIAL_SPOTS;
    }
  });

  const [menuItems] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);

  const [transactions, setTransactions] = useState<PaymentTransaction[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
      return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
    } catch {
      return INITIAL_TRANSACTIONS;
    }
  });

  const [reservations, setReservations] = useState<Reservation[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.RESERVATIONS);
      return saved ? JSON.parse(saved) : INITIAL_RESERVATIONS;
    } catch {
      return INITIAL_RESERVATIONS;
    }
  });

  const [inventory, setInventory] = useState<InventoryItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.INVENTORY);
      return saved ? JSON.parse(saved) : INITIAL_INVENTORY;
    } catch {
      return INITIAL_INVENTORY;
    }
  });

  const [staff, setStaff] = useState<StaffMember[]>(INITIAL_STAFF);
  const [currency, setCurrency] = useState<Currency>(() => {
    try {
      return (localStorage.getItem(STORAGE_KEYS.CURRENCY) as Currency) || 'SLE';
    } catch {
      return 'SLE';
    }
  });

  const [activeTab, setActiveTab] = useState<'floor' | 'pos' | 'payments' | 'reservations' | 'inventory' | 'analytics' | 'staff'>('floor');
  const [selectedSpotId, setSelectedSpotId] = useState<string | null>('spot-vip-1');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Modals state
  const [activePaymentModal, setActivePaymentModal] = useState<{
    isOpen: boolean;
    spot?: LoungeSpot;
    amountSLE?: number;
    guestName?: string;
    guestPhone?: string;
  }>({ isOpen: false });

  const [latestReceiptTx, setLatestReceiptTx] = useState<PaymentTransaction | null>(null);
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState<boolean>(false);

  // Sync state to local storage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SPOTS, JSON.stringify(spots));
    } catch (e) {
      console.warn('Storage sync error', e);
    }
  }, [spots]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
    } catch (e) {
      console.warn('Storage sync error', e);
    }
  }, [transactions]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.RESERVATIONS, JSON.stringify(reservations));
    } catch (e) {
      console.warn('Storage sync error', e);
    }
  }, [reservations]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.INVENTORY, JSON.stringify(inventory));
    } catch (e) {
      console.warn('Storage sync error', e);
    }
  }, [inventory]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CURRENCY, currency);
    } catch (e) {
      console.warn('Storage sync error', e);
    }
  }, [currency]);

  const triggerSound = (type: 'click' | 'add' | 'success' | 'alert' | 'ussd') => {
    if (soundEnabled) {
      playBeep(type);
    }
  };

  const openSession = (
    spotId: string,
    guestName: string,
    guestPhone: string = '+232 76 000 000',
    guestsCount: number = 2,
    serverName: string = 'Mariatu Kamara'
  ) => {
    triggerSound('add');
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    setSpots(prev =>
      prev.map(spot => {
        if (spot.id === spotId) {
          return {
            ...spot,
            status: 'occupied',
            currentSession: {
              id: `sess-${Date.now()}`,
              spotId: spot.id,
              spotName: spot.name,
              guestName,
              guestPhone,
              guestsCount,
              serverName,
              startedAt: timeStr,
              items: [],
              subtotalSLE: 0,
              subtotalUSD: 0,
              serviceChargeSLE: 0,
              discountSLE: 0,
              totalSLE: 0,
              totalUSD: 0,
              status: 'active',
            },
          };
        }
        return spot;
      })
    );
  };

  const addItemToSpot = (spotId: string, menuItem: MenuItem, quantity: number = 1, notes?: string) => {
    triggerSound('add');
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    setSpots(prev =>
      prev.map(spot => {
        if (spot.id !== spotId) return spot;

        let session = spot.currentSession;
        if (!session) {
          // Auto create session if not open
          session = {
            id: `sess-${Date.now()}`,
            spotId: spot.id,
            spotName: spot.name,
            guestName: 'Walk-in Guest',
            guestPhone: '+232 76 000 000',
            guestsCount: spot.capacity,
            serverName: 'Mohamed Turay',
            startedAt: timeStr,
            items: [],
            subtotalSLE: 0,
            subtotalUSD: 0,
            serviceChargeSLE: 0,
            discountSLE: 0,
            totalSLE: 0,
            totalUSD: 0,
            status: 'active',
          };
        }

        // Check if item exists to increment
        const existingIndex = session.items.findIndex(i => i.menuItemId === menuItem.id && i.notes === notes);
        let newItems = [...session.items];

        if (existingIndex > -1) {
          const item = newItems[existingIndex];
          const newQty = item.quantity + quantity;
          newItems[existingIndex] = {
            ...item,
            quantity: newQty,
            totalPriceSLE: newQty * item.unitPriceSLE,
            totalPriceUSD: newQty * item.unitPriceUSD,
          };
        } else {
          const newItem: OrderItem = {
            id: `item-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
            menuItemId: menuItem.id,
            name: menuItem.name,
            category: menuItem.category,
            quantity,
            unitPriceSLE: menuItem.priceSLE,
            unitPriceUSD: menuItem.priceUSD,
            totalPriceSLE: menuItem.priceSLE * quantity,
            totalPriceUSD: menuItem.priceUSD * quantity,
            notes,
            addedAt: timeStr,
          };
          newItems.push(newItem);
        }

        const subtotalSLE = newItems.reduce((acc, curr) => acc + curr.totalPriceSLE, 0);
        const subtotalUSD = newItems.reduce((acc, curr) => acc + curr.totalPriceUSD, 0);
        const serviceChargeSLE = Math.round(subtotalSLE * 0.05 * 10) / 10; // 5% service charge
        const totalSLE = subtotalSLE + serviceChargeSLE - (session.discountSLE || 0);
        const totalUSD = subtotalUSD + (serviceChargeSLE / LOUNGE_INFO.usdRate);

        return {
          ...spot,
          status: 'occupied',
          currentSession: {
            ...session,
            items: newItems,
            subtotalSLE,
            subtotalUSD,
            serviceChargeSLE,
            totalSLE,
            totalUSD,
            status: 'active',
          },
        };
      })
    );

    // Deplete inventory if matched
    setInventory(prev =>
      prev.map(inv => {
        if (inv.name.toLowerCase().includes(menuItem.name.toLowerCase().slice(0, 8))) {
          const newStock = Math.max(0, inv.currentStock - quantity);
          return { ...inv, currentStock: newStock };
        }
        return inv;
      })
    );
  };

  const removeItemFromSpot = (spotId: string, orderItemId: string) => {
    triggerSound('click');
    setSpots(prev =>
      prev.map(spot => {
        if (spot.id !== spotId || !spot.currentSession) return spot;

        const session = spot.currentSession;
        const newItems = session.items.filter(item => item.id !== orderItemId);

        const subtotalSLE = newItems.reduce((acc, curr) => acc + curr.totalPriceSLE, 0);
        const subtotalUSD = newItems.reduce((acc, curr) => acc + curr.totalPriceUSD, 0);
        const serviceChargeSLE = Math.round(subtotalSLE * 0.05 * 10) / 10;
        const totalSLE = Math.max(0, subtotalSLE + serviceChargeSLE - (session.discountSLE || 0));
        const totalUSD = Math.max(0, subtotalUSD + (serviceChargeSLE / LOUNGE_INFO.usdRate));

        return {
          ...spot,
          currentSession: {
            ...session,
            items: newItems,
            subtotalSLE,
            subtotalUSD,
            serviceChargeSLE,
            totalSLE,
            totalUSD,
          },
        };
      })
    );
  };

  const updateSpotStatus = (spotId: string, status: LoungeSpot['status']) => {
    triggerSound('click');
    setSpots(prev =>
      prev.map(spot => {
        if (spot.id === spotId) {
          if (status === 'available') {
            return { ...spot, status, currentSession: undefined };
          }
          return { ...spot, status };
        }
        return spot;
      })
    );
  };

  const requestBillForSpot = (spotId: string) => {
    triggerSound('alert');
    setSpots(prev =>
      prev.map(spot => {
        if (spot.id === spotId && spot.currentSession) {
          return {
            ...spot,
            status: 'bill_requested',
            currentSession: {
              ...spot.currentSession,
              status: 'bill_requested',
            },
          };
        }
        return spot;
      })
    );
  };

  const closeSessionAndClearSpot = (spotId: string) => {
    setSpots(prev =>
      prev.map(spot => {
        if (spot.id === spotId) {
          return {
            ...spot,
            status: 'cleaning',
            currentSession: undefined,
          };
        }
        return spot;
      })
    );
  };

  const openPaymentModal = (spot?: LoungeSpot, amountSLE?: number, guestName?: string, guestPhone?: string) => {
    triggerSound('click');
    setActivePaymentModal({
      isOpen: true,
      spot,
      amountSLE: amountSLE || spot?.currentSession?.totalSLE || 0,
      guestName: guestName || spot?.currentSession?.guestName || 'Guest',
      guestPhone: guestPhone || spot?.currentSession?.guestPhone || '+232 76 646 324',
    });
  };

  const closePaymentModal = () => {
    setActivePaymentModal({ isOpen: false });
  };

  const processPayment = async ({
    spotId,
    spotName,
    guestName,
    guestPhone,
    amountSLE,
    amountUSD,
    method,
    cashierName = 'Fatima Tarawally',
    splitDetails,
    notes,
  }: {
    spotId?: string;
    spotName: string;
    guestName: string;
    guestPhone: string;
    amountSLE: number;
    amountUSD: number;
    method: PaymentMethod;
    cashierName?: string;
    splitDetails?: { methodA: string; amountA: number; methodB: string; amountB: number };
    notes?: string;
  }): Promise<PaymentTransaction> => {
    let methodPrefix = 'TX';
    if (method === 'orange_money') methodPrefix = 'OM';
    else if (method === 'afrimoney') methodPrefix = 'AFM';
    else if (method === 'card_stripe') methodPrefix = 'CARD';
    else if (method === 'bank_transfer') methodPrefix = 'BNK';
    else if (method === 'cash') methodPrefix = 'CSH';
    else if (method === 'split') methodPrefix = 'SPLIT';

    const txRef = generateTxRef(methodPrefix);
    const vCode = generateVerificationCode();
    const now = new Date();
    const timestampStr = `${now.toISOString().split('T')[0]} ${now.toLocaleTimeString()}`;

    // USSD simulation ref
    let ussdRef = undefined;
    if (method === 'orange_money') {
      ussdRef = `*144*2*884210*${amountSLE}#`;
    } else if (method === 'afrimoney') {
      ussdRef = `*161*1*55209*${amountSLE}#`;
    }

    const newTx: PaymentTransaction = {
      id: `tx-${Date.now()}`,
      transactionRef: txRef,
      sessionId: spotId ? `sess-${spotId}` : undefined,
      spotId,
      spotName,
      guestName,
      guestPhone,
      amountSLE,
      amountUSD: amountUSD || amountSLE / LOUNGE_INFO.usdRate,
      method,
      status: 'completed',
      timestamp: timestampStr,
      verificationCode: vCode,
      cashierName,
      splitDetails,
      notes: notes || `Settled for ${spotName} at My Tripple A's Lounge`,
      ussdRef,
    };

    // Update transactions list
    setTransactions(prev => [newTx, ...prev]);

    // If spot linked, close session and set to cleaning
    if (spotId) {
      closeSessionAndClearSpot(spotId);
    }

    // Update staff sales tally
    setStaff(prev =>
      prev.map(s => {
        if (s.name.includes(cashierName) || s.role.includes('Cashier')) {
          return {
            ...s,
            salesLoggedSLE: s.salesLoggedSLE + amountSLE,
            ordersHandled: s.ordersHandled + 1,
          };
        }
        return s;
      })
    );

    triggerSound('success');
    setLatestReceiptTx(newTx);
    closePaymentModal();

    return newTx;
  };

  const addReservation = (reservationData: Omit<Reservation, 'id' | 'createdAt'>) => {
    triggerSound('add');
    const newRes: Reservation = {
      ...reservationData,
      id: `res-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setReservations(prev => [newRes, ...prev]);

    // If spot was assigned, mark spot as reserved
    if (reservationData.spotId) {
      setSpots(prev =>
        prev.map(s => (s.id === reservationData.spotId ? { ...s, status: 'reserved' } : s))
      );
    }
  };

  const updateReservationStatus = (id: string, status: Reservation['status']) => {
    triggerSound('click');
    setReservations(prev =>
      prev.map(r => (r.id === id ? { ...r, status } : r))
    );
  };

  const checkInReservation = (resId: string, targetSpotId: string) => {
    const res = reservations.find(r => r.id === resId);
    if (!res) return;

    updateReservationStatus(resId, 'checked_in');
    openSession(targetSpotId, res.guestName, res.guestPhone, res.partySize, 'Sia Bundu (Concierge)');
  };

  const updateInventoryStock = (id: string, newStock: number) => {
    setInventory(prev =>
      prev.map(item => (item.id === id ? { ...item, currentStock: Math.max(0, newStock) } : item))
    );
  };

  const restockItem = (id: string, addQty: number) => {
    triggerSound('add');
    setInventory(prev =>
      prev.map(item =>
        item.id === id
          ? {
              ...item,
              currentStock: item.currentStock + addQty,
              lastRestocked: new Date().toISOString().split('T')[0],
            }
          : item
      )
    );
  };

  const triggerAiInsights = async (
    action: 'shift_handover' | 'receipt_sms' | 'revenue_optimization' | 'chat',
    extraData?: any
  ): Promise<string> => {
    try {
      const loungeData = {
        spots: spots.map(s => ({
          name: s.name,
          code: s.code,
          status: s.status,
          session: s.currentSession ? {
            guest: s.currentSession.guestName,
            totalSLE: s.currentSession.totalSLE,
            items: s.currentSession.items.map(i => `${i.quantity}x ${i.name}`),
          } : null,
        })),
        recentTransactions: transactions.slice(0, 5),
        lowStockItems: inventory.filter(i => i.currentStock <= i.minThreshold),
        totalTodaySalesSLE: transactions.reduce((acc, curr) => acc + curr.amountSLE, 0),
        extra: extraData,
      };

      const res = await fetch('/api/lounge/ai-insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          loungeData,
          userPrompt: extraData?.userPrompt,
        }),
      });

      const data = await res.json();
      return data.text || 'Operational briefing generated successfully.';
    } catch (e: any) {
      return `### 🌴 My Tripple A's Operations Briefing\n- Floor Occupancy: ${spots.filter(s => s.status === 'occupied').length} active tables & suites.\n- Total Daily Sales: NLe ${transactions.reduce((acc, curr) => acc + curr.amountSLE, 0).toLocaleString()}.\n- Mobile Payment Gateways: Orange Money & Afrimoney channels responding at 100% efficiency.`;
    }
  };

  const simulateIncomingOrder = () => {
    // Pick an occupied table or open one
    const availableSpot = spots.find(s => s.status === 'available') || spots[0];
    if (!availableSpot) return;

    if (!availableSpot.currentSession) {
      openSession(availableSpot.id, 'Simulated VIP Guest', '+232 76 991 882', 3, 'Mohamed Turay');
    }

    const randomItem1 = menuItems[Math.floor(Math.random() * 8)];
    const randomItem2 = menuItems[8 + Math.floor(Math.random() * 6)];

    addItemToSpot(availableSpot.id, randomItem1, 2);
    setTimeout(() => {
      addItemToSpot(availableSpot.id, randomItem2, 1, 'Quick lounge order');
    }, 200);
  };

  const simulateQuickPayment = () => {
    const occupiedWithSession = spots.find(s => s.currentSession && s.currentSession.totalSLE > 0);
    if (occupiedWithSession && occupiedWithSession.currentSession) {
      const session = occupiedWithSession.currentSession;
      processPayment({
        spotId: occupiedWithSession.id,
        spotName: occupiedWithSession.name,
        guestName: session.guestName,
        guestPhone: session.guestPhone || '+232 76 646 324',
        amountSLE: session.totalSLE,
        amountUSD: session.totalUSD,
        method: 'orange_money',
        cashierName: 'Fatima Tarawally',
        notes: 'Simulated real-time Orange Money settlement',
      });
    }
  };

  const resetToDefaultData = () => {
    setSpots(INITIAL_SPOTS);
    setTransactions(INITIAL_TRANSACTIONS);
    setReservations(INITIAL_RESERVATIONS);
    setInventory(INITIAL_INVENTORY);
    setStaff(INITIAL_STAFF);
    localStorage.clear();
    triggerSound('alert');
  };

  return (
    <LoungeContext.Provider
      value={{
        spots,
        menuItems,
        transactions,
        reservations,
        inventory,
        staff,
        currency,
        setCurrency,
        activeTab,
        setActiveTab,
        selectedSpotId,
        setSelectedSpotId,
        soundEnabled,
        setSoundEnabled,
        openSession,
        addItemToSpot,
        removeItemFromSpot,
        updateSpotStatus,
        requestBillForSpot,
        closeSessionAndClearSpot,
        processPayment,
        addReservation,
        updateReservationStatus,
        checkInReservation,
        updateInventoryStock,
        restockItem,
        triggerAiInsights,
        simulateIncomingOrder,
        simulateQuickPayment,
        resetToDefaultData,
        activePaymentModal,
        openPaymentModal,
        closePaymentModal,
        latestReceiptTx,
        setLatestReceiptTx,
        isAiDrawerOpen,
        setIsAiDrawerOpen,
      }}
    >
      {children}
    </LoungeContext.Provider>
  );
};

export const useLounge = () => {
  const context = useContext(LoungeContext);
  if (!context) {
    throw new Error('useLounge must be used within a LoungeProvider');
  }
  return context;
};
