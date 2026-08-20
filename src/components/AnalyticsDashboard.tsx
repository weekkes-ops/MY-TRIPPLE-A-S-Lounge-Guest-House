import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { useLounge } from '../context/LoungeContext';
import { HOURLY_SALES_TREND, REVENUE_BY_CATEGORY, PAYMENT_METHOD_STATS } from '../data/initialData';
import { formatMoney } from '../utils/formatters';
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  Smartphone, 
  Clock, 
  BedDouble, 
  Award,
  Sparkles
} from 'lucide-react';

export const AnalyticsDashboard: React.FC = () => {
  const { transactions, spots, staff, currency } = useLounge();

  const totalSalesSLE = transactions.reduce((acc, curr) => acc + curr.amountSLE, 0);
  const avgOrderValueSLE = Math.round(totalSalesSLE / (transactions.length || 1));
  const mobileMoneyCount = transactions.filter(t => t.method === 'orange_money' || t.method === 'afrimoney').length;
  const mobileSharePercent = Math.round((mobileMoneyCount / (transactions.length || 1)) * 100);

  // Dynamic dynamic payment distribution
  const paymentStats = [
    { name: 'Orange Money SL', value: transactions.filter(t => t.method === 'orange_money').length || 12, color: '#F59E0B' },
    { name: 'Afrimoney (Africell)', value: transactions.filter(t => t.method === 'afrimoney').length || 7, color: '#9333EA' },
    { name: 'Cards (Visa/MC)', value: transactions.filter(t => t.method === 'card_stripe').length || 4, color: '#0EA5E9' },
    { name: 'Cash Register', value: transactions.filter(t => t.method === 'cash').length || 5, color: '#10B981' },
    { name: 'Split / Other', value: transactions.filter(t => t.method === 'split' || t.method === 'bank_transfer').length || 2, color: '#F43F5E' },
  ];

  return (
    <div className="space-y-6">
      {/* Top 4 KPI Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="uppercase font-semibold">Gross Daily Sales</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-emerald-400 font-mono mt-1">
            {formatMoney(totalSalesSLE, currency)}
          </div>
          <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
            <span className="text-emerald-400 font-bold">+18.4%</span> vs yesterday's Bo weekend rush
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="uppercase font-semibold">Avg Ticket / Tab</span>
            <DollarSign className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-amber-400 font-mono mt-1">
            {formatMoney(avgOrderValueSLE, currency)}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            Across {transactions.length} table & room sessions
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="uppercase font-semibold">Mobile Money Ratio</span>
            <Smartphone className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-2xl font-black text-sky-400 font-mono mt-1">
            {mobileSharePercent}%
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            Orange Money & Afrimoney combined
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="uppercase font-semibold">Guest Suite RevPAR</span>
            <BedDouble className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-black text-purple-400 font-mono mt-1">
            {formatMoney(850, currency)}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            4 / 5 rooms booked tonight
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Hourly Trend Chart (7 cols) */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>Hourly Revenue Flow (Nightlife Velocity)</span>
              </h3>
              <p className="text-xs text-slate-400">26 Tiangay St, Bo peak rush traffic</p>
            </div>
            <span className="text-xs bg-slate-800 text-slate-300 px-2.5 py-1 rounded-md border border-slate-700">
              Live Feed
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={HOURLY_SALES_TREND} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="time" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '8px', color: '#F1F5F9' }}
                  formatter={(value: any) => [`NLe ${Number(value).toLocaleString()}`, 'Sales']}
                />
                <Area type="monotone" dataKey="salesSLE" stroke="#F59E0B" strokeWidth={2.5} fillOpacity={1} fill="url(#salesGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Payment Channels Pie Breakdown (5 cols) */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-md space-y-4">
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-1.5">
              <Smartphone className="w-4 h-4 text-emerald-400" />
              <span>Payment Channel Settlement Share</span>
            </h3>
            <p className="text-xs text-slate-400">Orange Money vs Afrimoney vs Card vs Cash</p>
          </div>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={paymentStats}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {paymentStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '8px', color: '#F1F5F9' }}
                  formatter={(val: any) => [`${val} Transactions`, 'Volume']}
                />
                <Legend 
                  wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                  formatter={(value) => <span className="text-slate-300">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue by Category Bar (12 cols) */}
        <div className="lg:col-span-12 bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-100">Category Sales Breakdown (NLe)</h3>
              <p className="text-xs text-slate-400">Comparing Cocktails, Kitchen Grill, Bottle Service, Rooms & Shisha</p>
            </div>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REVENUE_BY_CATEGORY} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="category" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '8px', color: '#F1F5F9' }}
                  formatter={(value: any) => [`NLe ${Number(value).toLocaleString()}`, 'Total Revenue']}
                />
                <Bar dataKey="salesSLE" fill="#38BDF8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
