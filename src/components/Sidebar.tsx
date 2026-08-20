import React, { useState } from 'react';
import { 
  LayoutGrid, 
  ShoppingCart, 
  CreditCard, 
  CalendarDays, 
  Package, 
  BarChart3, 
  Users, 
  ShieldCheck, 
  Sparkles, 
  Volume2, 
  VolumeX, 
  DollarSign, 
  RotateCcw, 
  Zap, 
  Smartphone,
  CheckCircle2,
  Lock,
  Unlock,
  Building2,
  X,
  Menu,
  KeyRound,
  FileSpreadsheet
} from 'lucide-react';
import { useLounge } from '../context/LoungeContext';
import { AppTab } from '../context/LoungeContext';
import { AdminRole } from '../types';

export const Sidebar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    spots,
    inventory,
    reservations,
    currency,
    setCurrency,
    soundEnabled,
    setSoundEnabled,
    isSidebarOpen,
    setIsSidebarOpen,
    isAdminAuthenticated,
    currentAdminRole,
    currentAdminName,
    authenticateAdmin,
    logoutAdmin,
    systemSettings,
    setIsAiDrawerOpen,
    simulateIncomingOrder,
    simulateQuickPayment,
    resetToDefaultData,
  } = useLounge();

  const [isPinModalOpen, setIsPinModalOpen] = useState<boolean>(false);
  const [enteredPin, setEnteredPin] = useState<string>('');
  const [selectedRole, setSelectedRole] = useState<AdminRole>('Super Admin');
  const [pinError, setPinError] = useState<string>('');

  const occupiedCount = spots.filter(s => s.status === 'occupied').length;
  const billRequestedCount = spots.filter(s => s.status === 'bill_requested').length;
  const lowStockCount = inventory.filter(i => i.currentStock <= i.minThreshold).length;
  const pendingReservationsCount = reservations.filter(r => r.status === 'confirmed').length;

  const handleAdminAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = authenticateAdmin(enteredPin, selectedRole, selectedRole === 'Super Admin' ? 'Madam Josephine (Proprietor)' : 'Duty Supervisor');
    if (success) {
      setIsPinModalOpen(false);
      setEnteredPin('');
      setPinError('');
      setActiveTab('admin');
    } else {
      setPinError('Invalid Admin PIN. Default is 1234');
    }
  };

  const navItems: {
    id: AppTab;
    label: string;
    icon: React.ReactNode;
    badge?: number | string;
    badgeColor?: string;
    category: 'operations' | 'analytics' | 'admin';
  }[] = [
    {
      id: 'floor',
      label: 'Floor & Room Map',
      icon: <LayoutGrid className="w-5 h-5" />,
      badge: occupiedCount > 0 ? `${occupiedCount} Live` : undefined,
      badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
      category: 'operations',
    },
    {
      id: 'pos',
      label: 'POS Terminal',
      icon: <ShoppingCart className="w-5 h-5" />,
      badge: billRequestedCount > 0 ? `${billRequestedCount} Bill` : undefined,
      badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
      category: 'operations',
    },
    {
      id: 'payments',
      label: 'Payment Hub',
      icon: <CreditCard className="w-5 h-5" />,
      badge: 'OM / AFM',
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
      category: 'operations',
    },
    {
      id: 'reservations',
      label: 'Reservations & Rooms',
      icon: <CalendarDays className="w-5 h-5" />,
      badge: pendingReservationsCount > 0 ? pendingReservationsCount : undefined,
      badgeColor: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
      category: 'operations',
    },
    {
      id: 'services',
      label: 'Amenities & Services',
      icon: <Sparkles className="w-5 h-5 text-amber-400" />,
      badge: '20+ Active',
      badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
      category: 'operations',
    },
    {
      id: 'inventory',
      label: 'Bar & Kitchen Stock',
      icon: <Package className="w-5 h-5" />,
      badge: lowStockCount > 0 ? `${lowStockCount} Low` : undefined,
      badgeColor: 'bg-red-500/20 text-red-300 border-red-500/40',
      category: 'operations',
    },
    {
      id: 'analytics',
      label: 'Revenue Analytics',
      icon: <BarChart3 className="w-5 h-5" />,
      category: 'analytics',
    },
    {
      id: 'staff',
      label: 'Staff & Cash Float',
      icon: <Users className="w-5 h-5" />,
      category: 'analytics',
    },
    {
      id: 'admin',
      label: 'Admin Control Center',
      icon: <ShieldCheck className="w-5 h-5 text-amber-400" />,
      badge: 'MASTER',
      badgeColor: 'bg-amber-500/30 text-amber-300 border-amber-400/50',
      category: 'admin',
    },
  ];

  return (
    <>
      {/* Mobile Overlay backdrop */}
      {isSidebarOpen && (
        <div 
          id="sidebar-mobile-backdrop"
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Main Left-Hand Sidebar Container */}
      <aside 
        id="system-left-sidebar"
        className={`fixed top-0 left-0 bottom-0 z-50 w-72 bg-neutral-950 border-r border-neutral-800 flex flex-col justify-between transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand & Identity Header */}
        <div className="p-4 border-b border-neutral-800/80 bg-gradient-to-b from-neutral-900 to-neutral-950">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 via-amber-500 to-yellow-400 flex items-center justify-center shadow-lg shadow-amber-500/20 text-neutral-950 font-black text-lg border border-amber-300/40">
                3A
              </div>
              <div>
                <h1 className="text-base font-bold text-neutral-100 tracking-tight flex items-center gap-1.5 leading-none">
                  {systemSettings.shortName || "My Tripple A's"}
                </h1>
                <p className="text-[11px] font-medium text-amber-400/90 tracking-wide mt-1 uppercase">
                  Lounge & Guest House
                </p>
                <div className="flex items-center gap-1 text-[10px] text-neutral-400 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>{systemSettings.city || "Bo, Sierra Leone"}</span>
                </div>
              </div>
            </div>

            {/* Close button on mobile */}
            <button
              id="close-sidebar-mobile-btn"
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden p-1.5 text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800 rounded-lg"
              title="Close Menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Administrator / User Status Card */}
          <div className="mt-3.5 p-2.5 rounded-lg bg-neutral-900/90 border border-neutral-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`w-2.5 h-2.5 rounded-full ${isAdminAuthenticated ? 'bg-amber-400 ring-2 ring-amber-400/20' : 'bg-neutral-500'}`} />
              <div className="leading-tight">
                <div className="text-[11px] font-semibold text-neutral-200 truncate max-w-[130px]">
                  {isAdminAuthenticated ? currentAdminName : 'Guest / Staff Mode'}
                </div>
                <div className="text-[10px] text-amber-400/80 font-mono">
                  {isAdminAuthenticated ? currentAdminRole : 'Limited Access'}
                </div>
              </div>
            </div>

            {isAdminAuthenticated ? (
              <button
                id="btn-admin-logout"
                onClick={() => {
                  logoutAdmin();
                }}
                title="Lock Administrative Access"
                className="p-1 text-neutral-400 hover:text-amber-300 hover:bg-neutral-800 rounded transition-colors"
              >
                <Lock className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                id="btn-admin-unlock"
                onClick={() => setIsPinModalOpen(true)}
                title="Unlock Admin Controls (Default PIN: 1234)"
                className="px-2 py-1 text-[10px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:bg-amber-500/30 rounded transition-colors flex items-center gap-1"
              >
                <Unlock className="w-3 h-3" />
                Unlock
              </button>
            )}
          </div>
        </div>

        {/* Navigation Menu List */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6 scrollbar-thin scrollbar-thumb-neutral-800">
          {/* Section: Operational Systems */}
          <div>
            <div className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-neutral-500">
              Operations & Floors
            </div>
            <nav className="space-y-1">
              {navItems
                .filter(item => item.category === 'operations')
                .map(item => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      id={`nav-item-${item.id}`}
                      onClick={() => {
                        setActiveTab(item.id);
                        setIsSidebarOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-medium text-sm transition-all duration-150 group ${
                        isActive
                          ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30 font-semibold shadow-sm'
                          : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`transition-transform duration-150 group-hover:scale-110 ${isActive ? 'text-amber-400' : 'text-neutral-400'}`}>
                          {item.icon}
                        </span>
                        <span>{item.label}</span>
                      </div>
                      {item.badge !== undefined && (
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold border ${item.badgeColor || 'bg-neutral-800 text-neutral-300 border-neutral-700'}`}>
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
            </nav>
          </div>

          {/* Section: Reports & Team */}
          <div>
            <div className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-neutral-500">
              Insights & Staff
            </div>
            <nav className="space-y-1">
              {navItems
                .filter(item => item.category === 'analytics')
                .map(item => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      id={`nav-item-${item.id}`}
                      onClick={() => {
                        setActiveTab(item.id);
                        setIsSidebarOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-medium text-sm transition-all duration-150 group ${
                        isActive
                          ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30 font-semibold shadow-sm'
                          : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`transition-transform duration-150 group-hover:scale-110 ${isActive ? 'text-amber-400' : 'text-neutral-400'}`}>
                          {item.icon}
                        </span>
                        <span>{item.label}</span>
                      </div>
                    </button>
                  );
                })}
            </nav>
          </div>

          {/* Section: Administrative Control */}
          <div>
            <div className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-amber-400/70 flex items-center justify-between">
              <span>Management & Control</span>
              <span className="text-[9px] px-1.5 py-0.2 bg-amber-400/10 text-amber-400 rounded">Admin</span>
            </div>
            <nav className="space-y-1">
              {navItems
                .filter(item => item.category === 'admin')
                .map(item => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      id={`nav-item-${item.id}`}
                      onClick={() => {
                        if (!isAdminAuthenticated) {
                          setIsPinModalOpen(true);
                        } else {
                          setActiveTab(item.id);
                          setIsSidebarOpen(false);
                        }
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-medium text-sm transition-all duration-150 group ${
                        isActive
                          ? 'bg-gradient-to-r from-amber-500/25 to-yellow-500/15 text-amber-200 border border-amber-400/40 font-semibold shadow-lg shadow-amber-950/40'
                          : 'text-neutral-300 hover:text-amber-200 hover:bg-neutral-900/90 border border-amber-500/20 bg-amber-950/10'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`transition-transform duration-150 group-hover:scale-110 ${isActive ? 'text-amber-300' : 'text-amber-400'}`}>
                          {item.icon}
                        </span>
                        <span className="font-semibold">{item.label}</span>
                      </div>
                      <span className="text-[9px] px-2 py-0.5 rounded-full font-bold bg-amber-500/30 text-amber-300 border border-amber-400/40">
                        {item.badge}
                      </span>
                    </button>
                  );
                })}
            </nav>
          </div>
        </div>

        {/* Bottom Utility & Tools Section */}
        <div className="p-3 border-t border-neutral-800/90 bg-neutral-950/90 space-y-2.5">
          {/* AI Copilot & Assistant Trigger */}
          <button
            id="btn-sidebar-ai-copilot"
            onClick={() => setIsAiDrawerOpen(true)}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-gradient-to-r from-amber-950/40 to-neutral-900 border border-amber-500/30 text-amber-300 text-xs font-semibold hover:border-amber-400/60 hover:bg-neutral-900 transition-all shadow-sm"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>AI Operations Copilot</span>
            </div>
            <span className="text-[10px] px-1.5 py-0.5 bg-amber-400/20 text-amber-300 rounded font-mono">
              Ask AI
            </span>
          </button>

          {/* Quick Simulation & Preferences Toolbar */}
          <div className="grid grid-cols-4 gap-1.5 pt-1">
            {/* Currency Toggle */}
            <button
              id="btn-sidebar-currency-toggle"
              onClick={() => setCurrency(currency === 'SLE' ? 'USD' : 'SLE')}
              title={`Switch Currency (Currently: ${currency})`}
              className="flex flex-col items-center justify-center p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-amber-300 text-[10px] font-medium border border-neutral-800 transition-colors"
            >
              <DollarSign className="w-3.5 h-3.5 mb-0.5 text-amber-400" />
              <span>{currency === 'SLE' ? 'NLe' : 'USD'}</span>
            </button>

            {/* Sound Toggle */}
            <button
              id="btn-sidebar-sound-toggle"
              onClick={() => setSoundEnabled(!soundEnabled)}
              title={soundEnabled ? 'Disable POS sounds' : 'Enable POS sounds'}
              className="flex flex-col items-center justify-center p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-amber-300 text-[10px] font-medium border border-neutral-800 transition-colors"
            >
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5 mb-0.5 text-emerald-400" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 mb-0.5 text-neutral-500" />
              )}
              <span>{soundEnabled ? 'Audio' : 'Mute'}</span>
            </button>

            {/* Simulate Order */}
            <button
              id="btn-sidebar-sim-order"
              onClick={simulateIncomingOrder}
              title="Simulate incoming guest lounge order"
              className="flex flex-col items-center justify-center p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-amber-300 text-[10px] font-medium border border-neutral-800 transition-colors"
            >
              <Zap className="w-3.5 h-3.5 mb-0.5 text-amber-400" />
              <span>Sim Ord</span>
            </button>

            {/* Fast Pay Sim */}
            <button
              id="btn-sidebar-sim-pay"
              onClick={simulateQuickPayment}
              title="Simulate quick Orange Money mobile settlement"
              className="flex flex-col items-center justify-center p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-amber-300 text-[10px] font-medium border border-neutral-800 transition-colors"
            >
              <Smartphone className="w-3.5 h-3.5 mb-0.5 text-emerald-400" />
              <span>Sim Pay</span>
            </button>
          </div>

          {/* Location & Exchange Rate Footnote */}
          <div className="pt-1 text-[10px] text-neutral-500 flex items-center justify-between px-1">
            <span>Bo, Sierra Leone</span>
            <span className="font-mono text-neutral-400">$1 = {systemSettings.usdRate} NLe</span>
          </div>
        </div>
      </aside>

      {/* Admin PIN Unlock Modal */}
      {isPinModalOpen && (
        <div 
          id="admin-pin-auth-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        >
          <div className="bg-neutral-900 border border-amber-500/40 rounded-2xl p-6 w-full max-w-sm shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-amber-400">
                <ShieldCheck className="w-6 h-6" />
                <h3 className="text-base font-bold text-neutral-100">Admin Control Access</h3>
              </div>
              <button
                id="btn-close-pin-modal"
                onClick={() => {
                  setIsPinModalOpen(false);
                  setPinError('');
                }}
                className="text-neutral-400 hover:text-neutral-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-neutral-400">
              Enter Administrator PIN to manage menu prices, room inventory, employee permissions, and financial gateways.
            </p>

            <form onSubmit={handleAdminAuthSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                  Select Administrative Role
                </label>
                <select
                  id="admin-role-select"
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value as AdminRole)}
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-xs text-neutral-200 focus:outline-none focus:border-amber-500"
                >
                  <option value="Super Admin">Madam Josephine (Super Admin / Proprietor)</option>
                  <option value="General Manager">General Manager (Full Ops)</option>
                  <option value="Shift Supervisor">Shift Supervisor (Floor & Shift Overrides)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                  Security PIN (Default: 1234)
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-neutral-500 absolute left-3 top-2.5" />
                  <input
                    id="admin-pin-input"
                    type="password"
                    maxLength={8}
                    value={enteredPin}
                    onChange={(e) => {
                      setEnteredPin(e.target.value);
                      setPinError('');
                    }}
                    placeholder="Enter PIN..."
                    autoFocus
                    className="w-full bg-neutral-950 border border-neutral-700 rounded-xl pl-9 pr-3 py-2 text-sm text-neutral-100 font-mono tracking-widest focus:outline-none focus:border-amber-500"
                  />
                </div>
                {pinError && (
                  <p className="text-xs text-rose-400 mt-1">{pinError}</p>
                )}
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  id="btn-pin-cancel"
                  onClick={() => {
                    setIsPinModalOpen(false);
                    setPinError('');
                  }}
                  className="flex-1 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-xs font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  id="btn-pin-submit"
                  className="flex-1 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-bold transition-colors shadow-lg shadow-amber-500/20"
                >
                  Authorize Access
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
