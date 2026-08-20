import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  Clock, 
  MapPin, 
  TrendingUp, 
  ShieldCheck, 
  Sparkles, 
  Bell, 
  RefreshCw,
  SlidersHorizontal,
  ChevronRight,
  Wifi,
  Smartphone
} from 'lucide-react';
import { useLounge } from '../context/LoungeContext';
import { formatCurrencySLE } from '../utils/formatters';

export const TopBar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    spots,
    inventory,
    transactions,
    currency,
    setIsSidebarOpen,
    isAdminAuthenticated,
    currentAdminRole,
    currentAdminName,
    systemSettings,
    setIsAiDrawerOpen,
    simulateIncomingOrder,
  } = useLounge();

  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const totalTodaySalesSLE = transactions.reduce((acc, curr) => acc + curr.amountSLE, 0);
  const occupiedCount = spots.filter(s => s.status === 'occupied').length;
  const billReqCount = spots.filter(s => s.status === 'bill_requested').length;
  const lowStockCount = inventory.filter(i => i.currentStock <= i.minThreshold).length;

  const tabTitles: Record<string, { title: string; subtitle: string }> = {
    floor: { title: 'Floor & Room Master Map', subtitle: 'Live 2D diagram, VIP suites & guest house status' },
    pos: { title: 'POS Touch Order Terminal', subtitle: 'Speed ordering, kitchen tickets & table dispatch' },
    payments: { title: 'Payment Processing Hub', subtitle: 'Orange Money SL, Afrimoney, Card & Cash reconciliation' },
    reservations: { title: 'Reservations & Room Bookings', subtitle: 'Guest arrivals, VIP advance holds & check-ins' },
    inventory: { title: 'Bar, Spirits & Kitchen Inventory', subtitle: 'Real-time par levels, stock replenishment & wastage logs' },
    analytics: { title: 'Revenue & Performance Analytics', subtitle: 'Daily sales breakdown, category mix & shift metrics' },
    staff: { title: 'Staff Roster & Cash Drawer Reconciliation', subtitle: 'Shift floats, order velocity & end-of-day balances' },
    admin: { title: 'Administrator Control Center', subtitle: 'Menu pricing, floor architecture, staff access & system configuration' },
  };

  const currentTabInfo = tabTitles[activeTab] || { title: 'Lounge Operations', subtitle: 'Management Dashboard' };

  return (
    <header 
      id="top-system-bar"
      className="sticky top-0 z-30 bg-neutral-950/95 backdrop-blur-md border-b border-neutral-800/80 px-4 py-3 lg:px-6 flex items-center justify-between"
    >
      {/* Left: Mobile Burger & Active Page Title */}
      <div className="flex items-center gap-3">
        {/* Mobile Hamburger Menu Toggle */}
        <button
          id="btn-open-sidebar-mobile"
          onClick={() => setIsSidebarOpen(true)}
          className="lg:hidden p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-amber-400 hover:border-amber-500/40 transition-colors"
          title="Open Navigation Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <div className="flex items-center gap-1.5 text-xs text-neutral-400">
            <span className="text-amber-400/90 font-medium">My Tripple A's</span>
            <ChevronRight className="w-3 h-3 text-neutral-600" />
            <span className="text-neutral-200 capitalize font-medium">{activeTab}</span>
          </div>
          <h2 className="text-base font-bold text-neutral-100 tracking-tight leading-tight flex items-center gap-2">
            {currentTabInfo.title}
          </h2>
        </div>
      </div>

      {/* Right: Live Operational Indicators & Action Chips */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Location & Time Indicator */}
        <div className="hidden xl:flex items-center gap-3 px-3 py-1.5 rounded-xl bg-neutral-900/80 border border-neutral-800 text-xs">
          <div className="flex items-center gap-1.5 text-neutral-400">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            <span>26 Tiangay St, Bo</span>
          </div>
          <div className="w-px h-3.5 bg-neutral-800" />
          <div className="flex items-center gap-1.5 font-mono text-amber-300 font-semibold">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>{currentTime || '04:00:00'} GMT</span>
          </div>
        </div>

        {/* Live Daily Revenue Chip */}
        <div 
          onClick={() => setActiveTab('analytics')}
          title="Click to view Revenue Analytics"
          className="cursor-pointer flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-neutral-900 to-neutral-900/90 border border-emerald-500/30 text-xs hover:border-emerald-400/60 transition-colors"
        >
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <div>
            <div className="text-[10px] text-neutral-400 leading-none">Today's Sales</div>
            <div className="text-xs font-bold text-emerald-300 font-mono">
              {currency === 'SLE' 
                ? formatCurrencySLE(totalTodaySalesSLE) 
                : `$${(totalTodaySalesSLE / systemSettings.usdRate).toFixed(2)}`}
            </div>
          </div>
        </div>

        {/* Occupancy Indicator */}
        <div 
          onClick={() => setActiveTab('floor')}
          title="Floor & Room Occupancy"
          className="hidden sm:flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-neutral-900 border border-neutral-800 text-xs cursor-pointer hover:border-amber-500/40 transition-colors"
        >
          <div className="text-neutral-400 text-[11px]">Occupancy:</div>
          <div className="font-bold text-amber-400 font-mono">
            {occupiedCount}/{spots.length}
          </div>
          {billReqCount > 0 && (
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-rose-500/20 text-rose-300 font-bold border border-rose-500/30 animate-pulse">
              {billReqCount} Bill
            </span>
          )}
        </div>

        {/* Admin Quick Action / Mode Pill */}
        <button
          id="btn-topbar-admin-badge"
          onClick={() => setActiveTab('admin')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
            isAdminAuthenticated
              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30'
              : 'bg-neutral-900 text-neutral-400 border-neutral-800 hover:text-neutral-200'
          }`}
          title="Administrator System Control Center"
        >
          <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
          <span className="hidden md:inline">Admin Mode</span>
          {isAdminAuthenticated && (
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          )}
        </button>

        {/* AI Copilot Quick Button */}
        <button
          id="btn-topbar-ai-drawer"
          onClick={() => setIsAiDrawerOpen(true)}
          className="p-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 hover:border-amber-400 transition-colors shadow-sm"
          title="Open AI Operations Assistant"
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
        </button>
      </div>
    </header>
  );
};
