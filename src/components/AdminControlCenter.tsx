import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Settings, 
  DollarSign, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  Check, 
  X, 
  RefreshCw, 
  Key, 
  Lock, 
  Unlock, 
  Smartphone, 
  FileText, 
  Printer, 
  Users, 
  Package, 
  LayoutGrid, 
  Sliders, 
  Search, 
  AlertTriangle, 
  CheckCircle2, 
  Download, 
  Radio, 
  Wifi, 
  Building2, 
  Percent, 
  Activity, 
  Clock, 
  Receipt,
  Sparkles
} from 'lucide-react';
import { useLounge } from '../context/LoungeContext';
import { MenuItem, MenuCategory, LoungeSpot, SpotArea, StaffMember, SystemSettings, AuditLogEntry } from '../types';
import { formatCurrencySLE } from '../utils/formatters';

export const AdminControlCenter: React.FC = () => {
  const {
    menuItems,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    toggleMenuItemAvailability,
    spots,
    addSpot,
    updateSpot,
    deleteSpot,
    toggleSpotMaintenance,
    staff,
    addStaffMember,
    updateStaffMember,
    deleteStaffMember,
    systemSettings,
    updateSystemSettings,
    auditLogs,
    clearAuditLogs,
    currency,
    transactions,
    resetToDefaultData,
    currentAdminRole,
    currentAdminName,
  } = useLounge();

  // Admin sub-navigation tabs
  const [adminTab, setAdminTab] = useState<
    'overview' | 'menu' | 'spots' | 'staff' | 'financials' | 'audit'
  >('overview');

  // Search and filter states
  const [menuSearch, setMenuSearch] = useState<string>('');
  const [selectedMenuCat, setSelectedMenuCat] = useState<string>('all');
  const [auditFilter, setAuditFilter] = useState<string>('all');

  // Form states for adding/editing Menu Items
  const [isAddMenuOpen, setIsAddMenuOpen] = useState<boolean>(false);
  const [editingMenuItem, setEditingMenuItem] = useState<MenuItem | null>(null);
  const [menuFormData, setMenuFormData] = useState({
    name: '',
    category: 'cocktails' as MenuCategory,
    description: '',
    priceSLE: 100,
    priceUSD: 4.44,
    stock: 50,
    badge: '',
    isPopular: false,
    isKitchenSpecial: false,
  });

  // Form states for adding/editing Spots/Rooms
  const [isAddSpotOpen, setIsAddSpotOpen] = useState<boolean>(false);
  const [editingSpot, setEditingSpot] = useState<LoungeSpot | null>(null);
  const [spotFormData, setSpotFormData] = useState({
    name: '',
    code: '',
    area: 'vip_lounge' as SpotArea,
    type: 'table' as LoungeSpot['type'],
    capacity: 4,
    pricePerNightSLE: 0,
    amenities: 'AC, DSTV, VIP Plush Sofa',
  });

  // Form states for adding/editing Staff
  const [isAddStaffOpen, setIsAddStaffOpen] = useState<boolean>(false);
  const [editingStaff, setEditingStaff] = useState<StaffMember | null>(null);
  const [staffFormData, setStaffFormData] = useState({
    name: '',
    role: 'Senior Server' as StaffMember['role'],
    phone: '+232 76 ',
    avatarColor: 'bg-amber-600',
    pin: '1111',
  });

  // Settings Edit State
  const [settingsForm, setSettingsForm] = useState<SystemSettings>({ ...systemSettings });
  const [settingsSavedMessage, setSettingsSavedMessage] = useState<string>('');

  // End of Day Z-Report modal
  const [isZReportOpen, setIsZReportOpen] = useState<boolean>(false);

  // Handle Menu Item submission
  const handleSaveMenuItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!menuFormData.name) return;

    if (editingMenuItem) {
      updateMenuItem(editingMenuItem.id, {
        name: menuFormData.name,
        category: menuFormData.category,
        description: menuFormData.description,
        priceSLE: Number(menuFormData.priceSLE),
        priceUSD: Number((Number(menuFormData.priceSLE) / systemSettings.usdRate).toFixed(2)),
        stock: Number(menuFormData.stock),
        badge: menuFormData.badge || undefined,
        isPopular: menuFormData.isPopular,
        isKitchenSpecial: menuFormData.isKitchenSpecial,
      });
      setEditingMenuItem(null);
    } else {
      addMenuItem({
        name: menuFormData.name,
        category: menuFormData.category,
        description: menuFormData.description,
        priceSLE: Number(menuFormData.priceSLE),
        priceUSD: Number((Number(menuFormData.priceSLE) / systemSettings.usdRate).toFixed(2)),
        stock: Number(menuFormData.stock),
        badge: menuFormData.badge || undefined,
        isPopular: menuFormData.isPopular,
        isKitchenSpecial: menuFormData.isKitchenSpecial,
        image: menuFormData.category === 'cocktails' ? '🍹' : menuFormData.category === 'kitchen_grill' ? '🍖' : '🥂',
      });
      setIsAddMenuOpen(false);
    }

    setMenuFormData({
      name: '',
      category: 'cocktails',
      description: '',
      priceSLE: 100,
      priceUSD: 4.44,
      stock: 50,
      badge: '',
      isPopular: false,
      isKitchenSpecial: false,
    });
  };

  // Handle Spot submission
  const handleSaveSpot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!spotFormData.name || !spotFormData.code) return;

    const amenitiesList = spotFormData.amenities.split(',').map(a => a.trim()).filter(Boolean);

    if (editingSpot) {
      updateSpot(editingSpot.id, {
        name: spotFormData.name,
        code: spotFormData.code,
        area: spotFormData.area,
        type: spotFormData.type,
        capacity: Number(spotFormData.capacity),
        pricePerNightSLE: spotFormData.pricePerNightSLE ? Number(spotFormData.pricePerNightSLE) : undefined,
        amenities: amenitiesList,
      });
      setEditingSpot(null);
    } else {
      addSpot({
        name: spotFormData.name,
        code: spotFormData.code,
        area: spotFormData.area,
        type: spotFormData.type,
        capacity: Number(spotFormData.capacity),
        pricePerNightSLE: spotFormData.pricePerNightSLE ? Number(spotFormData.pricePerNightSLE) : undefined,
        amenities: amenitiesList,
        position: { x: 50, y: 50 },
        status: 'available',
      });
      setIsAddSpotOpen(false);
    }

    setSpotFormData({
      name: '',
      code: '',
      area: 'vip_lounge',
      type: 'table',
      capacity: 4,
      pricePerNightSLE: 0,
      amenities: 'AC, DSTV, VIP Plush Sofa',
    });
  };

  // Handle Staff submission
  const handleSaveStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!staffFormData.name || !staffFormData.phone) return;

    if (editingStaff) {
      updateStaffMember(editingStaff.id, {
        name: staffFormData.name,
        role: staffFormData.role,
        phone: staffFormData.phone,
        avatarColor: staffFormData.avatarColor,
        pin: staffFormData.pin,
      });
      setEditingStaff(null);
    } else {
      addStaffMember({
        name: staffFormData.name,
        role: staffFormData.role,
        phone: staffFormData.phone,
        status: 'on_shift',
        shiftStartedAt: '18:00',
        avatarColor: staffFormData.avatarColor,
        pin: staffFormData.pin,
        salesLoggedSLE: 0,
        ordersHandled: 0,
      });
      setIsAddStaffOpen(false);
    }

    setStaffFormData({
      name: '',
      role: 'Senior Server',
      phone: '+232 76 ',
      avatarColor: 'bg-amber-600',
      pin: '1111',
    });
  };

  // Handle settings update
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSystemSettings(settingsForm);
    setSettingsSavedMessage('System & Gateway settings applied successfully.');
    setTimeout(() => setSettingsSavedMessage(''), 4000);
  };

  // Filtered menu items
  const filteredMenuItems = menuItems.filter(item => {
    const matchesCat = selectedMenuCat === 'all' || item.category === selectedMenuCat;
    const matchesSearch = item.name.toLowerCase().includes(menuSearch.toLowerCase()) ||
                          item.description?.toLowerCase().includes(menuSearch.toLowerCase());
    return matchesCat && matchesSearch;
  });

  // Filtered audit logs
  const filteredAuditLogs = auditLogs.filter(log => {
    if (auditFilter === 'all') return true;
    return log.category === auditFilter;
  });

  // Totals for Z-Report
  const totalSalesSLE = transactions.reduce((acc, t) => acc + t.amountSLE, 0);
  const orangeMoneySales = transactions.filter(t => t.method === 'orange_money').reduce((acc, t) => acc + t.amountSLE, 0);
  const afrimoneySales = transactions.filter(t => t.method === 'afrimoney').reduce((acc, t) => acc + t.amountSLE, 0);
  const cashSales = transactions.filter(t => t.method === 'cash').reduce((acc, t) => acc + t.amountSLE, 0);
  const cardSales = transactions.filter(t => t.method === 'card_stripe').reduce((acc, t) => acc + t.amountSLE, 0);

  // Backup download handler
  const handleExportSystemBackup = () => {
    const backupData = {
      exportedAt: new Date().toISOString(),
      lounge: systemSettings,
      spots,
      menuItems,
      staff,
      transactions,
      auditLogs,
    };
    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `TrippleA_System_Backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
  };

  return (
    <div id="admin-control-center" className="space-y-6">
      {/* Top Banner: Master Control Hub & Identity */}
      <div className="bg-gradient-to-r from-neutral-900 via-neutral-900 to-amber-950/40 border border-amber-500/30 rounded-2xl p-5 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-inner">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black text-neutral-100 tracking-tight">
                  Administrator Control Center
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  {currentAdminRole}
                </span>
              </div>
              <p className="text-xs text-neutral-400 mt-0.5">
                Full authority: Manage live menu pricing, floor architectural layouts, staff PINs, Orange Money/Afrimoney gateway codes, and system parameters for {systemSettings.shortName}.
              </p>
            </div>
          </div>

          {/* Quick System Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              id="btn-print-zreport"
              onClick={() => setIsZReportOpen(true)}
              className="px-3 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-4 h-4 text-amber-400" />
              <span>Print Z-Report</span>
            </button>

            <button
              id="btn-export-backup"
              onClick={handleExportSystemBackup}
              className="px-3 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-4 h-4 text-emerald-400" />
              <span>Export JSON Backup</span>
            </button>

            <button
              id="btn-factory-reset"
              onClick={() => {
                if (window.confirm("Are you sure you want to reset all data to default factory parameters?")) {
                  resetToDefaultData();
                }
              }}
              className="px-3 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Factory Reset</span>
            </button>
          </div>
        </div>

        {/* Sub-Navigation Tabs */}
        <div className="flex items-center gap-2 mt-5 overflow-x-auto pb-1 border-t border-neutral-800/80 pt-4 scrollbar-thin">
          {[
            { id: 'overview', label: 'Master Overview', icon: <Activity className="w-4 h-4" /> },
            { id: 'menu', label: 'Menu & Prices', icon: <Package className="w-4 h-4" />, count: menuItems.length },
            { id: 'spots', label: 'Floors & Rooms', icon: <LayoutGrid className="w-4 h-4" />, count: spots.length },
            { id: 'staff', label: 'Staff & Roles', icon: <Users className="w-4 h-4" />, count: staff.length },
            { id: 'financials', label: 'Gateways & Settings', icon: <Settings className="w-4 h-4" /> },
            { id: 'audit', label: 'Security & Audit Log', icon: <Clock className="w-4 h-4" />, count: auditLogs.length },
          ].map(tab => (
            <button
              key={tab.id}
              id={`admin-subtab-${tab.id}`}
              onClick={() => setAdminTab(tab.id as any)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                adminTab === tab.id
                  ? 'bg-amber-500 text-neutral-950 shadow-md shadow-amber-500/20'
                  : 'bg-neutral-900/80 text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800 border border-neutral-800'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono font-black ${
                  adminTab === tab.id ? 'bg-neutral-950/20 text-neutral-900' : 'bg-neutral-800 text-neutral-300'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 1. MASTER OVERVIEW TAB */}
      {/* ========================================================================= */}
      {adminTab === 'overview' && (
        <div className="space-y-6">
          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-neutral-400">
                <span>Active USD Exchange Rate</span>
                <DollarSign className="w-4 h-4 text-amber-400" />
              </div>
              <div className="my-2">
                <div className="text-2xl font-black text-neutral-100 font-mono">
                  1 USD = {systemSettings.usdRate} NLe
                </div>
                <div className="text-[11px] text-amber-400/90 font-medium">
                  Sierra Leone Central Bank / Market Parity
                </div>
              </div>
              <button
                onClick={() => setAdminTab('financials')}
                className="text-xs text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1 mt-1"
              >
                Modify Exchange Rate &rarr;
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-neutral-400">
                <span>Orange Money SL Endpoint</span>
                <Smartphone className="w-4 h-4 text-amber-400" />
              </div>
              <div className="my-2">
                <div className="text-xl font-black text-amber-400 font-mono">
                  {systemSettings.orangeMerchantCode}
                </div>
                <div className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  USSD Dial: *144*2*...# Live
                </div>
              </div>
              <div className="text-[11px] text-neutral-400">
                Total Today: {formatCurrencySLE(orangeMoneySales)}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-neutral-400">
                <span>Afrimoney (Africell) SL</span>
                <Radio className="w-4 h-4 text-purple-400" />
              </div>
              <div className="my-2">
                <div className="text-xl font-black text-purple-400 font-mono">
                  {systemSettings.afrimoneyMerchantCode}
                </div>
                <div className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  USSD Dial: *161*1*...# Live
                </div>
              </div>
              <div className="text-[11px] text-neutral-400">
                Total Today: {formatCurrencySLE(afrimoneySales)}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-neutral-400">
                <span>Master Security PIN</span>
                <Key className="w-4 h-4 text-amber-400" />
              </div>
              <div className="my-2">
                <div className="text-xl font-black text-neutral-100 font-mono tracking-widest">
                  ••••
                </div>
                <div className="text-[11px] text-neutral-400">
                  Default PIN is 1234
                </div>
              </div>
              <button
                onClick={() => setAdminTab('financials')}
                className="text-xs text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1 mt-1"
              >
                Change Admin PIN &rarr;
              </button>
            </div>
          </div>

          {/* Quick Management Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Quick Menu Manager Card */}
            <div className="p-5 rounded-2xl bg-neutral-900/90 border border-neutral-800 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-neutral-100 flex items-center gap-2">
                    <Package className="w-5 h-5 text-amber-400" />
                    Menu & Catalog Items
                  </h3>
                  <span className="text-xs font-mono text-neutral-400">{menuItems.length} Products</span>
                </div>
                <p className="text-xs text-neutral-400 mt-2">
                  Update cocktail recipes, bottle service prices, kitchen grill specials, and room rates instantly on POS screens.
                </p>
              </div>
              <button
                id="btn-goto-menu"
                onClick={() => setAdminTab('menu')}
                className="w-full py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold transition-colors text-center"
              >
                Manage Menu Catalog & Prices
              </button>
            </div>

            {/* Quick Spots Manager Card */}
            <div className="p-5 rounded-2xl bg-neutral-900/90 border border-neutral-800 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-neutral-100 flex items-center gap-2">
                    <LayoutGrid className="w-5 h-5 text-amber-400" />
                    Floor & Guest House Rooms
                  </h3>
                  <span className="text-xs font-mono text-neutral-400">{spots.length} Spaces</span>
                </div>
                <p className="text-xs text-neutral-400 mt-2">
                  Configure VIP booths, rooftop terrace seating, main bar stools, and overnight luxury guest suites.
                </p>
              </div>
              <button
                id="btn-goto-spots"
                onClick={() => setAdminTab('spots')}
                className="w-full py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold transition-colors text-center"
              >
                Configure Floor Architecture
              </button>
            </div>

            {/* Quick Staff Manager Card */}
            <div className="p-5 rounded-2xl bg-neutral-900/90 border border-neutral-800 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-neutral-100 flex items-center gap-2">
                    <Users className="w-5 h-5 text-amber-400" />
                    Staff & Access Control
                  </h3>
                  <span className="text-xs font-mono text-neutral-400">{staff.length} Active Staff</span>
                </div>
                <p className="text-xs text-neutral-400 mt-2">
                  Assign managerial authorizations, server terminals, cashier access keys, and track employee sales performance.
                </p>
              </div>
              <button
                id="btn-goto-staff"
                onClick={() => setAdminTab('staff')}
                className="w-full py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold transition-colors text-center"
              >
                Manage Staff Roster & PINs
              </button>
            </div>
          </div>

          {/* Recent Administrative Audit Activity */}
          <div className="p-5 rounded-2xl bg-neutral-900 border border-neutral-800">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-neutral-100 flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" />
                Live System Audit Trail (Last 5 Events)
              </h3>
              <button
                onClick={() => setAdminTab('audit')}
                className="text-xs text-amber-400 hover:text-amber-300 font-semibold"
              >
                View Full Audit Logs &rarr;
              </button>
            </div>

            <div className="space-y-2">
              {auditLogs.slice(0, 5).map(log => (
                <div key={log.id} className="p-3 rounded-xl bg-neutral-950/70 border border-neutral-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-neutral-800 text-amber-400 font-mono uppercase">
                      {log.category}
                    </span>
                    <span className="font-semibold text-neutral-200">{log.action}</span>
                    <span className="text-neutral-400 hidden md:inline">— {log.details}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-neutral-500 whitespace-nowrap">
                    <span>{log.actor} ({log.role})</span>
                    <span className="font-mono">{log.timestamp.split(' ')[1] || log.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. MENU & CATALOG MANAGEMENT TAB */}
      {/* ========================================================================= */}
      {adminTab === 'menu' && (
        <div className="space-y-5">
          {/* Header toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-neutral-900 p-4 rounded-2xl border border-neutral-800">
            <div className="flex items-center gap-2 flex-1 max-w-md">
              <div className="relative w-full">
                <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search dishes, drinks, cocktails, rooms..."
                  value={menuSearch}
                  onChange={e => setMenuSearch(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-neutral-200 focus:outline-none focus:border-amber-500"
                />
              </div>
              <select
                value={selectedMenuCat}
                onChange={e => setSelectedMenuCat(e.target.value)}
                className="bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-1.5 text-xs text-neutral-200 focus:outline-none focus:border-amber-500"
              >
                <option value="all">All Categories</option>
                <option value="cocktails">Cocktails</option>
                <option value="beers_ciders">Beers & Ciders</option>
                <option value="spirits_bottles">Spirits & Bottles</option>
                <option value="kitchen_grill">Kitchen & Grill</option>
                <option value="shisha_lounge">Shisha Lounge</option>
                <option value="guest_rooms">Guest House Rooms</option>
                <option value="soft_beverages">Soft Drinks</option>
              </select>
            </div>

            <button
              id="btn-add-new-menu-item"
              onClick={() => {
                setEditingMenuItem(null);
                setMenuFormData({
                  name: '',
                  category: 'cocktails',
                  description: '',
                  priceSLE: 100,
                  priceUSD: 4.44,
                  stock: 50,
                  badge: '',
                  isPopular: false,
                  isKitchenSpecial: false,
                });
                setIsAddMenuOpen(true);
              }}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-bold flex items-center gap-1.5 transition-colors shadow-md shadow-amber-500/20"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Menu Item</span>
            </button>
          </div>

          {/* Add / Edit Menu Item Modal */}
          {(isAddMenuOpen || editingMenuItem) && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
              <div className="bg-neutral-900 border border-amber-500/40 rounded-2xl p-6 w-full max-w-lg shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-neutral-100 flex items-center gap-2">
                    <Package className="w-5 h-5 text-amber-400" />
                    {editingMenuItem ? 'Edit Menu Item & Price' : 'Add New Item to Menu'}
                  </h3>
                  <button
                    onClick={() => {
                      setIsAddMenuOpen(false);
                      setEditingMenuItem(null);
                    }}
                    className="text-neutral-400 hover:text-neutral-200"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleSaveMenuItem} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-neutral-300 font-semibold mb-1">Item / Drink / Dish Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Hennessy VSOP Bottle, Lewabu Pepper Soup..."
                      value={menuFormData.name}
                      onChange={e => setMenuFormData({ ...menuFormData, name: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-neutral-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-neutral-300 font-semibold mb-1">Category *</label>
                      <select
                        value={menuFormData.category}
                        onChange={e => setMenuFormData({ ...menuFormData, category: e.target.value as MenuCategory })}
                        className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-neutral-100 focus:outline-none focus:border-amber-500"
                      >
                        <option value="cocktails">Cocktails</option>
                        <option value="beers_ciders">Beers & Ciders</option>
                        <option value="spirits_bottles">Spirits & Bottles</option>
                        <option value="kitchen_grill">Kitchen & Grill</option>
                        <option value="shisha_lounge">Shisha Lounge</option>
                        <option value="guest_rooms">Guest House Rooms</option>
                        <option value="soft_beverages">Soft Drinks</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-neutral-300 font-semibold mb-1">Price in NLe (SLE) *</label>
                      <input
                        type="number"
                        required
                        min="1"
                        value={menuFormData.priceSLE}
                        onChange={e => {
                          const val = Number(e.target.value);
                          setMenuFormData({
                            ...menuFormData,
                            priceSLE: val,
                            priceUSD: Number((val / systemSettings.usdRate).toFixed(2)),
                          });
                        }}
                        className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-neutral-100 font-mono font-bold focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-neutral-300 font-semibold mb-1">USD Equivalent ($)</label>
                      <input
                        type="number"
                        step="0.01"
                        readOnly
                        value={menuFormData.priceUSD}
                        className="w-full bg-neutral-950/60 border border-neutral-800 rounded-xl px-3 py-2 text-amber-400 font-mono font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-neutral-300 font-semibold mb-1">Opening Stock / Par Level</label>
                      <input
                        type="number"
                        min="0"
                        value={menuFormData.stock}
                        onChange={e => setMenuFormData({ ...menuFormData, stock: Number(e.target.value) })}
                        className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-neutral-100 font-mono focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-neutral-300 font-semibold mb-1">Description / Recipe / Room Inclusions</label>
                    <textarea
                      rows={2}
                      placeholder="Brief recipe details, garnishes, or room amenities..."
                      value={menuFormData.description}
                      onChange={e => setMenuFormData({ ...menuFormData, description: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-neutral-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-neutral-300 font-semibold mb-1">Special Badge (Optional)</label>
                      <input
                        type="text"
                        placeholder="e.g. Signature, VIP, Bestseller"
                        value={menuFormData.badge}
                        onChange={e => setMenuFormData({ ...menuFormData, badge: e.target.value })}
                        className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-neutral-100 focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div className="flex items-center gap-4 pt-5">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={menuFormData.isPopular}
                          onChange={e => setMenuFormData({ ...menuFormData, isPopular: e.target.checked })}
                          className="rounded border-neutral-700 text-amber-500 focus:ring-amber-500"
                        />
                        <span className="text-neutral-300">Popular</span>
                      </label>

                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={menuFormData.isKitchenSpecial}
                          onChange={e => setMenuFormData({ ...menuFormData, isKitchenSpecial: e.target.checked })}
                          className="rounded border-neutral-700 text-amber-500 focus:ring-amber-500"
                        />
                        <span className="text-neutral-300">Chef Special</span>
                      </label>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-3 border-t border-neutral-800">
                    <button
                      type="button"
                      onClick={() => {
                        setIsAddMenuOpen(false);
                        setEditingMenuItem(null);
                      }}
                      className="flex-1 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-semibold"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold shadow-md shadow-amber-500/20"
                    >
                      {editingMenuItem ? 'Save Price Changes' : 'Add Item to Menu'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Menu Items Table */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-neutral-950/80 text-neutral-400 uppercase text-[10px] font-bold border-b border-neutral-800">
                  <tr>
                    <th className="p-3.5">Item Name</th>
                    <th className="p-3.5">Category</th>
                    <th className="p-3.5">Price (SLE)</th>
                    <th className="p-3.5">Price (USD)</th>
                    <th className="p-3.5">Stock</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800/60">
                  {filteredMenuItems.map(item => (
                    <tr key={item.id} className="hover:bg-neutral-800/40 transition-colors">
                      <td className="p-3.5 font-medium text-neutral-200">
                        <div className="flex items-center gap-2">
                          <span className="text-base">{item.image || '🍽️'}</span>
                          <div>
                            <div className="font-bold text-neutral-100 flex items-center gap-1.5">
                              {item.name}
                              {item.badge && (
                                <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                                  {item.badge}
                                </span>
                              )}
                            </div>
                            <div className="text-[10px] text-neutral-400 truncate max-w-xs">{item.description}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-3.5 text-neutral-400 capitalize">
                        {item.category.replace('_', ' ')}
                      </td>
                      <td className="p-3.5 font-mono font-bold text-amber-400">
                        {formatCurrencySLE(item.priceSLE)}
                      </td>
                      <td className="p-3.5 font-mono text-neutral-400">
                        ${item.priceUSD.toFixed(2)}
                      </td>
                      <td className="p-3.5 font-mono text-neutral-300">
                        {item.stock} units
                      </td>
                      <td className="p-3.5">
                        <button
                          onClick={() => toggleMenuItemAvailability(item.id)}
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold border transition-colors ${
                            item.isAvailable !== false
                              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                              : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                          }`}
                        >
                          {item.isAvailable !== false ? 'In Stock' : 'Out of Stock'}
                        </button>
                      </td>
                      <td className="p-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => {
                              setEditingMenuItem(item);
                              setMenuFormData({
                                name: item.name,
                                category: item.category,
                                description: item.description || '',
                                priceSLE: item.priceSLE,
                                priceUSD: item.priceUSD,
                                stock: item.stock,
                                badge: item.badge || '',
                                isPopular: !!item.isPopular,
                                isKitchenSpecial: !!item.isKitchenSpecial,
                              });
                            }}
                            title="Edit Item Details & Price"
                            className="p-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-amber-400 transition-colors"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              if (window.confirm(`Delete menu item "${item.name}"?`)) {
                                deleteMenuItem(item.id);
                              }
                            }}
                            title="Delete Item"
                            className="p-1.5 rounded-lg bg-neutral-800 hover:bg-rose-900/40 text-neutral-400 hover:text-rose-400 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. FLOOR & GUEST ROOM ARCHITECTURE TAB */}
      {/* ========================================================================= */}
      {adminTab === 'spots' && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-neutral-900 p-4 rounded-2xl border border-neutral-800">
            <div>
              <h3 className="text-sm font-bold text-neutral-100">Floor & Room Infrastructure</h3>
              <p className="text-xs text-neutral-400">Add or manage VIP booths, table configurations, rooftop terrace pavilions, and guest house suites.</p>
            </div>

            <button
              id="btn-add-new-spot"
              onClick={() => {
                setEditingSpot(null);
                setSpotFormData({
                  name: '',
                  code: '',
                  area: 'vip_lounge',
                  type: 'table',
                  capacity: 4,
                  pricePerNightSLE: 0,
                  amenities: 'AC, DSTV, VIP Plush Sofa',
                });
                setIsAddSpotOpen(true);
              }}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-bold flex items-center gap-1.5 transition-colors shadow-md shadow-amber-500/20"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Table or Room</span>
            </button>
          </div>

          {/* Add / Edit Spot Modal */}
          {(isAddSpotOpen || editingSpot) && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
              <div className="bg-neutral-900 border border-amber-500/40 rounded-2xl p-6 w-full max-w-lg shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-neutral-100 flex items-center gap-2">
                    <LayoutGrid className="w-5 h-5 text-amber-400" />
                    {editingSpot ? 'Edit Floor Space / Room' : 'Add New Floor Space / Suite'}
                  </h3>
                  <button
                    onClick={() => {
                      setIsAddSpotOpen(false);
                      setEditingSpot(null);
                    }}
                    className="text-neutral-400 hover:text-neutral-200"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleSaveSpot} className="space-y-4 text-xs">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-neutral-300 font-semibold mb-1">Space Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. VIP Booth 7, Guest Suite 104"
                        value={spotFormData.name}
                        onChange={e => setSpotFormData({ ...spotFormData, name: e.target.value })}
                        className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-neutral-100 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block text-neutral-300 font-semibold mb-1">Short Code *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. VIP-07, RM-104"
                        value={spotFormData.code}
                        onChange={e => setSpotFormData({ ...spotFormData, code: e.target.value })}
                        className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-neutral-100 font-mono focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-neutral-300 font-semibold mb-1">Area Location *</label>
                      <select
                        value={spotFormData.area}
                        onChange={e => setSpotFormData({ ...spotFormData, area: e.target.value as SpotArea })}
                        className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-neutral-100 focus:outline-none focus:border-amber-500"
                      >
                        <option value="vip_lounge">VIP Lounge</option>
                        <option value="rooftop_terrace">Rooftop Terrace</option>
                        <option value="main_bar">Main Bar</option>
                        <option value="garden_pavilion">Garden Pavilion</option>
                        <option value="guest_suite">Guest House Suite</option>
                        <option value="poolside_cabana">Poolside Cabana</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-neutral-300 font-semibold mb-1">Space Type *</label>
                      <select
                        value={spotFormData.type}
                        onChange={e => setSpotFormData({ ...spotFormData, type: e.target.value as any })}
                        className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-neutral-100 focus:outline-none focus:border-amber-500"
                      >
                        <option value="table">Lounge Table</option>
                        <option value="room">Guest Suite</option>
                        <option value="bar_seat">Bar Seat</option>
                        <option value="cabana">Cabana / Gazebo</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-neutral-300 font-semibold mb-1">Capacity (Persons)</label>
                      <input
                        type="number"
                        min="1"
                        value={spotFormData.capacity}
                        onChange={e => setSpotFormData({ ...spotFormData, capacity: Number(e.target.value) })}
                        className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-neutral-100 font-mono focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-neutral-300 font-semibold mb-1">Amenities (Comma-separated)</label>
                    <input
                      type="text"
                      placeholder="e.g. AC, DSTV, King Bed, Ensuite Bath, USB Charge"
                      value={spotFormData.amenities}
                      onChange={e => setSpotFormData({ ...spotFormData, amenities: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-neutral-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="flex gap-2 pt-3 border-t border-neutral-800">
                    <button
                      type="button"
                      onClick={() => {
                        setIsAddSpotOpen(false);
                        setEditingSpot(null);
                      }}
                      className="flex-1 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-semibold"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold shadow-md shadow-amber-500/20"
                    >
                      {editingSpot ? 'Save Space Updates' : 'Add Space to System'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Spots Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {spots.map(spot => (
              <div key={spot.id} className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex flex-col justify-between space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-neutral-800 text-amber-400">
                      {spot.code}
                    </span>
                    <h4 className="text-sm font-bold text-neutral-100 mt-1">{spot.name}</h4>
                    <div className="text-[11px] text-neutral-400 capitalize">
                      {spot.area.replace('_', ' ')} • Max {spot.capacity} Guests
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                    spot.status === 'occupied' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' :
                    spot.status === 'maintenance' ? 'bg-red-500/20 text-red-300 border-red-500/40' :
                    'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  }`}>
                    {spot.status.toUpperCase()}
                  </span>
                </div>

                {spot.amenities && (
                  <div className="flex flex-wrap gap-1">
                    {spot.amenities.map((a, i) => (
                      <span key={i} className="text-[9px] px-1.5 py-0.5 rounded bg-neutral-950 text-neutral-400 border border-neutral-800">
                        {a}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between pt-2 border-t border-neutral-800/80">
                  <button
                    onClick={() => toggleSpotMaintenance(spot.id)}
                    className="text-[11px] font-semibold text-neutral-400 hover:text-amber-300 transition-colors"
                  >
                    {spot.status === 'maintenance' ? 'Reopen Space' : 'Mark Out of Order'}
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => {
                        setEditingSpot(spot);
                        setSpotFormData({
                          name: spot.name,
                          code: spot.code,
                          area: spot.area,
                          type: spot.type,
                          capacity: spot.capacity,
                          pricePerNightSLE: spot.pricePerNightSLE || 0,
                          amenities: spot.amenities?.join(', ') || '',
                        });
                      }}
                      className="p-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-amber-400 transition-colors"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm(`Delete spot "${spot.name}"?`)) {
                          deleteSpot(spot.id);
                        }
                      }}
                      className="p-1.5 rounded-lg bg-neutral-800 hover:bg-rose-900/40 text-neutral-400 hover:text-rose-400 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. STAFF & ACCESS CONTROL TAB */}
      {/* ========================================================================= */}
      {adminTab === 'staff' && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-neutral-900 p-4 rounded-2xl border border-neutral-800">
            <div>
              <h3 className="text-sm font-bold text-neutral-100">Staff Authorization & Roster</h3>
              <p className="text-xs text-neutral-400">Manage cashier credentials, supervisor keys, server profiles, and logged commissions.</p>
            </div>

            <button
              id="btn-add-new-staff"
              onClick={() => {
                setEditingStaff(null);
                setStaffFormData({
                  name: '',
                  role: 'Senior Server',
                  phone: '+232 76 ',
                  avatarColor: 'bg-amber-600',
                  pin: '1111',
                });
                setIsAddStaffOpen(true);
              }}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-bold flex items-center gap-1.5 transition-colors shadow-md shadow-amber-500/20"
            >
              <Plus className="w-4 h-4" />
              <span>Enroll New Staff Member</span>
            </button>
          </div>

          {/* Add / Edit Staff Modal */}
          {(isAddStaffOpen || editingStaff) && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
              <div className="bg-neutral-900 border border-amber-500/40 rounded-2xl p-6 w-full max-w-md shadow-2xl space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-neutral-100 flex items-center gap-2">
                    <Users className="w-5 h-5 text-amber-400" />
                    {editingStaff ? 'Edit Staff Profile & Role' : 'Enroll New Employee'}
                  </h3>
                  <button
                    onClick={() => {
                      setIsAddStaffOpen(false);
                      setEditingStaff(null);
                    }}
                    className="text-neutral-400 hover:text-neutral-200"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleSaveStaff} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-neutral-300 font-semibold mb-1">Full Employee Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alhaji Mansaray"
                      value={staffFormData.name}
                      onChange={e => setStaffFormData({ ...staffFormData, name: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-neutral-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-neutral-300 font-semibold mb-1">Designation / Role *</label>
                      <select
                        value={staffFormData.role}
                        onChange={e => setStaffFormData({ ...staffFormData, role: e.target.value as any })}
                        className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-neutral-100 focus:outline-none focus:border-amber-500"
                      >
                        <option value="Administrator">Administrator / Proprietor</option>
                        <option value="General Manager">General Manager</option>
                        <option value="Floor Captain">Floor Captain</option>
                        <option value="Head Bartender">Head Bartender</option>
                        <option value="Senior Server">Senior Server</option>
                        <option value="Cashier & Night Auditor">Cashier & Night Auditor</option>
                        <option value="Front Desk Concierge">Front Desk Concierge</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-neutral-300 font-semibold mb-1">Phone Number (SL) *</label>
                      <input
                        type="text"
                        required
                        placeholder="+232 76 646 324"
                        value={staffFormData.phone}
                        onChange={e => setStaffFormData({ ...staffFormData, phone: e.target.value })}
                        className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-neutral-100 font-mono focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-neutral-300 font-semibold mb-1">Employee PIN (For POS Shift Login)</label>
                    <input
                      type="password"
                      maxLength={6}
                      placeholder="e.g. 1111"
                      value={staffFormData.pin}
                      onChange={e => setStaffFormData({ ...staffFormData, pin: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-neutral-100 font-mono focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="flex gap-2 pt-3 border-t border-neutral-800">
                    <button
                      type="button"
                      onClick={() => {
                        setIsAddStaffOpen(false);
                        setEditingStaff(null);
                      }}
                      className="flex-1 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-semibold"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold shadow-md shadow-amber-500/20"
                    >
                      {editingStaff ? 'Update Employee' : 'Enroll Employee'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Staff List Table */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-neutral-950/80 text-neutral-400 uppercase text-[10px] font-bold border-b border-neutral-800">
                  <tr>
                    <th className="p-3.5">Staff Member</th>
                    <th className="p-3.5">Designation</th>
                    <th className="p-3.5">Phone (SL)</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5">Logged Sales</th>
                    <th className="p-3.5">Orders Handled</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800/60">
                  {staff.map(member => (
                    <tr key={member.id} className="hover:bg-neutral-800/40 transition-colors">
                      <td className="p-3.5 font-medium text-neutral-200">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full ${member.avatarColor || 'bg-amber-600'} flex items-center justify-center font-bold text-neutral-950 text-xs`}>
                            {member.name.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <div className="font-bold text-neutral-100">{member.name}</div>
                            <div className="text-[10px] text-neutral-400 font-mono">ID: {member.id}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-3.5">
                        <span className="px-2 py-0.5 rounded bg-neutral-800 text-amber-300 font-semibold text-[11px]">
                          {member.role}
                        </span>
                      </td>
                      <td className="p-3.5 font-mono text-neutral-300">{member.phone}</td>
                      <td className="p-3.5">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                          member.status === 'on_shift' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' :
                          'bg-neutral-800 text-neutral-400 border-neutral-700'
                        }`}>
                          {member.status === 'on_shift' ? 'On Shift' : 'Off Shift'}
                        </span>
                      </td>
                      <td className="p-3.5 font-mono font-bold text-emerald-400">
                        {formatCurrencySLE(member.salesLoggedSLE)}
                      </td>
                      <td className="p-3.5 font-mono text-neutral-300">{member.ordersHandled} orders</td>
                      <td className="p-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => {
                              setEditingStaff(member);
                              setStaffFormData({
                                name: member.name,
                                role: member.role,
                                phone: member.phone,
                                avatarColor: member.avatarColor || 'bg-amber-600',
                                pin: member.pin || '1111',
                              });
                            }}
                            className="p-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-amber-400 transition-colors"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              if (window.confirm(`Remove staff record for "${member.name}"?`)) {
                                deleteStaffMember(member.id);
                              }
                            }}
                            className="p-1.5 rounded-lg bg-neutral-800 hover:bg-rose-900/40 text-neutral-400 hover:text-rose-400 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. GATEWAYS, FINANCIALS & SYSTEM CONFIGURATION TAB */}
      {/* ========================================================================= */}
      {adminTab === 'financials' && (
        <form onSubmit={handleSaveSettings} className="space-y-6">
          {settingsSavedMessage && (
            <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>{settingsSavedMessage}</span>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Payment Gateway Configurations */}
            <div className="p-5 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-4">
              <h3 className="text-sm font-bold text-neutral-100 flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-amber-400" />
                Sierra Leone Mobile Payment Gateways
              </h3>

              <div>
                <label className="block text-xs text-neutral-300 font-semibold mb-1">
                  Orange Money SL Merchant Shortcode
                </label>
                <input
                  type="text"
                  value={settingsForm.orangeMerchantCode}
                  onChange={e => setSettingsForm({ ...settingsForm, orangeMerchantCode: e.target.value })}
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-xs text-amber-400 font-mono font-bold focus:outline-none focus:border-amber-500"
                />
                <p className="text-[10px] text-neutral-500 mt-1">Direct USSD Prefix: *144*2*{settingsForm.orangeMerchantCode.replace(/\D/g, '')}*Amount#</p>
              </div>

              <div>
                <label className="block text-xs text-neutral-300 font-semibold mb-1">
                  Afrimoney (Africell SL) Merchant Code
                </label>
                <input
                  type="text"
                  value={settingsForm.afrimoneyMerchantCode}
                  onChange={e => setSettingsForm({ ...settingsForm, afrimoneyMerchantCode: e.target.value })}
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-xs text-purple-400 font-mono font-bold focus:outline-none focus:border-amber-500"
                />
                <p className="text-[10px] text-neutral-500 mt-1">Direct USSD Prefix: *161*1*{settingsForm.afrimoneyMerchantCode.replace(/\D/g, '')}*Amount#</p>
              </div>

              <div className="pt-2 border-t border-neutral-800 space-y-3">
                <h4 className="text-xs font-semibold text-neutral-200">Rokel Commercial Bank Settlement</h4>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="text-[10px] text-neutral-400 block mb-1">Account Number</label>
                    <input
                      type="text"
                      value={settingsForm.bankAccountNumber}
                      onChange={e => setSettingsForm({ ...settingsForm, bankAccountNumber: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-1.5 text-xs text-neutral-200 font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-neutral-400 block mb-1">Account Name</label>
                    <input
                      type="text"
                      value={settingsForm.bankAccountName}
                      onChange={e => setSettingsForm({ ...settingsForm, bankAccountName: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-1.5 text-xs text-neutral-200"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Currency & Tax Rates */}
            <div className="p-5 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-4">
              <h3 className="text-sm font-bold text-neutral-100 flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-emerald-400" />
                Exchange Parity & Surcharges
              </h3>

              <div>
                <label className="block text-xs text-neutral-300 font-semibold mb-1">
                  Exchange Rate: 1 USD to New Leones (NLe / SLE)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    value={settingsForm.usdRate}
                    onChange={e => setSettingsForm({ ...settingsForm, usdRate: Number(e.target.value) })}
                    className="w-36 bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-xs text-emerald-300 font-mono font-bold focus:outline-none focus:border-amber-500"
                  />
                  <span className="text-xs text-neutral-400">NLe per 1 US Dollar</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800">
                  <label className="flex items-center gap-2 cursor-pointer mb-2">
                    <input
                      type="checkbox"
                      checked={settingsForm.enableServiceCharge}
                      onChange={e => setSettingsForm({ ...settingsForm, enableServiceCharge: e.target.checked })}
                      className="rounded border-neutral-700 text-amber-500 focus:ring-amber-500"
                    />
                    <span className="text-xs font-semibold text-neutral-200">5% Service Charge</span>
                  </label>
                  <p className="text-[10px] text-neutral-400">Applied automatically to lounge & guest room bills.</p>
                </div>

                <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800">
                  <label className="flex items-center gap-2 cursor-pointer mb-2">
                    <input
                      type="checkbox"
                      checked={settingsForm.enableGstTax}
                      onChange={e => setSettingsForm({ ...settingsForm, enableGstTax: e.target.checked })}
                      className="rounded border-neutral-700 text-amber-500 focus:ring-amber-500"
                    />
                    <span className="text-xs font-semibold text-neutral-200">15% GST Tax</span>
                  </label>
                  <p className="text-[10px] text-neutral-400">NRA Sierra Leone Goods & Services Tax.</p>
                </div>
              </div>

              <div className="pt-2 border-t border-neutral-800">
                <label className="block text-xs text-neutral-300 font-semibold mb-1">
                  Master Administrator PIN
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="password"
                    maxLength={8}
                    value={settingsForm.adminPin}
                    onChange={e => setSettingsForm({ ...settingsForm, adminPin: e.target.value })}
                    className="w-36 bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-xs text-amber-300 font-mono tracking-widest focus:outline-none focus:border-amber-500"
                  />
                  <span className="text-[10px] text-neutral-400">Required to unlock control center</span>
                </div>
              </div>
            </div>

            {/* Business Contact & Receipt Info */}
            <div className="p-5 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-4 lg:col-span-2">
              <h3 className="text-sm font-bold text-neutral-100 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-amber-400" />
                Hospitality Brand, Location & Customer Receipt Text
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="block text-neutral-300 font-semibold mb-1">Establishment Name</label>
                  <input
                    type="text"
                    value={settingsForm.loungeName}
                    onChange={e => setSettingsForm({ ...settingsForm, loungeName: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-neutral-200"
                  />
                </div>

                <div>
                  <label className="block text-neutral-300 font-semibold mb-1">Physical Address (Bo)</label>
                  <input
                    type="text"
                    value={settingsForm.address}
                    onChange={e => setSettingsForm({ ...settingsForm, address: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-neutral-200"
                  />
                </div>

                <div>
                  <label className="block text-neutral-300 font-semibold mb-1">Primary Hotline</label>
                  <input
                    type="text"
                    value={settingsForm.primaryPhone}
                    onChange={e => setSettingsForm({ ...settingsForm, primaryPhone: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-neutral-200 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-neutral-300 font-semibold mb-1">Guest Wi-Fi Password</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={settingsForm.wifiPassword}
                      onChange={e => setSettingsForm({ ...settingsForm, wifiPassword: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-neutral-200 font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-neutral-300 font-semibold mb-1">Receipt Footer Note</label>
                  <input
                    type="text"
                    value={settingsForm.receiptFooterMessage}
                    onChange={e => setSettingsForm({ ...settingsForm, receiptFooterMessage: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-neutral-200"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-3">
                <button
                  type="submit"
                  id="btn-save-settings"
                  className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-bold flex items-center gap-2 transition-colors shadow-lg shadow-amber-500/20"
                >
                  <Save className="w-4 h-4" />
                  <span>Save All Settings</span>
                </button>
              </div>
            </div>
          </div>
        </form>
      )}

      {/* ========================================================================= */}
      {/* 6. SECURITY & AUDIT TRAIL TAB */}
      {/* ========================================================================= */}
      {adminTab === 'audit' && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-neutral-900 p-4 rounded-2xl border border-neutral-800">
            <div className="flex items-center gap-2">
              <span className="text-xs text-neutral-400">Filter category:</span>
              <select
                value={auditFilter}
                onChange={e => setAuditFilter(e.target.value)}
                className="bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-1.5 text-xs text-neutral-200 focus:outline-none focus:border-amber-500"
              >
                <option value="all">All Events</option>
                <option value="finance">Payments & Drawer</option>
                <option value="menu">Menu & Prices</option>
                <option value="spots">Floors & Spaces</option>
                <option value="staff">Staff Roster</option>
                <option value="security">Security & Logins</option>
                <option value="order">Orders & Tables</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={clearAuditLogs}
                className="px-3 py-1.5 rounded-xl bg-neutral-800 hover:bg-rose-900/30 text-neutral-300 hover:text-rose-300 border border-neutral-700 text-xs font-semibold transition-colors"
              >
                Clear Audit Trail
              </button>
            </div>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-neutral-950/80 text-neutral-400 uppercase text-[10px] font-bold border-b border-neutral-800">
                  <tr>
                    <th className="p-3.5">Timestamp</th>
                    <th className="p-3.5">Category</th>
                    <th className="p-3.5">Action Executed</th>
                    <th className="p-3.5">Details & Payload</th>
                    <th className="p-3.5">Actor</th>
                    <th className="p-3.5 text-right">Role</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800/60 font-mono">
                  {filteredAuditLogs.map(log => (
                    <tr key={log.id} className="hover:bg-neutral-800/40 transition-colors">
                      <td className="p-3.5 text-neutral-400 whitespace-nowrap">{log.timestamp}</td>
                      <td className="p-3.5">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-neutral-800 text-amber-400 uppercase">
                          {log.category}
                        </span>
                      </td>
                      <td className="p-3.5 font-sans font-semibold text-neutral-200">{log.action}</td>
                      <td className="p-3.5 font-sans text-neutral-300 max-w-md">{log.details}</td>
                      <td className="p-3.5 font-sans text-neutral-400">{log.actor}</td>
                      <td className="p-3.5 text-right font-sans text-amber-400/90">{log.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* END OF DAY Z-REPORT MODAL */}
      {/* ========================================================================= */}
      {isZReportOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-neutral-900 border border-amber-500/40 rounded-2xl p-6 w-full max-w-lg shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div className="flex items-center gap-2 text-amber-400">
                <Receipt className="w-6 h-6" />
                <h3 className="text-base font-bold text-neutral-100">End-of-Day Z-Report (Audit)</h3>
              </div>
              <button
                onClick={() => setIsZReportOpen(false)}
                className="text-neutral-400 hover:text-neutral-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 bg-neutral-950 rounded-xl border border-neutral-800 font-mono text-xs space-y-3 text-neutral-300">
              <div className="text-center pb-2 border-b border-neutral-800">
                <div className="font-bold text-neutral-100 text-sm">{systemSettings.loungeName}</div>
                <div className="text-[10px] text-neutral-400">{systemSettings.address}, {systemSettings.city}</div>
                <div className="text-[10px] text-amber-400">OFFICIAL DAILY Z-CLOSING REPORT</div>
                <div className="text-[10px] text-neutral-500 mt-1">Generated: {new Date().toLocaleString()}</div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <span>TOTAL GROSS REVENUE:</span>
                  <span className="font-bold text-emerald-400">{formatCurrencySLE(totalSalesSLE)}</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>TOTAL TRANSACTIONS:</span>
                  <span>{transactions.length} receipts</span>
                </div>
              </div>

              <div className="pt-2 border-t border-neutral-800/80 space-y-1">
                <div className="text-[11px] font-bold text-neutral-200">PAYMENT METHOD BREAKDOWN:</div>
                <div className="flex justify-between">
                  <span>• Orange Money SL:</span>
                  <span>{formatCurrencySLE(orangeMoneySales)}</span>
                </div>
                <div className="flex justify-between">
                  <span>• Afrimoney (Africell):</span>
                  <span>{formatCurrencySLE(afrimoneySales)}</span>
                </div>
                <div className="flex justify-between">
                  <span>• Cash in Drawer:</span>
                  <span>{formatCurrencySLE(cashSales)}</span>
                </div>
                <div className="flex justify-between">
                  <span>• Visa/Mastercard:</span>
                  <span>{formatCurrencySLE(cardSales)}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-neutral-800/80 text-[10px] text-neutral-500 text-center">
                Signed: {currentAdminName} ({currentAdminRole})
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  window.print();
                }}
                className="flex-1 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-md"
              >
                <Printer className="w-4 h-4" />
                <span>Print Official Z-Slip</span>
              </button>
              <button
                onClick={() => setIsZReportOpen(false)}
                className="px-4 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-semibold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
