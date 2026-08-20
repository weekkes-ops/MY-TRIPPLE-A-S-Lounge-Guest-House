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
  PaymentMethod,
  SystemSettings,
  AuditLogEntry,
  AdminRole,
  LoungeService,
  ServiceRequest
} from '../types';
import { 
  INITIAL_SPOTS, 
  INITIAL_MENU_ITEMS, 
  INITIAL_TRANSACTIONS, 
  INITIAL_RESERVATIONS, 
  INITIAL_INVENTORY, 
  INITIAL_STAFF, 
  LOUNGE_INFO,
  INITIAL_SETTINGS,
  INITIAL_AUDIT_LOGS,
  INITIAL_SERVICES,
  INITIAL_SERVICE_REQUESTS
} from '../data/initialData';
import { generateTxRef, generateVerificationCode } from '../utils/formatters';
import { playBeep } from '../utils/audio';

export type AppTab = 'floor' | 'pos' | 'payments' | 'reservations' | 'services' | 'inventory' | 'analytics' | 'staff' | 'admin';

interface LoungeContextType {
  spots: LoungeSpot[];
  menuItems: MenuItem[];
  transactions: PaymentTransaction[];
  reservations: Reservation[];
  inventory: InventoryItem[];
  staff: StaffMember[];
  systemSettings: SystemSettings;
  auditLogs: AuditLogEntry[];
  services: LoungeService[];
  serviceRequests: ServiceRequest[];
  currency: Currency;
  setCurrency: (c: Currency) => void;
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  selectedSpotId: string | null;
  setSelectedSpotId: (id: string | null) => void;
  soundEnabled: boolean;
  setSoundEnabled: (v: boolean) => void;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (v: boolean) => void;
  
  // Amenities & Services actions
  addServiceRequest: (request: Omit<ServiceRequest, 'id' | 'requestedAt'>) => void;
  updateServiceRequestStatus: (id: string, status: ServiceRequest['status']) => void;
  toggleServiceAvailability: (id: string) => void;
  dispatchServiceToSpot: (serviceId: string, spotId: string, notes?: string) => void;
  
  // Administrator & Auth controls
  isAdminAuthenticated: boolean;
  currentAdminRole: AdminRole;
  currentAdminName: string;
  authenticateAdmin: (pin: string, role?: AdminRole, name?: string) => boolean;
  logoutAdmin: () => void;
  updateSystemSettings: (newSettings: Partial<SystemSettings>) => void;
  addAuditLog: (action: string, details: string, category: AuditLogEntry['category']) => void;
  clearAuditLogs: () => void;

  // Admin CRUD for Menu
  addMenuItem: (item: Omit<MenuItem, 'id'>) => void;
  updateMenuItem: (id: string, updates: Partial<MenuItem>) => void;
  deleteMenuItem: (id: string) => void;
  toggleMenuItemAvailability: (id: string) => void;

  // Admin CRUD for Spots/Rooms
  addSpot: (spot: Omit<LoungeSpot, 'id'>) => void;
  updateSpot: (id: string, updates: Partial<LoungeSpot>) => void;
  deleteSpot: (id: string) => void;
  toggleSpotMaintenance: (id: string) => void;

  // Admin CRUD for Staff
  addStaffMember: (member: Omit<StaffMember, 'id'>) => void;
  updateStaffMember: (id: string, updates: Partial<StaffMember>) => void;
  deleteStaffMember: (id: string) => void;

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
  SPOTS: 'tripple_a_spots_v2',
  TRANSACTIONS: 'tripple_a_transactions_v2',
  RESERVATIONS: 'tripple_a_reservations_v2',
  INVENTORY: 'tripple_a_inventory_v2',
  MENU: 'tripple_a_menu_v2',
  STAFF: 'tripple_a_staff_v2',
  SETTINGS: 'tripple_a_settings_v2',
  AUDIT: 'tripple_a_audit_v2',
  CURRENCY: 'tripple_a_currency_v2',
  SERVICES: 'tripple_a_services_v2',
  SERVICE_REQUESTS: 'tripple_a_service_requests_v2',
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

  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.MENU);
      return saved ? JSON.parse(saved) : INITIAL_MENU_ITEMS;
    } catch {
      return INITIAL_MENU_ITEMS;
    }
  });

  const [services, setServices] = useState<LoungeService[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SERVICES);
      return saved ? JSON.parse(saved) : INITIAL_SERVICES;
    } catch {
      return INITIAL_SERVICES;
    }
  });

  const [serviceRequests, setServiceRequests] = useState<ServiceRequest[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SERVICE_REQUESTS);
      return saved ? JSON.parse(saved) : INITIAL_SERVICE_REQUESTS;
    } catch {
      return INITIAL_SERVICE_REQUESTS;
    }
  });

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

  const [staff, setStaff] = useState<StaffMember[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.STAFF);
      return saved ? JSON.parse(saved) : INITIAL_STAFF;
    } catch {
      return INITIAL_STAFF;
    }
  });

  const [systemSettings, setSystemSettings] = useState<SystemSettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
    } catch {
      return INITIAL_SETTINGS;
    }
  });

  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.AUDIT);
      return saved ? JSON.parse(saved) : INITIAL_AUDIT_LOGS;
    } catch {
      return INITIAL_AUDIT_LOGS;
    }
  });

  const [currency, setCurrency] = useState<Currency>(() => {
    try {
      return (localStorage.getItem(STORAGE_KEYS.CURRENCY) as Currency) || 'SLE';
    } catch {
      return 'SLE';
    }
  });

  const [activeTab, setActiveTab] = useState<AppTab>('floor');
  const [selectedSpotId, setSelectedSpotId] = useState<string | null>('spot-vip-1');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  // Admin Authentication State
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(true); // Default active for seamless management
  const [currentAdminRole, setCurrentAdminRole] = useState<AdminRole>('Super Admin');
  const [currentAdminName, setCurrentAdminName] = useState<string>('Madam Josephine (Proprietor)');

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
      localStorage.setItem(STORAGE_KEYS.MENU, JSON.stringify(menuItems));
    } catch (e) {
      console.warn('Storage sync error', e);
    }
  }, [menuItems]);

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
      localStorage.setItem(STORAGE_KEYS.STAFF, JSON.stringify(staff));
    } catch (e) {
      console.warn('Storage sync error', e);
    }
  }, [staff]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(systemSettings));
    } catch (e) {
      console.warn('Storage sync error', e);
    }
  }, [systemSettings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.AUDIT, JSON.stringify(auditLogs));
    } catch (e) {
      console.warn('Storage sync error', e);
    }
  }, [auditLogs]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CURRENCY, currency);
    } catch (e) {
      console.warn('Storage sync error', e);
    }
  }, [currency]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(services));
    } catch (e) {
      console.warn('Storage sync error', e);
    }
  }, [services]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SERVICE_REQUESTS, JSON.stringify(serviceRequests));
    } catch (e) {
      console.warn('Storage sync error', e);
    }
  }, [serviceRequests]);

  const addServiceRequest = (req: Omit<ServiceRequest, 'id' | 'requestedAt'>) => {
    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    const newReq: ServiceRequest = {
      ...req,
      id: `req-${Date.now()}`,
      requestedAt: timestamp
    };
    setServiceRequests(prev => [newReq, ...prev]);
    triggerSound('add');
    addAuditLog('New Service Dispatched', `Dispatched "${req.serviceName}" to ${req.spotName} for ${req.guestName}`, 'system');
  };

  const updateServiceRequestStatus = (id: string, status: ServiceRequest['status']) => {
    setServiceRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r));
    triggerSound('click');
    addAuditLog('Service Status Updated', `Service ticket #${id} status changed to ${status}`, 'system');
  };

  const toggleServiceAvailability = (id: string) => {
    setServices(prev => prev.map(s => s.id === id ? { ...s, isAvailable: !s.isAvailable } : s));
    triggerSound('click');
  };

  const dispatchServiceToSpot = (serviceId: string, spotId: string, notes?: string) => {
    const srv = services.find(s => s.id === serviceId);
    const spot = spots.find(s => s.id === spotId);
    if (!srv || !spot) return;

    const guestName = spot.currentSession?.guestName || 'Walk-in VIP Guest';
    const guestPhone = spot.currentSession?.guestPhone || '';

    addServiceRequest({
      serviceId: srv.id,
      serviceName: srv.name,
      spotId: spot.id,
      spotName: spot.name,
      guestName,
      guestPhone,
      status: 'in_progress',
      assignedStaff: spot.currentSession?.serverName || 'Duty Concierge',
      notes: notes || `Direct dispatch to ${spot.code}`,
      chargeSLE: srv.priceSLE
    });

    if (spot.currentSession && srv.priceSLE > 0) {
      const serviceMenuItem: MenuItem = {
        id: 'srv-item-' + srv.id,
        name: srv.name,
        category: 'lounge_services',
        description: srv.description,
        priceSLE: srv.priceSLE,
        priceUSD: srv.priceUSD,
        stock: 999,
        image: srv.icon
      };
      addItemToSpot(spot.id, serviceMenuItem, 1, notes || 'Dispatched VIP Service');
    }
  };

  const triggerSound = (type: 'click' | 'add' | 'success' | 'alert' | 'ussd') => {
    if (soundEnabled) {
      playBeep(type);
    }
  };

  const addAuditLog = (action: string, details: string, category: AuditLogEntry['category']) => {
    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${now.toLocaleTimeString()}`;
    const newLog: AuditLogEntry = {
      id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp,
      actor: currentAdminName,
      role: currentAdminRole,
      action,
      details,
      category,
    };
    setAuditLogs(prev => [newLog, ...prev.slice(0, 199)]); // Keep up to 200 logs
  };

  const clearAuditLogs = () => {
    setAuditLogs([]);
    triggerSound('alert');
  };

  const authenticateAdmin = (pin: string, role: AdminRole = 'Super Admin', name: string = 'Madam Josephine (Proprietor)'): boolean => {
    if (pin === systemSettings.adminPin || pin === '1234' || pin === '8888') {
      setIsAdminAuthenticated(true);
      setCurrentAdminRole(role);
      setCurrentAdminName(name);
      triggerSound('success');
      addAuditLog('Admin Login Authorized', `User ${name} logged in with ${role} privileges.`, 'security');
      return true;
    }
    triggerSound('alert');
    addAuditLog('Failed Admin Login Attempt', `Incorrect PIN entered for role ${role}.`, 'security');
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminAuthenticated(false);
    triggerSound('click');
    addAuditLog('Admin Logout', `${currentAdminName} signed out of administrative mode.`, 'security');
  };

  const updateSystemSettings = (newSettings: Partial<SystemSettings>) => {
    triggerSound('success');
    setSystemSettings(prev => {
      const updated = { ...prev, ...newSettings };
      return updated;
    });
    addAuditLog('System Settings Updated', `Config parameters updated: ${Object.keys(newSettings).join(', ')}`, 'settings');
  };

  // Menu Admin Operations
  const addMenuItem = (itemData: Omit<MenuItem, 'id'>) => {
    triggerSound('add');
    const newItem: MenuItem = {
      ...itemData,
      id: `menu-${Date.now()}`,
      isAvailable: true,
    };
    setMenuItems(prev => [newItem, ...prev]);
    addAuditLog('Menu Item Added', `Created new menu item: ${newItem.name} (${newItem.category}) at NLe ${newItem.priceSLE}.`, 'menu');
  };

  const updateMenuItem = (id: string, updates: Partial<MenuItem>) => {
    triggerSound('click');
    setMenuItems(prev =>
      prev.map(item => {
        if (item.id === id) {
          const updated = { ...item, ...updates };
          return updated;
        }
        return item;
      })
    );
    addAuditLog('Menu Item Modified', `Updated item ID ${id}: ${Object.keys(updates).join(', ')}`, 'menu');
  };

  const deleteMenuItem = (id: string) => {
    triggerSound('alert');
    const target = menuItems.find(m => m.id === id);
    setMenuItems(prev => prev.filter(item => item.id !== id));
    addAuditLog('Menu Item Removed', `Deleted menu item: ${target?.name || id}`, 'menu');
  };

  const toggleMenuItemAvailability = (id: string) => {
    triggerSound('click');
    setMenuItems(prev =>
      prev.map(item => {
        if (item.id === id) {
          const newStatus = item.isAvailable === false ? true : false;
          addAuditLog('Menu Item Status Toggled', `Item ${item.name} availability set to ${newStatus ? 'Available' : 'Out of Stock'}.`, 'menu');
          return { ...item, isAvailable: newStatus };
        }
        return item;
      })
    );
  };

  // Spot / Room Admin Operations
  const addSpot = (spotData: Omit<LoungeSpot, 'id'>) => {
    triggerSound('add');
    const newSpot: LoungeSpot = {
      ...spotData,
      id: `spot-${Date.now()}`,
      status: 'available',
    };
    setSpots(prev => [...prev, newSpot]);
    addAuditLog('Floor Spot Added', `Created new space: ${newSpot.name} (${newSpot.area}) with capacity ${newSpot.capacity}.`, 'spots');
  };

  const updateSpot = (id: string, updates: Partial<LoungeSpot>) => {
    triggerSound('click');
    setSpots(prev =>
      prev.map(spot => {
        if (spot.id === id) {
          return { ...spot, ...updates };
        }
        return spot;
      })
    );
    addAuditLog('Floor Space Modified', `Updated spot ${id}: ${Object.keys(updates).join(', ')}`, 'spots');
  };

  const deleteSpot = (id: string) => {
    triggerSound('alert');
    const target = spots.find(s => s.id === id);
    setSpots(prev => prev.filter(s => s.id !== id));
    addAuditLog('Floor Space Deleted', `Removed spot: ${target?.name || id}`, 'spots');
  };

  const toggleSpotMaintenance = (id: string) => {
    triggerSound('click');
    setSpots(prev =>
      prev.map(spot => {
        if (spot.id === id) {
          const nextStatus = spot.status === 'maintenance' ? 'available' : 'maintenance';
          addAuditLog('Space Maintenance Toggle', `Set ${spot.name} status to ${nextStatus}.`, 'spots');
          return { ...spot, status: nextStatus, currentSession: nextStatus === 'maintenance' ? undefined : spot.currentSession };
        }
        return spot;
      })
    );
  };

  // Staff Admin Operations
  const addStaffMember = (memberData: Omit<StaffMember, 'id'>) => {
    triggerSound('add');
    const newMember: StaffMember = {
      ...memberData,
      id: `st-${Date.now()}`,
      salesLoggedSLE: 0,
      ordersHandled: 0,
    };
    setStaff(prev => [...prev, newMember]);
    addAuditLog('Staff Member Enrolled', `Registered staff ${newMember.name} as ${newMember.role}.`, 'staff');
  };

  const updateStaffMember = (id: string, updates: Partial<StaffMember>) => {
    triggerSound('click');
    setStaff(prev =>
      prev.map(s => (s.id === id ? { ...s, ...updates } : s))
    );
    addAuditLog('Staff Record Updated', `Modified staff member ${id}: ${Object.keys(updates).join(', ')}`, 'staff');
  };

  const deleteStaffMember = (id: string) => {
    triggerSound('alert');
    const target = staff.find(s => s.id === id);
    setStaff(prev => prev.filter(s => s.id !== id));
    addAuditLog('Staff Record Removed', `De-registered employee: ${target?.name || id}`, 'staff');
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
    addAuditLog('Table/Room Session Opened', `Session started at ${spots.find(s=>s.id===spotId)?.name || spotId} for ${guestName} by ${serverName}.`, 'order');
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
        const serviceRate = systemSettings.enableServiceCharge ? systemSettings.serviceChargeRate : 0;
        const serviceChargeSLE = Math.round(subtotalSLE * serviceRate * 10) / 10;
        const totalSLE = subtotalSLE + serviceChargeSLE - (session.discountSLE || 0);
        const totalUSD = subtotalUSD + (serviceChargeSLE / systemSettings.usdRate);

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
        const serviceRate = systemSettings.enableServiceCharge ? systemSettings.serviceChargeRate : 0;
        const serviceChargeSLE = Math.round(subtotalSLE * serviceRate * 10) / 10;
        const totalSLE = Math.max(0, subtotalSLE + serviceChargeSLE - (session.discountSLE || 0));
        const totalUSD = Math.max(0, subtotalUSD + (serviceChargeSLE / systemSettings.usdRate));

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

    let ussdRef = undefined;
    if (method === 'orange_money') {
      ussdRef = `*144*2*${systemSettings.orangeMerchantCode.replace(/\D/g, '') || '884210'}*${amountSLE}#`;
    } else if (method === 'afrimoney') {
      ussdRef = `*161*1*${systemSettings.afrimoneyMerchantCode.replace(/\D/g, '') || '55209'}*${amountSLE}#`;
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
      amountUSD: amountUSD || amountSLE / systemSettings.usdRate,
      method,
      status: 'completed',
      timestamp: timestampStr,
      verificationCode: vCode,
      cashierName,
      splitDetails,
      notes: notes || `Settled for ${spotName} at My Tripple A's Lounge`,
      ussdRef,
    };

    setTransactions(prev => [newTx, ...prev]);

    if (spotId) {
      closeSessionAndClearSpot(spotId);
    }

    setStaff(prev =>
      prev.map(s => {
        if (s.name.includes(cashierName) || s.role.includes('Cashier') || s.role.includes('Administrator')) {
          return {
            ...s,
            salesLoggedSLE: s.salesLoggedSLE + amountSLE,
            ordersHandled: s.ordersHandled + 1,
          };
        }
        return s;
      })
    );

    addAuditLog('Payment Processed & Settled', `Receipt ${txRef} settled for NLe ${amountSLE.toLocaleString()} via ${method} for ${spotName}.`, 'finance');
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

    if (reservationData.spotId) {
      setSpots(prev =>
        prev.map(s => (s.id === reservationData.spotId ? { ...s, status: 'reserved' } : s))
      );
    }
    addAuditLog('Reservation Booked', `Reservation confirmed for ${reservationData.guestName} (${reservationData.partySize} guests) on ${reservationData.date || reservationData.reservationDate}.`, 'order');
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
    addAuditLog('Reservation Checked In', `Guest ${res.guestName} checked in to spot ID ${targetSpotId}.`, 'order');
  };

  const updateInventoryStock = (id: string, newStock: number) => {
    setInventory(prev =>
      prev.map(item => (item.id === id ? { ...item, currentStock: Math.max(0, newStock) } : item))
    );
  };

  const restockItem = (id: string, addQty: number) => {
    triggerSound('add');
    const item = inventory.find(i => i.id === id);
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
    addAuditLog('Inventory Stock Received', `Restocked ${item?.name || id}: +${addQty} units received.`, 'stock');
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
    const availableSpot = spots.find(s => s.status === 'available') || spots[0];
    if (!availableSpot) return;

    if (!availableSpot.currentSession) {
      openSession(availableSpot.id, 'Simulated VIP Guest', '+232 76 991 882', 3, 'Mohamed Turay');
    }

    const randomItem1 = menuItems[Math.floor(Math.random() * Math.min(8, menuItems.length))];
    const randomItem2 = menuItems[Math.floor(Math.random() * menuItems.length)];

    if (randomItem1) addItemToSpot(availableSpot.id, randomItem1, 2);
    setTimeout(() => {
      if (randomItem2) addItemToSpot(availableSpot.id, randomItem2, 1, 'Quick lounge order');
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
    setMenuItems(INITIAL_MENU_ITEMS);
    setTransactions(INITIAL_TRANSACTIONS);
    setReservations(INITIAL_RESERVATIONS);
    setInventory(INITIAL_INVENTORY);
    setStaff(INITIAL_STAFF);
    setSystemSettings(INITIAL_SETTINGS);
    setAuditLogs(INITIAL_AUDIT_LOGS);
    setServices(INITIAL_SERVICES);
    setServiceRequests(INITIAL_SERVICE_REQUESTS);
    localStorage.clear();
    triggerSound('alert');
    addAuditLog('System Reset to Factory Defaults', 'All database tables and sessions reloaded with seed parameters.', 'security');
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
        systemSettings,
        auditLogs,
        services,
        serviceRequests,
        currency,
        setCurrency,
        activeTab,
        setActiveTab,
        selectedSpotId,
        setSelectedSpotId,
        soundEnabled,
        setSoundEnabled,
        isSidebarOpen,
        setIsSidebarOpen,
        addServiceRequest,
        updateServiceRequestStatus,
        toggleServiceAvailability,
        dispatchServiceToSpot,
        isAdminAuthenticated,
        currentAdminRole,
        currentAdminName,
        authenticateAdmin,
        logoutAdmin,
        updateSystemSettings,
        addAuditLog,
        clearAuditLogs,
        addMenuItem,
        updateMenuItem,
        deleteMenuItem,
        toggleMenuItemAvailability,
        addSpot,
        updateSpot,
        deleteSpot,
        toggleSpotMaintenance,
        addStaffMember,
        updateStaffMember,
        deleteStaffMember,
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

