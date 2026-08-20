import React, { useState } from 'react';
import { useLounge } from '../context/LoungeContext';
import { LOUNGE_INFO } from '../data/initialData';
import { formatMoney } from '../utils/formatters';
import { 
  Printer, 
  Share2, 
  Copy, 
  Check, 
  QrCode, 
  ShieldCheck, 
  CheckCircle2, 
  X,
  MessageSquare,
  Sparkles
} from 'lucide-react';

export const ReceiptModal: React.FC = () => {
  const { latestReceiptTx, setLatestReceiptTx, currency } = useLounge();
  const [copied, setCopied] = useState(false);
  const [smsSent, setSmsSent] = useState(false);

  if (!latestReceiptTx) return null;

  const handlePrint = () => {
    window.print();
  };

  const receiptSummaryText = `🌴 MY TRIPPLE A'S LOUNGE & GUEST HOUSE (BO)
📍 26 Tiangay St, Lewabu, Bo (Behind Musa St. Market)
🧾 Ref: ${latestReceiptTx.transactionRef}
📅 Date: ${latestReceiptTx.timestamp}
👤 Guest: ${latestReceiptTx.guestName}
🪑 Space: ${latestReceiptTx.spotName}
💰 Total Paid: NLe ${latestReceiptTx.amountSLE.toLocaleString()} (approx $${latestReceiptTx.amountUSD.toFixed(2)})
💳 Gateway: ${latestReceiptTx.method.toUpperCase().replace('_', ' ')}
🔑 Verification Code: ${latestReceiptTx.verificationCode}
Thank you for relaxing at My Tripple A's!`;

  const handleCopyText = () => {
    navigator.clipboard.writeText(receiptSummaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSimulateSMS = () => {
    setSmsSent(true);
    setTimeout(() => setSmsSent(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full shadow-2xl overflow-hidden my-auto">
        {/* Top bar with close button */}
        <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
          <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            <span>Transaction Settled Successfully</span>
          </span>
          <button
            onClick={() => setLatestReceiptTx(null)}
            className="text-slate-400 hover:text-slate-200 text-xs font-bold p-1 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Receipt Paper Card */}
        <div className="p-6 bg-slate-900 space-y-4 text-slate-200">
          <div className="bg-slate-950 rounded-xl p-5 border border-slate-800 font-mono text-xs space-y-3 relative shadow-inner">
            {/* Business Header */}
            <div className="text-center space-y-1 pb-3 border-b border-dashed border-slate-800">
              <div className="font-serif font-black text-base text-amber-400 tracking-wider">
                MY TRIPPLE A'S
              </div>
              <div className="text-[11px] font-semibold text-slate-300">
                Lounge & Guest House
              </div>
              <div className="text-[10px] text-slate-400">
                26 Tiangay Street, Lewabu, Bo
              </div>
              <div className="text-[9px] text-slate-500">
                Behind Musa St. Market, Bo - Kenema Highway
              </div>
              <div className="text-[9px] text-slate-500">
                Tel: +232 76 646 324 / +232 76 665 910
              </div>
            </div>

            {/* Receipt Metadata */}
            <div className="space-y-1 text-[11px] py-1 border-b border-dashed border-slate-800">
              <div className="flex justify-between">
                <span className="text-slate-500">Receipt Ref:</span>
                <span className="font-bold text-amber-400">{latestReceiptTx.transactionRef}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Date/Time:</span>
                <span className="text-slate-300">{latestReceiptTx.timestamp}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Cashier:</span>
                <span className="text-slate-300">{latestReceiptTx.cashierName || 'Staff'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Guest:</span>
                <span className="text-slate-200 font-bold">{latestReceiptTx.guestName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Table / Space:</span>
                <span className="text-slate-300">{latestReceiptTx.spotName}</span>
              </div>
            </div>

            {/* Total Paid Row */}
            <div className="py-2 border-b border-dashed border-slate-800 space-y-1">
              <div className="flex justify-between items-baseline">
                <span className="font-bold text-xs uppercase text-slate-300">Amount Settled:</span>
                <span className="font-bold text-base text-emerald-400">
                  {formatMoney(latestReceiptTx.amountSLE, 'SLE')}
                </span>
              </div>
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>Equivalent in USD:</span>
                <span>{formatMoney(latestReceiptTx.amountSLE, 'USD', latestReceiptTx.amountUSD)}</span>
              </div>
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>Payment Method:</span>
                <span className="uppercase text-amber-300 font-bold">
                  {latestReceiptTx.method.replace('_', ' ')}
                </span>
              </div>
              {latestReceiptTx.ussdRef && (
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>USSD Push Token:</span>
                  <span>{latestReceiptTx.ussdRef}</span>
                </div>
              )}
            </div>

            {/* Digital Security Verification Stamp */}
            <div className="pt-2 flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="text-[10px] text-slate-500">Security Verification:</div>
                <div className="text-xs font-bold text-slate-300 tracking-wider">
                  AUTH #{latestReceiptTx.verificationCode}
                </div>
                <div className="text-[9px] text-emerald-400 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  <span>Tamper-Proof Ledger</span>
                </div>
              </div>

              {/* Mock QR Code */}
              <div className="w-12 h-12 bg-white rounded p-1 flex items-center justify-center shrink-0">
                <QrCode className="w-10 h-10 text-slate-950" />
              </div>
            </div>

            <div className="text-center pt-2 text-[10px] text-slate-500">
              ~ Thank you for your patronage &bull; See you again ~
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handlePrint}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold py-2.5 px-3 rounded-xl border border-slate-700 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-amber-400" />
                <span>Print Receipt</span>
              </button>

              <button
                type="button"
                onClick={handleCopyText}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold py-2.5 px-3 rounded-xl border border-slate-700 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                <span>{copied ? 'Copied!' : 'Copy Summary'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleSimulateSMS}
              className="w-full bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-slate-950 text-xs font-bold py-2.5 rounded-xl shadow-md flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>
                {smsSent ? '✓ SMS Sent to ' + latestReceiptTx.guestPhone : 'Send e-Receipt SMS to ' + latestReceiptTx.guestPhone}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
