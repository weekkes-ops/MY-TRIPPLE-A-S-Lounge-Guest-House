import React, { useState, useEffect } from 'react';
import { useLounge } from '../context/LoungeContext';
import { LOUNGE_INFO } from '../data/initialData';
import { formatMoney } from '../utils/formatters';
import { 
  Sparkles, 
  MapPin, 
  Phone, 
  Clock, 
  Volume2, 
  VolumeX, 
  Layers, 
  ShoppingBag, 
  CreditCard, 
  CalendarCheck, 
  Package, 
  BarChart3, 
  Users, 
  Zap, 
  RotateCcw,
  Bot
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    spots, 
    transactions, 
    currency, 
    setCurrency, 
    activeTab, 
    setActiveTab, 
    soundEnabled, 
    setSoundEnabled,
    simulateIncomingOrder,
    simulateQuickPayment,
    resetToDefaultData,
    setIsAiDrawerOpen
  } = useLounge();

  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const totalRevenueToday = transactions
    .filter(t => t.status === 'completed')
    .reduce((sum, t) => sum + t.amountSLE, 0);

  const occupiedCount = spots.filter(s => s.status === 'occupied' || s.status === 'bill_requested').length;
  const totalSpots = spots.length;
  const occupancyPercent = Math.round((occupiedCount / totalSpots) * 100);

  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-30 shadow-lg">
      {/* Top Banner / Location & Live Info Bar */}
      <div className="bg-slate-950/80 px-4 py-1.5 border-b border-slate-800/80 text-xs flex flex-wrap items-center justify-between gap-3 text-slate-300">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-1.5 text-amber-400 font-medium">
            <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>26 Tiangay Street, Lewabu, Bo (Behind Musa St. Market, Bo - Kenema Hwy)</span>
          </div>
          <div className="hidden md:flex items-center gap-1.5 text-slate-400">
            <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>+232 76 646 324 / +232 76 665 910</span>
          </div>
        </div>

        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-1.5 bg-slate-800/80 px-2.5 py-0.5 rounded-full border border-slate-700">
            <Clock className="w-3.5 h-3.5 text-sky-400" />
            <span className="font-mono text-slate-200">{currentTime} GMT</span>
            <span className="text-[10px] text-slate-400">| Bo, Sierra Leone</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="btn-quick-sim-order"
              onClick={simulateIncomingOrder}
              className="px-2 py-0.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 rounded text-[11px] font-medium flex items-center gap-1 transition-all cursor-pointer"
              title="Simulate VIP order added to a table"
            >
              <Zap className="w-3 h-3 text-amber-400" />
              <span>+ Simulate Order</span>
            </button>

            <button
              id="btn-quick-sim-pay"
              onClick={simulateQuickPayment}
              className="px-2 py-0.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 rounded text-[11px] font-medium flex items-center gap-1 transition-all cursor-pointer"
              title="Simulate immediate Orange Money settlement"
            >
              <CreditCard className="w-3 h-3 text-emerald-400" />
              <span>⚡ Fast Pay</span>
            </button>

            <button
              id="btn-reset-data"
              onClick={() => {
                if (window.confirm('Reset lounge data to defaults?')) {
                  resetToDefaultData();
                }
              }}
              className="p-1 hover:bg-slate-800 text-slate-400 hover:text-slate-200 rounded transition-colors cursor-pointer"
              title="Reset sample data"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Brand identity */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 flex items-center justify-center shadow-lg shadow-amber-900/30 border border-amber-400/40 shrink-0">
            <span className="font-serif font-black text-slate-950 text-2xl tracking-tighter">A's</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-lg text-slate-100 tracking-tight flex items-center gap-1.5">
                <span>MY TRIPPLE A'S</span>
                <span className="text-amber-400 font-serif italic text-base">Lounge & Guest House</span>
              </h1>
              <span className="bg-amber-400/10 text-amber-400 border border-amber-400/30 text-[10px] uppercase font-bold px-1.5 py-0.5 rounded tracking-wider">
                Live POS
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Real-Time Floor Management &bull; Orange & Afrimoney Hub
            </p>
          </div>
        </div>

        {/* Live Metrics & Quick Controls */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Revenue today */}
          <div className="bg-slate-800/90 border border-slate-700 px-3 py-1.5 rounded-lg flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-xs">
              💰
            </div>
            <div>
              <div className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider">Today's Revenue</div>
              <div className="text-sm font-bold text-emerald-400 font-mono">
                {formatMoney(totalRevenueToday, currency)}
              </div>
            </div>
          </div>

          {/* Occupancy pill */}
          <div className="bg-slate-800/90 border border-slate-700 px-3 py-1.5 rounded-lg flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 font-bold text-xs">
              🪑
            </div>
            <div>
              <div className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider">Floor Occupancy</div>
              <div className="text-sm font-bold text-sky-300 flex items-center gap-1.5">
                <span>{occupiedCount} / {totalSpots}</span>
                <span className="text-xs text-slate-400 font-normal">({occupancyPercent}%)</span>
              </div>
            </div>
          </div>

          {/* Currency Toggle */}
          <div className="bg-slate-800 border border-slate-700 p-0.5 rounded-lg flex items-center text-xs">
            <button
              id="btn-currency-sle"
              onClick={() => setCurrency('SLE')}
              className={`px-2.5 py-1 rounded-md font-semibold transition-all cursor-pointer ${
                currency === 'SLE'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              NLe (SLE)
            </button>
            <button
              id="btn-currency-usd"
              onClick={() => setCurrency('USD')}
              className={`px-2.5 py-1 rounded-md font-semibold transition-all cursor-pointer ${
                currency === 'USD'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              USD ($)
            </button>
          </div>

          {/* Sound Toggle */}
          <button
            id="btn-toggle-sound"
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`p-2 rounded-lg border transition-colors cursor-pointer ${
              soundEnabled
                ? 'bg-slate-800 border-slate-700 text-amber-400 hover:bg-slate-700'
                : 'bg-slate-800/50 border-slate-800 text-slate-500 hover:text-slate-400'
            }`}
            title={soundEnabled ? 'Audio Feedback Active' : 'Audio Feedback Muted'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* AI Operations Copilot Trigger */}
          <button
            id="btn-open-ai-copilot"
            onClick={() => setIsAiDrawerOpen(true)}
            className="bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 font-bold px-3.5 py-2 rounded-lg text-xs flex items-center gap-1.5 shadow-md shadow-amber-950/40 transition-all cursor-pointer"
          >
            <Bot className="w-4 h-4 text-slate-950" />
            <span>AI Copilot</span>
            <span className="bg-slate-950/20 text-slate-950 text-[10px] px-1.5 py-0.2 rounded font-mono">
              3.7
            </span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-slate-950/50 border-t border-slate-800 px-4 sm:px-6">
        <nav className="max-w-7xl mx-auto flex items-center gap-1 overflow-x-auto py-1 scrollbar-none">
          <button
            id="tab-floor"
            onClick={() => setActiveTab('floor')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'floor'
                ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Floor & Room Map</span>
            {occupiedCount > 0 && (
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                activeTab === 'floor' ? 'bg-slate-950 text-amber-400' : 'bg-amber-500/20 text-amber-300'
              }`}>
                {occupiedCount}
              </span>
            )}
          </button>

          <button
            id="tab-pos"
            onClick={() => setActiveTab('pos')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'pos'
                ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>POS Touch Ordering</span>
          </button>

          <button
            id="tab-payments"
            onClick={() => setActiveTab('payments')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'payments'
                ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <CreditCard className="w-3.5 h-3.5" />
            <span>Payment Hub (Orange & Afrimoney)</span>
          </button>

          <button
            id="tab-reservations"
            onClick={() => setActiveTab('reservations')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'reservations'
                ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <CalendarCheck className="w-3.5 h-3.5" />
            <span>Reservations & Check-In</span>
          </button>

          <button
            id="tab-inventory"
            onClick={() => setActiveTab('inventory')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'inventory'
                ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            <span>Bar & Kitchen Stock</span>
          </button>

          <button
            id="tab-analytics"
            onClick={() => setActiveTab('analytics')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'analytics'
                ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Revenue Analytics</span>
          </button>

          <button
            id="tab-staff"
            onClick={() => setActiveTab('staff')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'staff'
                ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Staff & Cash Drawer</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
