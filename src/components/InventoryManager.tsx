import React, { useState } from 'react';
import { useLounge } from '../context/LoungeContext';
import { InventoryItem } from '../types';
import { formatMoney } from '../utils/formatters';
import { 
  Package, 
  AlertTriangle, 
  Plus, 
  RefreshCw, 
  Search, 
  CheckCircle2, 
  Truck, 
  DollarSign,
  TrendingDown
} from 'lucide-react';

export const InventoryManager: React.FC = () => {
  const { inventory, restockItem, currency } = useLounge();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [restockModalItem, setRestockModalItem] = useState<InventoryItem | null>(null);
  const [addQty, setAddQty] = useState<number>(20);

  const categories: string[] = ['all', ...(Array.from(new Set(inventory.map(i => i.category))) as string[])];

  const filteredInventory = inventory.filter(item => {
    if (filterCategory !== 'all' && item.category !== filterCategory) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      return item.name.toLowerCase().includes(q) || item.supplier.toLowerCase().includes(q);
    }
    return true;
  });

  const lowStockCount = inventory.filter(i => i.currentStock <= i.minThreshold).length;
  const totalStockValueSLE = inventory.reduce((acc, curr) => acc + curr.currentStock * (curr.costSLE || curr.unitCostSLE || 0), 0);

  const handleRestockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!restockModalItem) return;
    restockItem(restockModalItem.id, addQty);
    setRestockModalItem(null);
  };

  return (
    <div className="space-y-6">
      {/* Top Metrics Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 uppercase font-semibold">Total Stock Valuation</span>
            <div className="text-xl font-bold text-amber-400 font-mono mt-1">
              {formatMoney(totalStockValueSLE, currency)}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 font-bold">
            📦
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 uppercase font-semibold">Tracked Stock SKUs</span>
            <div className="text-xl font-bold text-slate-100 font-mono mt-1">
              {inventory.length} items
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 font-bold">
            🏷️
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 uppercase font-semibold">Low Stock Warnings</span>
            <div className={`text-xl font-bold font-mono mt-1 ${lowStockCount > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
              {lowStockCount} items critical
            </div>
          </div>
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
            lowStockCount > 0 ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'bg-emerald-500/10 text-emerald-400'
          }`}>
            <AlertTriangle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-md flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search inventory items or local Bo distributors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-10 pr-4 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1.5 rounded-lg font-semibold capitalize whitespace-nowrap transition-colors cursor-pointer ${
                filterCategory === cat ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {cat.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Stock Items Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 text-[11px] uppercase tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-3.5 px-4 font-semibold">Item & SKU</th>
                <th className="py-3.5 px-4 font-semibold">Category</th>
                <th className="py-3.5 px-4 font-semibold">Current Stock Level</th>
                <th className="py-3.5 px-4 font-semibold">Unit Cost</th>
                <th className="py-3.5 px-4 font-semibold">Local Supplier in Bo</th>
                <th className="py-3.5 px-4 font-semibold text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredInventory.map((item) => {
                const isLow = item.currentStock <= item.minThreshold;
                const percent = Math.min(100, Math.round((item.currentStock / (item.minThreshold * 3)) * 100));

                return (
                  <tr key={item.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-100">{item.name}</div>
                      <div className="text-[10px] text-slate-500 font-mono">Last stocked: {item.lastRestocked}</div>
                    </td>

                    <td className="py-3 px-4">
                      <span className="capitalize bg-slate-800 px-2 py-0.5 rounded text-[11px] text-slate-300">
                        {item.category.replace('_', ' ')}
                      </span>
                    </td>

                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span className={`font-mono font-bold text-sm ${isLow ? 'text-rose-400' : 'text-slate-100'}`}>
                          {item.currentStock} {item.unit}
                        </span>
                        {isLow && (
                          <span className="text-[10px] bg-rose-500/20 text-rose-300 border border-rose-500/40 px-1.5 py-0.2 rounded font-bold animate-pulse">
                            LOW
                          </span>
                        )}
                      </div>
                      <div className="w-24 bg-slate-800 rounded-full h-1.5 mt-1 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${isLow ? 'bg-rose-500' : 'bg-emerald-500'}`}
                          style={{ width: `${percent}%` }}
                        ></div>
                      </div>
                    </td>

                    <td className="py-3 px-4 font-mono text-slate-300">
                      {formatMoney(item.costSLE || item.unitCostSLE || 0, currency)}
                    </td>

                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1 text-slate-300">
                        <Truck className="w-3 h-3 text-amber-400 shrink-0" />
                        <span className="truncate max-w-[160px]">{item.supplier}</span>
                      </div>
                    </td>

                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => {
                          setRestockModalItem(item);
                          setAddQty(item.minThreshold * 2);
                        }}
                        className="px-2.5 py-1 bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-amber-400 text-xs font-semibold rounded-lg border border-slate-700 transition-all cursor-pointer inline-flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Restock</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Restock Modal */}
      {restockModalItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-sm w-full p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="text-base font-bold text-slate-100">Restock {restockModalItem.name}</h3>
              <button
                onClick={() => setRestockModalItem(null)}
                className="text-slate-400 hover:text-slate-200 text-sm font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleRestockSubmit} className="space-y-4 text-xs">
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-1">
                <div className="flex justify-between text-slate-400">
                  <span>Current On-Hand:</span>
                  <span className="font-mono font-bold text-slate-200">{restockModalItem.currentStock} {restockModalItem.unit}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Supplier:</span>
                  <span className="text-amber-300 font-medium">{restockModalItem.supplier}</span>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Quantity Received ({restockModalItem.unit})
                </label>
                <input
                  type="number"
                  min="1"
                  value={addQty}
                  onChange={(e) => setAddQty(parseInt(e.target.value) || 1)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 font-mono text-base font-bold text-amber-400 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex items-center gap-2">
                {[10, 24, 50, 100].map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setAddQty(q)}
                    className="flex-1 py-1 bg-slate-800 hover:bg-slate-700 rounded text-slate-300 font-mono text-xs cursor-pointer border border-slate-700"
                  >
                    +{q}
                  </button>
                ))}
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setRestockModalItem(null)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg cursor-pointer"
                >
                  Confirm Restock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
