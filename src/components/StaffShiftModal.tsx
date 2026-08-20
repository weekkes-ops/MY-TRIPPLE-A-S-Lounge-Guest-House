import React, { useState } from 'react';
import { useLounge } from '../context/LoungeContext';
import { formatMoney } from '../utils/formatters';
import { 
  Users, 
  Banknote, 
  ShieldCheck, 
  Clock, 
  Award, 
  CheckCircle2, 
  AlertCircle,
  Calculator,
  Lock
} from 'lucide-react';

export const StaffShiftModal: React.FC = () => {
  const { staff, transactions, currency } = useLounge();

  // Cash Drawer State
  const [openingFloatSLE, setOpeningFloatSLE] = useState(1500);
  const [cashPayoutsSLE, setCashPayoutsSLE] = useState(250);
  const [actualCountedCashSLE, setActualCountedCashSLE] = useState(4100);

  const totalCashCollectedToday = transactions
    .filter(t => t.method === 'cash' || (t.method === 'split' && t.splitDetails))
    .reduce((acc, curr) => {
      if (curr.method === 'cash') return acc + curr.amountSLE;
      if (curr.method === 'split' && curr.splitDetails) return acc + curr.splitDetails.amountB;
      return acc;
    }, 0);

  const expectedCashInDrawer = openingFloatSLE + totalCashCollectedToday - cashPayoutsSLE;
  const cashDiscrepancy = actualCountedCashSLE - expectedCashInDrawer;

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-md flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Users className="w-5 h-5 text-amber-400" />
            <span>Staff Roster, Waiter Leaderboard & Cash Drawer</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time shift management and physical cash reconciliation for My Tripple A's Lounge.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full font-bold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            6 Staff Active on Evening Shift
          </span>
        </div>
      </div>

      {/* Grid: Left Staff Performance (7 cols) + Right Cash Drawer Reconciler (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Staff Table */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Duty Roster & Server Leaderboard</span>
            </h3>
            <span className="text-xs text-slate-400">Night Shift: 16:00 - 02:00</span>
          </div>

          <div className="space-y-3">
            {staff.map((member, index) => (
              <div
                key={member.id}
                className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5 flex items-center justify-between gap-3 hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 flex items-center justify-center font-bold text-amber-400 text-sm shrink-0">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-slate-100">{member.name}</h4>
                      <span className="text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.2 rounded font-medium">
                        {member.role}
                      </span>
                    </div>
                    <div className="text-xs text-slate-400 flex items-center gap-2 mt-0.5 font-mono">
                      <span>Shift: {member.shift}</span>
                      <span>&bull;</span>
                      <span>{member.phone}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-sm font-bold text-amber-400 font-mono">
                    {formatMoney(member.salesLoggedSLE, currency)}
                  </div>
                  <div className="text-[10px] text-slate-400">
                    {member.ordersHandled} orders fulfilled
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Physical Cash Drawer Reconciliation */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-md space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Calculator className="w-4 h-4 text-emerald-400" />
              <span>Shift Cash Drawer Balance</span>
            </h3>
            <span className="text-[10px] uppercase font-bold text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
              Drawer #1 (Bo)
            </span>
          </div>

          <div className="space-y-3 text-xs">
            {/* Opening Float */}
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 flex items-center justify-between">
              <div>
                <label className="block text-slate-400">Opening Cash Float (Start of Shift)</label>
                <span className="text-[10px] text-slate-500">Initial change given to cashier</span>
              </div>
              <input
                type="number"
                value={openingFloatSLE}
                onChange={(e) => setOpeningFloatSLE(parseFloat(e.target.value) || 0)}
                className="w-28 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-right font-mono font-bold text-slate-200 text-sm focus:outline-none"
              />
            </div>

            {/* Total Cash Collected Today */}
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 flex items-center justify-between">
              <div>
                <span className="block text-slate-400">Cash Collected from Sales</span>
                <span className="text-[10px] text-slate-500">Auto-summed from completed cash receipts</span>
              </div>
              <span className="font-mono font-bold text-emerald-400 text-sm">
                +{formatMoney(totalCashCollectedToday, 'SLE')}
              </span>
            </div>

            {/* Cash Payouts / Petty Cash */}
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 flex items-center justify-between">
              <div>
                <label className="block text-slate-400">Petty Cash Payouts / Fuel for GenSet</label>
                <span className="text-[10px] text-slate-500">Generator diesel & local market supply</span>
              </div>
              <input
                type="number"
                value={cashPayoutsSLE}
                onChange={(e) => setCashPayoutsSLE(parseFloat(e.target.value) || 0)}
                className="w-28 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-right font-mono font-bold text-rose-400 text-sm focus:outline-none"
              />
            </div>

            {/* Calculated Expected Drawer */}
            <div className="bg-slate-950/90 p-3.5 rounded-xl border border-slate-700 flex items-center justify-between">
              <div>
                <span className="text-xs uppercase font-extrabold text-slate-300">Expected Physical Cash</span>
                <div className="text-[10px] text-slate-500">Float + Sales - Payouts</div>
              </div>
              <div className="font-mono text-base font-black text-amber-400">
                {formatMoney(expectedCashInDrawer, 'SLE')}
              </div>
            </div>

            {/* Actual Counted Cash Input */}
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-1.5">
              <label className="block text-slate-300 font-bold">
                Actual Physical Cash Counted at Close (NLe)
              </label>
              <input
                type="number"
                value={actualCountedCashSLE}
                onChange={(e) => setActualCountedCashSLE(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-base font-bold font-mono text-emerald-400 focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* Discrepancy Flag */}
            <div className={`p-3 rounded-xl border flex items-center justify-between ${
              Math.abs(cashDiscrepancy) < 5
                ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
                : cashDiscrepancy > 0
                ? 'bg-sky-950/30 border-sky-500/40 text-sky-300'
                : 'bg-rose-950/30 border-rose-500/40 text-rose-300'
            }`}>
              <div className="flex items-center gap-2">
                {Math.abs(cashDiscrepancy) < 5 ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
                )}
                <div>
                  <div className="font-bold text-xs">
                    {Math.abs(cashDiscrepancy) < 5 ? 'Drawer Perfectly Balanced' : 'Variance Detected'}
                  </div>
                  <div className="text-[10px] text-slate-400">
                    {cashDiscrepancy > 0 ? 'Surplus in drawer' : cashDiscrepancy < 0 ? 'Shortage in drawer' : 'Zero variance'}
                  </div>
                </div>
              </div>

              <div className="font-mono text-sm font-black">
                {cashDiscrepancy >= 0 ? `+${formatMoney(cashDiscrepancy, 'SLE')}` : formatMoney(cashDiscrepancy, 'SLE')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
