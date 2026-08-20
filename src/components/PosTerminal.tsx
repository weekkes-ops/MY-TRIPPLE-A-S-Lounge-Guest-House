import React, { useState } from 'react';
import { useLounge } from '../context/LoungeContext';
import { MenuCategory, MenuItem } from '../types';
import { formatMoney } from '../utils/formatters';
import { 
  Search, 
  Plus, 
  Minus, 
  Trash2, 
  CreditCard, 
  AlertCircle, 
  Sparkles, 
  Flame, 
  UtensilsCrossed, 
  Coffee, 
  Wine, 
  Beer, 
  BedDouble,
  FileText,
  Clock,
  ArrowRight,
  MessageSquare
} from 'lucide-react';

export const PosTerminal: React.FC = () => {
  const { 
    spots, 
    menuItems, 
    selectedSpotId, 
    setSelectedSpotId, 
    addItemToSpot, 
    removeItemFromSpot, 
    openPaymentModal, 
    currency,
    requestBillForSpot
  } = useLounge();

  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [itemNoteInputs, setItemNoteInputs] = useState<{ [itemId: string]: string }>({});
  const [activeNoteItemId, setActiveNoteItemId] = useState<string | null>(null);

  // Selected spot data
  const currentSpot = spots.find(s => s.id === selectedSpotId) || spots[0];
  const currentSession = currentSpot?.currentSession;

  // Filtered menu items
  const filteredMenuItems = menuItems.filter(item => {
    if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const getCategoryIcon = (cat: MenuCategory | 'all') => {
    switch (cat) {
      case 'cocktails':
        return <Wine className="w-4 h-4 text-amber-400" />;
      case 'beers_ciders':
        return <Beer className="w-4 h-4 text-amber-300" />;
      case 'spirits_bottles':
        return <Wine className="w-4 h-4 text-purple-400" />;
      case 'kitchen_grill':
        return <Flame className="w-4 h-4 text-rose-400" />;
      case 'shisha_lounge':
        return <Sparkles className="w-4 h-4 text-sky-400" />;
      case 'guest_rooms':
        return <BedDouble className="w-4 h-4 text-emerald-400" />;
      case 'lounge_services':
        return <Sparkles className="w-4 h-4 text-amber-400" />;
      case 'soft_beverages':
        return <Coffee className="w-4 h-4 text-sky-300" />;
      default:
        return <UtensilsCrossed className="w-4 h-4 text-slate-400" />;
    }
  };

  const handleAddItem = (item: MenuItem) => {
    if (!currentSpot) return;
    addItemToSpot(currentSpot.id, item, 1);
  };

  const handleSaveNote = (orderItemId: string) => {
    // Note saved in state
    setActiveNoteItemId(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Menu Items Catalog (7 Cols on desktop) */}
      <div className="lg:col-span-7 space-y-4">
        {/* Category Pill Filters & Search */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-md space-y-3">
          {/* Search bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search cocktails, Star beer, Tilapia, Suya, Hookah, Room stays..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-10 pr-4 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-200"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              All Items ({menuItems.length})
            </button>

            <button
              onClick={() => setSelectedCategory('cocktails')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === 'cocktails'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              🍹 Cocktails
            </button>

            <button
              onClick={() => setSelectedCategory('beers_ciders')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === 'beers_ciders'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              🍺 Beers & Star
            </button>

            <button
              onClick={() => setSelectedCategory('kitchen_grill')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === 'kitchen_grill'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              🐟 Kitchen & Grill
            </button>

            <button
              onClick={() => setSelectedCategory('spirits_bottles')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === 'spirits_bottles'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              🍾 Bottle Service
            </button>

            <button
              onClick={() => setSelectedCategory('shisha_lounge')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === 'shisha_lounge'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              💨 Hookah / Shisha
            </button>

            <button
              onClick={() => setSelectedCategory('guest_rooms')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === 'guest_rooms'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              🛏️ Rooms & Suites
            </button>

            <button
              onClick={() => setSelectedCategory('lounge_services')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === 'lounge_services'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              ✨ VIP Services & Amenities
            </button>

            <button
              onClick={() => setSelectedCategory('soft_beverages')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === 'soft_beverages'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              🥤 Soft Drinks
            </button>
          </div>
        </div>

        {/* Menu Items Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
          {filteredMenuItems.map((item) => (
            <div
              key={item.id}
              id={`menu-item-${item.id}`}
              onClick={() => handleAddItem(item)}
              className="bg-slate-900/90 hover:bg-slate-800/90 border border-slate-800 hover:border-amber-500/60 rounded-xl p-3.5 transition-all duration-150 shadow-sm hover:shadow-md cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl p-1 bg-slate-950 rounded-lg border border-slate-800">
                      {item.image || '🍽️'}
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-slate-100 group-hover:text-amber-400 transition-colors line-clamp-1">
                        {item.name}
                      </h4>
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                        {item.category.replace('_', ' ')}
                      </span>
                    </div>
                  </div>

                  {item.badge && (
                    <span className="text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 px-1.5 py-0.5 rounded shrink-0">
                      {item.badge}
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between">
                <div>
                  <span className="text-sm font-extrabold text-amber-400 font-mono">
                    {formatMoney(item.priceSLE, currency, item.priceUSD)}
                  </span>
                  <div className="text-[10px] text-slate-500">
                    Stock: <span className={item.stock < 10 ? 'text-rose-400 font-bold' : 'text-slate-400'}>{item.stock} left</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="w-8 h-8 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 flex items-center justify-center font-black shadow transition-transform active:scale-95 cursor-pointer"
                  title="Add to current tab"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Active Tab & Checkout Register (5 Cols on desktop) */}
      <div className="lg:col-span-5 sticky top-24 space-y-4">
        {/* Table & Spot Selector Dropdown */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">Active Tab Receiver</span>
              <h3 className="text-base font-bold text-slate-100">Point of Sale Terminal</h3>
            </div>

            {/* Selector */}
            <select
              id="select-active-spot"
              value={selectedSpotId || ''}
              onChange={(e) => setSelectedSpotId(e.target.value)}
              className="bg-slate-950 border border-slate-700 text-slate-200 text-xs font-semibold rounded-lg px-3 py-2 focus:outline-none focus:border-amber-500"
            >
              {spots.map(s => (
                <option key={s.id} value={s.id}>
                  [{s.code}] {s.name} ({s.status.toUpperCase()})
                </option>
              ))}
            </select>
          </div>

          {/* Current Spot Overview Pill */}
          {currentSpot && (
            <div className="bg-slate-950/80 rounded-xl p-3 border border-slate-800/80 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-amber-400 bg-amber-400/10 px-1.5 py-0.2 rounded">
                    {currentSpot.code}
                  </span>
                  <span className="font-bold text-sm text-slate-100">{currentSpot.name}</span>
                </div>
                <div className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                  <span>Guest: <strong className="text-slate-200">{currentSession?.guestName || 'Walk-in'}</strong></span>
                  <span>&bull;</span>
                  <span>Server: <strong className="text-amber-300">{currentSession?.serverName || 'Mariatu Kamara'}</strong></span>
                </div>
              </div>

              {currentSession && (
                <div className="text-right">
                  <div className="text-[10px] text-slate-400">Opened At</div>
                  <div className="text-xs font-mono font-bold text-sky-400 flex items-center gap-1 justify-end">
                    <Clock className="w-3 h-3" />
                    {currentSession.startedAt}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Order Items List */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
              <span>Order Line Items ({currentSession?.items.length || 0})</span>
              <span className="text-[11px] text-slate-500">Tap items on left to add</span>
            </div>

            {(!currentSession || currentSession.items.length === 0) ? (
              <div className="py-8 text-center bg-slate-950/50 rounded-xl border border-dashed border-slate-800 space-y-2">
                <UtensilsCrossed className="w-8 h-8 text-slate-600 mx-auto" />
                <p className="text-xs font-medium text-slate-400">This table has no active orders</p>
                <p className="text-[11px] text-slate-500 max-w-xs mx-auto">
                  Click any cocktail, food, beer, or room pass from the catalog to instantly build the tab.
                </p>
              </div>
            ) : (
              <div className="max-h-72 overflow-y-auto space-y-2 pr-1 scrollbar-thin">
                {currentSession.items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-slate-950/90 border border-slate-800/80 rounded-lg p-2.5 space-y-1.5 transition-all"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <div className="text-xs font-bold text-slate-100">{item.name}</div>
                        <div className="text-[11px] text-slate-400 font-mono">
                          {formatMoney(item.unitPriceSLE, currency)} each
                        </div>
                        {item.notes && (
                          <div className="text-[10px] text-amber-300/90 italic mt-0.5">
                            Note: {item.notes}
                          </div>
                        )}
                      </div>

                      {/* Quantity Stepper & Price */}
                      <div className="flex items-center gap-2">
                        <div className="flex items-center bg-slate-800 rounded-md border border-slate-700">
                          <button
                            type="button"
                            onClick={() => {
                              if (item.quantity <= 1) {
                                removeItemFromSpot(currentSpot.id, item.id);
                              } else {
                                const menuItem = menuItems.find(m => m.id === item.menuItemId);
                                if (menuItem) addItemToSpot(currentSpot.id, menuItem, -1);
                              }
                            }}
                            className="p-1 hover:bg-slate-700 text-slate-300 rounded-l transition-colors cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>

                          <span className="px-2 font-mono text-xs font-bold text-amber-400">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() => {
                              const menuItem = menuItems.find(m => m.id === item.menuItemId);
                              if (menuItem) addItemToSpot(currentSpot.id, menuItem, 1);
                            }}
                            className="p-1 hover:bg-slate-700 text-slate-300 rounded-r transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="text-right min-w-[70px]">
                          <span className="font-mono text-xs font-bold text-slate-200">
                            {formatMoney(item.totalPriceSLE, currency)}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItemFromSpot(currentSpot.id, item.id)}
                          className="p-1 text-slate-500 hover:text-rose-400 rounded transition-colors cursor-pointer"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Financial Calculation Breakdown */}
          {currentSession && currentSession.items.length > 0 && (
            <div className="bg-slate-950/90 rounded-xl p-3.5 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Subtotal ({currentSession.items.length} items)</span>
                <span className="font-mono text-slate-200 font-medium">
                  {formatMoney(currentSession.subtotalSLE, currency)}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Hospitality Service Charge (5%)</span>
                <span className="font-mono text-slate-200 font-medium">
                  {formatMoney(currentSession.serviceChargeSLE, currency)}
                </span>
              </div>

              {currentSession.discountSLE > 0 && (
                <div className="flex items-center justify-between text-xs text-emerald-400">
                  <span>VIP Lounge Discount</span>
                  <span className="font-mono font-medium">
                    -{formatMoney(currentSession.discountSLE, currency)}
                  </span>
                </div>
              )}

              <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs uppercase font-extrabold text-slate-300 tracking-wider">Total Amount Due</span>
                  <div className="text-[10px] text-slate-500">Sierra Leone New Leones / USD</div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-black text-amber-400 font-mono">
                    {formatMoney(currentSession.totalSLE, currency, currentSession.totalUSD)}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Primary Action Buttons */}
          <div className="space-y-2 pt-2 border-t border-slate-800">
            {currentSession && currentSession.items.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  id="btn-pos-request-bill"
                  onClick={() => requestBillForSpot(currentSpot.id)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold py-2.5 px-3 rounded-lg border border-slate-700 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <AlertCircle className="w-4 h-4 text-amber-400" />
                  <span>Request Bill Slip</span>
                </button>

                <button
                  type="button"
                  id="btn-pos-checkout-pay"
                  onClick={() => openPaymentModal(currentSpot, currentSession.totalSLE, currentSession.guestName, currentSession.guestPhone)}
                  className="bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-400 hover:from-emerald-500 hover:to-emerald-300 text-slate-950 text-xs font-black py-2.5 px-4 rounded-lg shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Settle & Pay Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  const firstItem = menuItems[0];
                  if (firstItem && currentSpot) addItemToSpot(currentSpot.id, firstItem, 1);
                }}
                className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold py-2.5 rounded-lg border border-slate-700 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4 text-amber-400" />
                <span>Add First Item to Start Tab</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
