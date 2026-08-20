import React, { useState } from 'react';
import { useLounge } from '../context/LoungeContext';
import { PaymentMethod } from '../types';
import { formatMoney } from '../utils/formatters';
import { 
  Search, 
  CreditCard, 
  Download, 
  Filter, 
  CheckCircle2, 
  Smartphone, 
  Banknote, 
  Building2, 
  Split,
  Eye,
  ArrowUpDown,
  Calendar,
  FileSpreadsheet
} from 'lucide-react';

export const PaymentsHistoryView: React.FC = () => {
  const { transactions, setLatestReceiptTx, currency } = useLounge();
  const [methodFilter, setMethodFilter] = useState<PaymentMethod | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTransactions = transactions.filter(tx => {
    if (methodFilter !== 'all' && tx.method !== methodFilter) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      return (
        tx.transactionRef.toLowerCase().includes(q) ||
        tx.guestName.toLowerCase().includes(q) ||
        tx.spotName.toLowerCase().includes(q) ||
        (tx.guestPhone && tx.guestPhone.includes(q))
      );
    }
    return true;
  });

  const totalAmount = filteredTransactions.reduce((acc, curr) => acc + curr.amountSLE, 0);

  const getMethodBadge = (method: PaymentMethod) => {
    switch (method) {
      case 'orange_money':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30">
            <span>🍊</span> Orange Money SL
          </span>
        );
      case 'afrimoney':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-purple-500/10 text-purple-400 border border-purple-500/30">
            <span>🟣</span> Africell Afrimoney
          </span>
        );
      case 'card_stripe':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/30">
            <CreditCard className="w-3 h-3" /> Visa / Mastercard
          </span>
        );
      case 'bank_transfer':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-500/10 text-blue-400 border border-blue-500/30">
            <Building2 className="w-3 h-3" /> Bank Wire
          </span>
        );
      case 'cash':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            <Banknote className="w-3 h-3" /> Cash Drawer
          </span>
        );
      case 'split':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-400/10 text-amber-300 border border-amber-400/30">
            <Split className="w-3 h-3" /> Split Method
          </span>
        );
    }
  };

  const exportCSV = () => {
    const headers = ['Ref', 'Timestamp', 'Guest Name', 'Phone', 'Space', 'Amount SLE', 'Amount USD', 'Method', 'Cashier', 'Status'];
    const rows = filteredTransactions.map(t => [
      t.transactionRef,
      `"${t.timestamp}"`,
      `"${t.guestName}"`,
      `"${t.guestPhone}"`,
      `"${t.spotName}"`,
      t.amountSLE,
      t.amountUSD,
      t.method,
      `"${t.cashierName || ''}"`,
      t.status,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `tripple_a_transactions_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 uppercase font-semibold">Total Filtered Volume</span>
            <div className="text-xl font-bold text-emerald-400 font-mono mt-1">
              {formatMoney(totalAmount, currency)}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            💰
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 uppercase font-semibold">Settled Transactions</span>
            <div className="text-xl font-bold text-slate-100 font-mono mt-1">
              {filteredTransactions.length} receipts
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
            🧾
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 uppercase font-semibold">Mobile Money Share</span>
            <div className="text-xl font-bold text-amber-400 font-mono mt-1">
              {Math.round((transactions.filter(t => t.method === 'orange_money' || t.method === 'afrimoney').length / (transactions.length || 1)) * 100)}%
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
            📱
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-md flex flex-wrap items-center justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by transaction reference, guest name, phone, or space..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-10 pr-4 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-500"
          />
        </div>

        {/* Method filter */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-xs font-semibold text-slate-400">Gateway:</span>
          <select
            value={methodFilter}
            onChange={(e) => setMethodFilter(e.target.value as any)}
            className="bg-slate-950 border border-slate-700 text-slate-200 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-amber-500"
          >
            <option value="all">All Gateways</option>
            <option value="orange_money">🍊 Orange Money</option>
            <option value="afrimoney">🟣 Afrimoney</option>
            <option value="card_stripe">💳 Visa / MC</option>
            <option value="cash">💵 Cash Drawer</option>
            <option value="bank_transfer">🏦 Bank Wire</option>
            <option value="split">🔀 Split Bill</option>
          </select>

          <button
            onClick={exportCSV}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-700 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Transactions Ledger Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950/80 text-slate-400 text-[11px] uppercase tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-3.5 px-4 font-semibold">Tx Ref & Time</th>
                <th className="py-3.5 px-4 font-semibold">Guest & Phone</th>
                <th className="py-3.5 px-4 font-semibold">Lounge Area</th>
                <th className="py-3.5 px-4 font-semibold">Payment Channel</th>
                <th className="py-3.5 px-4 font-semibold text-right">Amount Settled</th>
                <th className="py-3.5 px-4 font-semibold text-center">Status</th>
                <th className="py-3.5 px-4 font-semibold text-center">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-500">
                    No transactions match your search filter.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-mono font-bold text-amber-400">{tx.transactionRef}</div>
                      <div className="text-[10px] text-slate-500">{tx.timestamp}</div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-100">{tx.guestName}</div>
                      <div className="text-[11px] font-mono text-slate-400">{tx.guestPhone}</div>
                    </td>

                    <td className="py-3 px-4">
                      <span className="text-slate-200">{tx.spotName}</span>
                    </td>

                    <td className="py-3 px-4">
                      {getMethodBadge(tx.method)}
                      {tx.splitDetails && (
                        <div className="text-[10px] text-slate-400 mt-1">
                          {tx.splitDetails.methodA} + {tx.splitDetails.methodB}
                        </div>
                      )}
                    </td>

                    <td className="py-3 px-4 text-right">
                      <div className="font-mono font-bold text-emerald-400">
                        {formatMoney(tx.amountSLE, currency, tx.amountUSD)}
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono">
                        {formatMoney(tx.amountSLE, 'SLE')}
                      </div>
                    </td>

                    <td className="py-3 px-4 text-center">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                        <CheckCircle2 className="w-3 h-3" />
                        Settled
                      </span>
                    </td>

                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => setLatestReceiptTx(tx)}
                        className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-amber-400 rounded-lg border border-slate-700 transition-colors cursor-pointer inline-flex items-center gap-1"
                        title="View Official Receipt Slip"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span className="text-[10px]">Slip</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
