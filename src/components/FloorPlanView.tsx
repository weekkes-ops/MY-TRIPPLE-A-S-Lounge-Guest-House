import React, { useState } from 'react';
import { useLounge } from '../context/LoungeContext';
import { LoungeSpot, SpotArea, SpotStatus } from '../types';
import { formatMoney } from '../utils/formatters';
import { 
  Users, 
  Clock, 
  PlusCircle, 
  CreditCard, 
  AlertCircle, 
  Sparkles, 
  CheckCircle2, 
  RefreshCw, 
  Filter, 
  UtensilsCrossed, 
  KeyRound, 
  Flame, 
  BedDouble,
  ChevronRight,
  Receipt
} from 'lucide-react';

export const FloorPlanView: React.FC = () => {
  const { 
    spots, 
    currency, 
    setSelectedSpotId, 
    setActiveTab, 
    openSession, 
    updateSpotStatus, 
    requestBillForSpot, 
    openPaymentModal,
    staff
  } = useLounge();

  const [selectedAreaFilter, setSelectedAreaFilter] = useState<SpotArea | 'all'>('all');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<SpotStatus | 'all'>('all');
  
  // Modal for opening new session
  const [openTabModalSpot, setOpenTabModalSpot] = useState<LoungeSpot | null>(null);
  const [guestNameInput, setGuestNameInput] = useState('');
  const [guestPhoneInput, setGuestPhoneInput] = useState('+232 ');
  const [partySizeInput, setPartySizeInput] = useState(2);
  const [serverInput, setServerInput] = useState('Mariatu Kamara');

  const filteredSpots = spots.filter(spot => {
    if (selectedAreaFilter !== 'all' && spot.area !== selectedAreaFilter) return false;
    if (selectedStatusFilter !== 'all' && spot.status !== selectedStatusFilter) return false;
    return true;
  });

  const getStatusBadge = (status: SpotStatus) => {
    switch (status) {
      case 'available':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            Available
          </span>
        );
      case 'occupied':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
            Occupied
          </span>
        );
      case 'bill_requested':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse">
            <AlertCircle className="w-3 h-3 text-amber-400" />
            Bill Requested
          </span>
        );
      case 'reserved':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold bg-purple-500/10 text-purple-400 border border-purple-500/30">
            <Clock className="w-3 h-3 text-purple-400" />
            Reserved
          </span>
        );
      case 'cleaning':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold bg-slate-700/60 text-slate-400 border border-slate-600">
            <RefreshCw className="w-3 h-3 text-slate-400 animate-spin" />
            Cleaning
          </span>
        );
    }
  };

  const getAreaIcon = (area: SpotArea) => {
    switch (area) {
      case 'vip_lounge':
        return <Flame className="w-4 h-4 text-amber-400" />;
      case 'rooftop_terrace':
        return <Sparkles className="w-4 h-4 text-sky-400" />;
      case 'main_bar':
        return <UtensilsCrossed className="w-4 h-4 text-emerald-400" />;
      case 'guest_suite':
        return <BedDouble className="w-4 h-4 text-rose-400" />;
      default:
        return <Users className="w-4 h-4 text-slate-400" />;
    }
  };

  const handleOpenTabSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!openTabModalSpot) return;
    openSession(
      openTabModalSpot.id,
      guestNameInput.trim() || 'Lounge Guest',
      guestPhoneInput.trim() || '+232 76 646 324',
      partySizeInput,
      serverInput
    );
    setSelectedSpotId(openTabModalSpot.id);
    setOpenTabModalSpot(null);
    setGuestNameInput('');
    setGuestPhoneInput('+232 ');
  };

  const handleDirectOrderTap = (spotId: string) => {
    setSelectedSpotId(spotId);
    setActiveTab('pos');
  };

  return (
    <div className="space-y-6">
      {/* Area & Status Filter Bar */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 shadow-md flex flex-wrap items-center justify-between gap-4">
        {/* Area tabs */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-xs font-semibold text-slate-400 flex items-center gap-1 mr-1">
            <Filter className="w-3.5 h-3.5 text-amber-400" />
            Area:
          </span>
          <button
            id="filter-area-all"
            onClick={() => setSelectedAreaFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              selectedAreaFilter === 'all'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            All Spaces ({spots.length})
          </button>
          <button
            id="filter-area-vip"
            onClick={() => setSelectedAreaFilter('vip_lounge')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              selectedAreaFilter === 'vip_lounge'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            👑 VIP Lounge ({spots.filter(s => s.area === 'vip_lounge').length})
          </button>
          <button
            id="filter-area-rooftop"
            onClick={() => setSelectedAreaFilter('rooftop_terrace')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              selectedAreaFilter === 'rooftop_terrace'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            🌴 Rooftop Gazebos ({spots.filter(s => s.area === 'rooftop_terrace').length})
          </button>
          <button
            id="filter-area-bar"
            onClick={() => setSelectedAreaFilter('main_bar')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              selectedAreaFilter === 'main_bar'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            🍸 Bar Counter ({spots.filter(s => s.area === 'main_bar').length})
          </button>
          <button
            id="filter-area-rooms"
            onClick={() => setSelectedAreaFilter('guest_suite')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              selectedAreaFilter === 'guest_suite'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            🛏️ Guest House Rooms ({spots.filter(s => s.area === 'guest_suite').length})
          </button>
          <button
            id="filter-area-garden"
            onClick={() => setSelectedAreaFilter('garden_pavilion')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              selectedAreaFilter === 'garden_pavilion'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            🌿 Garden Pavilion ({spots.filter(s => s.area === 'garden_pavilion').length})
          </button>
        </div>

        {/* Status filters */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-xs font-semibold text-slate-400">Status:</span>
          <select
            id="select-status-filter"
            value={selectedStatusFilter}
            onChange={(e) => setSelectedStatusFilter(e.target.value as any)}
            className="bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-amber-500"
          >
            <option value="all">All Statuses</option>
            <option value="available">🟢 Available</option>
            <option value="occupied">🔵 Occupied</option>
            <option value="bill_requested">🟡 Bill Requested</option>
            <option value="reserved">🟣 Reserved</option>
            <option value="cleaning">⚪ Cleaning</option>
          </select>
        </div>
      </div>

      {/* Grid of Interactive Spots */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredSpots.map((spot) => {
          const isOccupied = spot.status === 'occupied' || spot.status === 'bill_requested';
          const session = spot.currentSession;

          return (
            <div
              key={spot.id}
              id={`card-spot-${spot.code}`}
              className={`rounded-xl border transition-all duration-200 shadow-md flex flex-col justify-between overflow-hidden ${
                spot.status === 'bill_requested'
                  ? 'bg-slate-900/95 border-amber-500/80 shadow-amber-500/10 ring-2 ring-amber-500/30'
                  : isOccupied
                  ? 'bg-slate-900/90 border-sky-500/40 shadow-sky-950/20'
                  : spot.status === 'reserved'
                  ? 'bg-slate-900/70 border-purple-500/30'
                  : spot.status === 'cleaning'
                  ? 'bg-slate-900/50 border-slate-800 opacity-80'
                  : 'bg-slate-900/70 border-slate-800 hover:border-slate-700'
              }`}
            >
              {/* Card Header */}
              <div className="p-4 border-b border-slate-800/80">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-slate-800 border border-slate-700 shrink-0">
                      {getAreaIcon(spot.area)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-amber-400 bg-amber-400/10 px-1.5 py-0.2 rounded">
                          {spot.code}
                        </span>
                        <h3 className="font-bold text-slate-100 text-sm tracking-tight line-clamp-1">
                          {spot.name}
                        </h3>
                      </div>
                      <div className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
                        <span>Max: {spot.capacity} guests</span>
                        <span>&bull;</span>
                        <span className="capitalize">{spot.type}</span>
                      </div>
                    </div>
                  </div>
                  {getStatusBadge(spot.status)}
                </div>

                {/* Amenities pills */}
                {spot.amenities && spot.amenities.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2.5">
                    {spot.amenities.slice(0, 3).map((am, i) => (
                      <span key={i} className="text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded border border-slate-700/60">
                        {am}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Card Body / Session Content */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                {isOccupied && session ? (
                  <div className="space-y-3">
                    {/* Guest info & session timer */}
                    <div className="bg-slate-950/60 rounded-lg p-2.5 border border-slate-800/80 space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400">Guest:</span>
                        <span className="font-bold text-slate-200">{session.guestName}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400">Server:</span>
                        <span className="text-amber-300 font-medium">{session.serverName}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400">Opened:</span>
                        <span className="font-mono text-slate-300 flex items-center gap-1">
                          <Clock className="w-3 h-3 text-sky-400" />
                          {session.startedAt}
                        </span>
                      </div>
                    </div>

                    {/* Order items count & preview */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                        <span>Active Orders ({session.items.length})</span>
                        <button
                          onClick={() => handleDirectOrderTap(spot.id)}
                          className="text-amber-400 hover:text-amber-300 text-[11px] font-semibold flex items-center gap-0.5 cursor-pointer"
                        >
                          <span>+ Add Items</span>
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>

                      {session.items.length === 0 ? (
                        <p className="text-xs text-slate-500 italic py-1">No items rung up yet</p>
                      ) : (
                        <div className="max-h-24 overflow-y-auto space-y-1 pr-1 scrollbar-thin text-xs">
                          {session.items.map((it) => (
                            <div key={it.id} className="flex items-center justify-between text-slate-300 bg-slate-800/40 px-2 py-1 rounded">
                              <span className="line-clamp-1">
                                <span className="font-bold text-amber-400 mr-1.5">{it.quantity}x</span>
                                {it.name}
                              </span>
                              <span className="font-mono text-slate-400 shrink-0 text-[11px]">
                                {formatMoney(it.totalPriceSLE, currency)}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Running tab total */}
                    <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Running Bill</span>
                        <div className="text-xs text-slate-500">Incl. 5% Service Charge</div>
                      </div>
                      <div className="text-right">
                        <div className="text-base font-black text-amber-400 font-mono">
                          {formatMoney(session.totalSLE, currency, session.totalUSD)}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : spot.status === 'reserved' ? (
                  <div className="py-6 text-center space-y-2">
                    <Clock className="w-8 h-8 text-purple-400 mx-auto opacity-70" />
                    <p className="text-xs text-purple-300 font-medium">Reserved for incoming VIP</p>
                    <p className="text-[11px] text-slate-400">See Reservations tab for arrival time & deposit details</p>
                  </div>
                ) : spot.status === 'cleaning' ? (
                  <div className="py-6 text-center space-y-2">
                    <RefreshCw className="w-8 h-8 text-slate-500 mx-auto animate-spin" />
                    <p className="text-xs text-slate-400">Sanitization & Reset in progress</p>
                  </div>
                ) : (
                  <div className="py-6 text-center space-y-2">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/20">
                      <KeyRound className="w-5 h-5" />
                    </div>
                    <p className="text-xs font-semibold text-slate-300">Space Ready & Available</p>
                    <p className="text-[11px] text-slate-500">Tap below to check in guests or open a drinks tab</p>
                  </div>
                )}
              </div>

              {/* Card Action Footer */}
              <div className="p-3 bg-slate-950/60 border-t border-slate-800/80">
                {isOccupied && session ? (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      id={`btn-order-${spot.code}`}
                      onClick={() => handleDirectOrderTap(spot.id)}
                      className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold py-2 px-2.5 rounded-lg border border-slate-700 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <PlusCircle className="w-3.5 h-3.5 text-amber-400" />
                      <span>Order (POS)</span>
                    </button>

                    <button
                      id={`btn-checkout-${spot.code}`}
                      onClick={() => openPaymentModal(spot, session.totalSLE, session.guestName, session.guestPhone)}
                      className="w-full bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-slate-950 text-xs font-bold py-2 px-2.5 rounded-lg shadow-md flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      <CreditCard className="w-3.5 h-3.5 text-slate-950" />
                      <span>Pay & Close</span>
                    </button>
                  </div>
                ) : spot.status === 'cleaning' ? (
                  <button
                    id={`btn-mark-ready-${spot.code}`}
                    onClick={() => updateSpotStatus(spot.id, 'available')}
                    className="w-full bg-slate-800 hover:bg-emerald-600/30 text-slate-300 hover:text-emerald-300 text-xs font-semibold py-2 rounded-lg border border-slate-700 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Mark Ready for Guests</span>
                  </button>
                ) : (
                  <button
                    id={`btn-open-tab-${spot.code}`}
                    onClick={() => {
                      setOpenTabModalSpot(spot);
                      setPartySizeInput(Math.min(2, spot.capacity));
                    }}
                    className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold py-2 rounded-lg shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>Open Tab / Check-In</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal for Opening a New Tab / Check-in */}
      {openTabModalSpot && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-xs font-mono font-bold text-amber-400">{openTabModalSpot.code}</span>
                <h3 className="text-lg font-bold text-slate-100">Check-in / Open Tab</h3>
                <p className="text-xs text-slate-400">{openTabModalSpot.name} (Max: {openTabModalSpot.capacity} pax)</p>
              </div>
              <button
                onClick={() => setOpenTabModalSpot(null)}
                className="text-slate-400 hover:text-slate-200 text-sm font-bold cursor-pointer p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleOpenTabSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Primary Guest Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alhaji Momoh / Dr. Sesay"
                  value={guestNameInput}
                  onChange={(e) => setGuestNameInput(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Guest Mobile Phone (for Orange Money & SMS Receipts)
                </label>
                <input
                  type="text"
                  placeholder="+232 76 000 000"
                  value={guestPhoneInput}
                  onChange={(e) => setGuestPhoneInput(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 font-mono focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Party Size
                  </label>
                  <input
                    type="number"
                    min="1"
                    max={openTabModalSpot.capacity + 4}
                    value={partySizeInput}
                    onChange={(e) => setPartySizeInput(parseInt(e.target.value) || 1)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Assigned Server
                  </label>
                  <select
                    value={serverInput}
                    onChange={(e) => setServerInput(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-amber-500"
                  >
                    {staff.map(s => (
                      <option key={s.id} value={s.name}>{s.name} ({s.role.split(' ')[0]})</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setOpenTabModalSpot(null)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-lg shadow-md transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>Confirm & Open Tab</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
