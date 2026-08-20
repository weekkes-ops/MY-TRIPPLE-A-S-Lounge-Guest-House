import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { useLounge } from '../context/LoungeContext';
import { PaymentMethod } from '../types';
import { LOUNGE_INFO } from '../data/initialData';
import { formatMoney } from '../utils/formatters';
import { playBeep } from '../utils/audio';
import { 
  Smartphone, 
  CreditCard, 
  Building2, 
  Banknote, 
  Split, 
  CheckCircle2, 
  Loader2, 
  ShieldCheck, 
  ArrowRight, 
  Copy, 
  Check, 
  Lock, 
  AlertTriangle,
  QrCode,
  Send
} from 'lucide-react';

export const PaymentModal: React.FC = () => {
  const { 
    activePaymentModal, 
    closePaymentModal, 
    processPayment, 
    currency,
    staff
  } = useLounge();

  if (!activePaymentModal.isOpen) return null;

  const totalAmountSLE = activePaymentModal.amountSLE || 0;
  const totalAmountUSD = totalAmountSLE / LOUNGE_INFO.usdRate;
  const guestInitialName = activePaymentModal.guestName || 'Lounge Guest';
  const guestInitialPhone = activePaymentModal.guestPhone || '+232 76 646 324';

  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('orange_money');
  const [customerName, setCustomerName] = useState(guestInitialName);
  const [customerPhone, setCustomerPhone] = useState(guestInitialPhone);
  const [selectedCashier, setSelectedCashier] = useState('Fatima Tarawally');

  // Orange & Afrimoney USSD State
  const [ussdStage, setUssdStage] = useState<'idle' | 'pushing' | 'pin_prompt' | 'authorizing' | 'success'>('idle');
  const [ussdPin, setUssdPin] = useState('');
  const [countdown, setCountdown] = useState(45);

  // Card details state
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('884');
  const [cardName, setCardName] = useState(guestInitialName);
  const [cardProcessing, setCardProcessing] = useState(false);

  // Cash state
  const [cashTendered, setCashTendered] = useState<number>(totalAmountSLE);

  // Split state
  const [splitMethodA, setSplitMethodA] = useState<'orange_money' | 'afrimoney' | 'card_stripe'>('orange_money');
  const [splitAmountA, setSplitAmountA] = useState<number>(Math.round(totalAmountSLE / 2));
  const splitAmountB = Math.max(0, totalAmountSLE - splitAmountA);

  // Copy helper
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, fieldId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldId);
    setTimeout(() => setCopiedField(null), 2000);
  };

  // USSD Push Countdown simulator
  useEffect(() => {
    let timer: any;
    if (ussdStage === 'pushing' || ussdStage === 'pin_prompt') {
      timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [ussdStage]);

  // Execute payment completion
  const handleCompleteTransaction = async (overrideMethod?: PaymentMethod) => {
    try {
      const finalMethod = overrideMethod || selectedMethod;
      let splitDetails = undefined;

      if (finalMethod === 'split') {
        splitDetails = {
          methodA: `${splitMethodA.toUpperCase().replace('_', ' ')} (${formatMoney(splitAmountA, 'SLE')})`,
          amountA: splitAmountA,
          methodB: `Cash Drawer (${formatMoney(splitAmountB, 'SLE')})`,
          amountB: splitAmountB,
        };
      }

      await processPayment({
        spotId: activePaymentModal.spot?.id,
        spotName: activePaymentModal.spot?.name || 'Quick Counter Sale',
        guestName: customerName,
        guestPhone: customerPhone,
        amountSLE: totalAmountSLE,
        amountUSD: totalAmountUSD,
        method: finalMethod,
        cashierName: selectedCashier,
        splitDetails,
        notes: `Processed at My Tripple A's Lounge via ${finalMethod.toUpperCase()}`,
      });

      // Confetti burst
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#F59E0B', '#10B981', '#3B82F6', '#EC4899'],
        });
      } catch {}
    } catch (e) {
      console.error('Payment error', e);
    }
  };

  const handleStartOrangeUssdPush = () => {
    playBeep('ussd');
    setUssdStage('pushing');
    setCountdown(30);

    setTimeout(() => {
      setUssdStage('pin_prompt');
    }, 1800);
  };

  const handleAuthorizeUssdPin = () => {
    playBeep('click');
    setUssdStage('authorizing');

    setTimeout(() => {
      setUssdStage('success');
      playBeep('success');
      setTimeout(() => {
        handleCompleteTransaction('orange_money');
      }, 900);
    }, 1500);
  };

  const handleStartAfrimoneyPush = () => {
    playBeep('ussd');
    setUssdStage('pushing');
    setCountdown(30);

    setTimeout(() => {
      setUssdStage('pin_prompt');
    }, 1500);
  };

  const handleAuthorizeCard = () => {
    setCardProcessing(true);
    playBeep('click');

    setTimeout(() => {
      setCardProcessing(false);
      handleCompleteTransaction('card_stripe');
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden my-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-bold">
              💳
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-amber-400">
                  {activePaymentModal.spot?.code || 'POS-DIRECT'}
                </span>
                <h3 className="font-bold text-base text-slate-100">
                  {activePaymentModal.spot?.name || 'Quick Payment Terminal'}
                </h3>
              </div>
              <p className="text-xs text-slate-400">
                My Tripple A's Lounge & Guest House &bull; 26 Tiangay St, Lewabu, Bo
              </p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Amount Due</span>
            <div className="text-xl sm:text-2xl font-black text-emerald-400 font-mono">
              {formatMoney(totalAmountSLE, currency, totalAmountUSD)}
            </div>
          </div>
        </div>

        {/* Payment Channels Navigation Tabs */}
        <div className="bg-slate-950/60 p-2 border-b border-slate-800 grid grid-cols-5 gap-1.5 text-xs font-semibold">
          <button
            type="button"
            id="tab-pay-orange"
            onClick={() => {
              setSelectedMethod('orange_money');
              setUssdStage('idle');
            }}
            className={`py-2 px-1 rounded-lg flex flex-col items-center gap-1 transition-all cursor-pointer ${
              selectedMethod === 'orange_money'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <span className="text-base">🍊</span>
            <span className="truncate">Orange Money</span>
          </button>

          <button
            type="button"
            id="tab-pay-afrimoney"
            onClick={() => {
              setSelectedMethod('afrimoney');
              setUssdStage('idle');
            }}
            className={`py-2 px-1 rounded-lg flex flex-col items-center gap-1 transition-all cursor-pointer ${
              selectedMethod === 'afrimoney'
                ? 'bg-purple-600 text-white font-bold shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <span className="text-base">🟣</span>
            <span className="truncate">Afrimoney</span>
          </button>

          <button
            type="button"
            id="tab-pay-card"
            onClick={() => {
              setSelectedMethod('card_stripe');
              setUssdStage('idle');
            }}
            className={`py-2 px-1 rounded-lg flex flex-col items-center gap-1 transition-all cursor-pointer ${
              selectedMethod === 'card_stripe'
                ? 'bg-sky-500 text-slate-950 font-bold shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <CreditCard className="w-4 h-4" />
            <span className="truncate">Card (Visa/MC)</span>
          </button>

          <button
            type="button"
            id="tab-pay-cash"
            onClick={() => {
              setSelectedMethod('cash');
              setUssdStage('idle');
            }}
            className={`py-2 px-1 rounded-lg flex flex-col items-center gap-1 transition-all cursor-pointer ${
              selectedMethod === 'cash'
                ? 'bg-emerald-500 text-slate-950 font-bold shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Banknote className="w-4 h-4" />
            <span className="truncate">Cash Drawer</span>
          </button>

          <button
            type="button"
            id="tab-pay-split"
            onClick={() => {
              setSelectedMethod('split');
              setUssdStage('idle');
            }}
            className={`py-2 px-1 rounded-lg flex flex-col items-center gap-1 transition-all cursor-pointer ${
              selectedMethod === 'split'
                ? 'bg-amber-400 text-slate-950 font-bold shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Split className="w-4 h-4" />
            <span className="truncate">Split Bill</span>
          </button>
        </div>

        {/* Tab Body Content */}
        <div className="p-5 space-y-4">
          {/* Guest Details Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-950/40 p-3 rounded-xl border border-slate-800/80 text-xs">
            <div>
              <label className="block text-slate-400 mb-1 font-medium">Guest Name</label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-slate-200 font-semibold focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1 font-medium">Guest Phone (SL +232)</label>
              <input
                type="text"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-slate-200 font-mono focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1 font-medium">Cashier on Duty</label>
              <select
                value={selectedCashier}
                onChange={(e) => setSelectedCashier(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-slate-200 font-semibold focus:outline-none focus:border-amber-500"
              >
                {staff.map(s => (
                  <option key={s.id} value={s.name}>{s.name} ({s.role.split(' ')[0]})</option>
                ))}
              </select>
            </div>
          </div>

          {/* TAB 1: ORANGE MONEY SIERRA LEONE */}
          {selectedMethod === 'orange_money' && (
            <div className="space-y-4">
              <div className="bg-amber-950/20 border border-amber-500/30 rounded-xl p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center font-black text-slate-950 text-xl shadow-lg">
                    OM
                  </div>
                  <div>
                    <h4 className="font-bold text-amber-300 text-sm">Orange Money Sierra Leone (USSD Gateway)</h4>
                    <p className="text-xs text-slate-300">
                      Merchant ID: <strong className="text-amber-400 font-mono">{LOUNGE_INFO.orangeMerchantCode}</strong> &bull; Channel: #144#
                    </p>
                  </div>
                </div>

                <div className="text-right hidden sm:block">
                  <span className="text-[10px] text-slate-400 uppercase">USSD String</span>
                  <div className="font-mono text-xs text-amber-400 bg-slate-950 px-2 py-1 rounded border border-slate-800">
                    *144*2*{LOUNGE_INFO.orangeMerchantCode}*{totalAmountSLE}#
                  </div>
                </div>
              </div>

              {/* Interactive Phone Simulation Screen */}
              {ussdStage === 'idle' ? (
                <div className="bg-slate-950 rounded-xl p-5 border border-slate-800 text-center space-y-3">
                  <Smartphone className="w-10 h-10 text-amber-400 mx-auto" />
                  <div>
                    <h5 className="text-sm font-bold text-slate-100">Send Direct SIM USSD Push to Guest Phone</h5>
                    <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
                      Will initiate instant mobile prompt to <span className="font-mono text-amber-400 font-bold">{customerPhone}</span> for <span className="font-bold text-emerald-400 font-mono">NLe {totalAmountSLE.toLocaleString()}</span>.
                    </p>
                  </div>

                  <button
                    type="button"
                    id="btn-trigger-om-push"
                    onClick={handleStartOrangeUssdPush}
                    className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-sm px-6 py-2.5 rounded-xl shadow-lg transition-all active:scale-95 cursor-pointer inline-flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send USSD Push Prompt (*144#)</span>
                  </button>
                </div>
              ) : (
                <div className="bg-slate-950 rounded-xl p-5 border-2 border-amber-500/40 space-y-4">
                  {/* Mobile Simulated Screen */}
                  <div className="max-w-sm mx-auto bg-slate-900 border-2 border-slate-700 rounded-2xl p-4 shadow-2xl space-y-3">
                    <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 pb-2">
                      <span className="flex items-center gap-1 font-bold text-amber-400">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                        Orange SIM Push Active
                      </span>
                      <span className="font-mono text-amber-300">{countdown}s</span>
                    </div>

                    <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center space-y-1.5">
                      <div className="text-xs text-slate-400">Merchant Payment Request</div>
                      <div className="text-sm font-bold text-slate-100">MY TRIPPLE A'S LOUNGE (BO)</div>
                      <div className="text-base font-black text-emerald-400 font-mono">
                        NLe {totalAmountSLE.toLocaleString()}
                      </div>
                    </div>

                    {ussdStage === 'pushing' && (
                      <div className="py-4 text-center space-y-2">
                        <Loader2 className="w-6 h-6 text-amber-400 animate-spin mx-auto" />
                        <p className="text-xs text-slate-300">Pinging Orange SL telecom switch...</p>
                      </div>
                    )}

                    {ussdStage === 'pin_prompt' && (
                      <div className="space-y-3">
                        <label className="block text-center text-xs text-slate-300 font-medium">
                          Enter 4-Digit Orange Money Secret PIN
                        </label>
                        <input
                          type="password"
                          maxLength={4}
                          placeholder="••••"
                          value={ussdPin}
                          onChange={(e) => setUssdPin(e.target.value)}
                          className="w-32 mx-auto block bg-slate-950 border border-amber-500/60 text-center text-lg font-mono tracking-widest text-amber-400 rounded-lg py-1.5 focus:outline-none"
                        />

                        <button
                          type="button"
                          id="btn-confirm-pin"
                          onClick={handleAuthorizeUssdPin}
                          className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs py-2 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          <ShieldCheck className="w-4 h-4" />
                          <span>Authorize NLe {totalAmountSLE.toLocaleString()}</span>
                        </button>
                      </div>
                    )}

                    {ussdStage === 'authorizing' && (
                      <div className="py-4 text-center space-y-2">
                        <Loader2 className="w-6 h-6 text-emerald-400 animate-spin mx-auto" />
                        <p className="text-xs text-emerald-400 font-bold">Verifying wallet balance & ledger...</p>
                      </div>
                    )}

                    {ussdStage === 'success' && (
                      <div className="py-4 text-center space-y-2 text-emerald-400">
                        <CheckCircle2 className="w-8 h-8 mx-auto" />
                        <p className="text-xs font-bold">Payment Verified & Settled!</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: AFRIMONEY (AFRICELL) */}
          {selectedMethod === 'afrimoney' && (
            <div className="space-y-4">
              <div className="bg-purple-950/20 border border-purple-500/30 rounded-xl p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-purple-600 flex items-center justify-center font-black text-white text-xl shadow-lg">
                    AFM
                  </div>
                  <div>
                    <h4 className="font-bold text-purple-300 text-sm">Africell Afrimoney Sierra Leone</h4>
                    <p className="text-xs text-slate-300">
                      Merchant ID: <strong className="text-purple-400 font-mono">{LOUNGE_INFO.afrimoneyMerchantCode}</strong> &bull; Channel: *161#
                    </p>
                  </div>
                </div>

                <div className="text-right hidden sm:block">
                  <span className="text-[10px] text-slate-400 uppercase">USSD String</span>
                  <div className="font-mono text-xs text-purple-300 bg-slate-950 px-2 py-1 rounded border border-slate-800">
                    *161*1*{LOUNGE_INFO.afrimoneyMerchantCode}*{totalAmountSLE}#
                  </div>
                </div>
              </div>

              {ussdStage === 'idle' ? (
                <div className="bg-slate-950 rounded-xl p-5 border border-slate-800 text-center space-y-3">
                  <Smartphone className="w-10 h-10 text-purple-400 mx-auto" />
                  <div>
                    <h5 className="text-sm font-bold text-slate-100">Send Africell Afrimoney Push</h5>
                    <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
                      Initiate instant *161# push to <span className="font-mono text-purple-400 font-bold">{customerPhone}</span>.
                    </p>
                  </div>

                  <button
                    type="button"
                    id="btn-trigger-afm-push"
                    onClick={handleStartAfrimoneyPush}
                    className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white font-black text-sm px-6 py-2.5 rounded-xl shadow-lg transition-all cursor-pointer inline-flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Afrimoney Prompt (*161#)</span>
                  </button>
                </div>
              ) : (
                <div className="bg-slate-950 rounded-xl p-5 border border-purple-500/40 text-center space-y-3">
                  <Loader2 className="w-6 h-6 text-purple-400 animate-spin mx-auto" />
                  <p className="text-xs text-slate-200">Africell SIM session response acknowledged.</p>
                  <button
                    type="button"
                    onClick={() => handleCompleteTransaction('afrimoney')}
                    className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs px-5 py-2 rounded-lg cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Confirm Verified Settlement</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: CREDIT / DEBIT CARD */}
          {selectedMethod === 'card_stripe' && (
            <div className="space-y-4">
              {/* 3D Visual Card Mockup */}
              <div className="max-w-md mx-auto bg-gradient-to-tr from-slate-950 via-slate-800 to-amber-950/60 p-5 rounded-2xl border border-amber-500/40 shadow-xl space-y-4 text-white relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <div className="w-8 h-6 rounded bg-amber-400/80 flex items-center justify-center font-bold text-[10px] text-slate-950">
                      CHIP
                    </div>
                    <span className="text-[10px] tracking-widest text-slate-400 font-mono">CONTACTLESS</span>
                  </div>
                  <span className="font-serif italic font-bold text-amber-400 text-sm">VISA / Mastercard</span>
                </div>

                <div className="font-mono text-base sm:text-lg tracking-widest text-slate-100 font-bold py-1">
                  {cardNumber}
                </div>

                <div className="flex items-end justify-between text-xs">
                  <div>
                    <div className="text-[9px] uppercase text-slate-400">Cardholder</div>
                    <div className="font-bold tracking-wider uppercase text-slate-200">{cardName || 'GUEST'}</div>
                  </div>

                  <div>
                    <div className="text-[9px] uppercase text-slate-400">Expires</div>
                    <div className="font-mono font-bold text-slate-200">{cardExpiry}</div>
                  </div>
                </div>
              </div>

              {/* Input fields */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="col-span-2">
                  <label className="block text-slate-400 mb-1 font-medium">Card Number</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 font-mono focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Expiry Date</label>
                  <input
                    type="text"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 font-mono focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-medium">CVV / CVC</label>
                  <input
                    type="password"
                    maxLength={4}
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 font-mono focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <button
                type="button"
                id="btn-process-card-pay"
                disabled={cardProcessing}
                onClick={handleAuthorizeCard}
                className="w-full bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 text-slate-950 font-black text-sm py-2.5 rounded-xl shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                {cardProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Verifying 3D Secure Gateway...</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Pay {formatMoney(totalAmountSLE, currency, totalAmountUSD)} via Card</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* TAB 4: CASH DRAWER */}
          {selectedMethod === 'cash' && (
            <div className="space-y-4">
              <div className="bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">Total Bill Amount:</span>
                  <span className="font-mono text-base font-bold text-emerald-400">
                    {formatMoney(totalAmountSLE, 'SLE')}
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Cash Tendered by Guest (NLe)
                  </label>
                  <input
                    type="number"
                    value={cashTendered}
                    onChange={(e) => setCashTendered(parseFloat(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-lg font-bold font-mono text-emerald-400 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                {/* Quick denomination buttons */}
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[11px] text-slate-400">Quick Tender:</span>
                  {[totalAmountSLE, Math.ceil(totalAmountSLE / 50) * 50, Math.ceil(totalAmountSLE / 100) * 100, Math.ceil(totalAmountSLE / 500) * 500].map((val, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCashTendered(val)}
                      className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-mono border border-slate-700 cursor-pointer"
                    >
                      NLe {val}
                    </button>
                  ))}
                </div>

                {/* Change return calculation */}
                <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300">Change Due to Customer:</span>
                  <span className={`font-mono text-lg font-black ${
                    cashTendered >= totalAmountSLE ? 'text-amber-400' : 'text-rose-400'
                  }`}>
                    {cashTendered >= totalAmountSLE 
                      ? formatMoney(cashTendered - totalAmountSLE, 'SLE')
                      : `Short by ${formatMoney(totalAmountSLE - cashTendered, 'SLE')}`
                    }
                  </span>
                </div>
              </div>

              <button
                type="button"
                id="btn-confirm-cash-pay"
                disabled={cashTendered < totalAmountSLE}
                onClick={() => handleCompleteTransaction('cash')}
                className={`w-full font-black text-sm py-2.5 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 ${
                  cashTendered >= totalAmountSLE
                    ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 cursor-pointer'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                }`}
              >
                <Banknote className="w-4 h-4" />
                <span>Accept Cash & Open Drawer</span>
              </button>
            </div>
          )}

          {/* TAB 5: SPLIT BILL */}
          {selectedMethod === 'split' && (
            <div className="space-y-4">
              <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 space-y-3 text-xs">
                <div className="flex items-center justify-between text-slate-400">
                  <span>Total Bill to Split:</span>
                  <span className="font-mono text-sm font-bold text-slate-200">{formatMoney(totalAmountSLE, 'SLE')}</span>
                </div>

                {/* Split Part A */}
                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-amber-400">Portion 1 (Digital Mobile Money / Card)</span>
                    <select
                      value={splitMethodA}
                      onChange={(e) => setSplitMethodA(e.target.value as any)}
                      className="bg-slate-950 border border-slate-700 text-slate-200 rounded px-2 py-1 text-xs"
                    >
                      <option value="orange_money">Orange Money SL</option>
                      <option value="afrimoney">Africell Afrimoney</option>
                      <option value="card_stripe">Visa / Mastercard</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 mb-0.5">Amount for Portion 1 (NLe)</label>
                    <input
                      type="number"
                      max={totalAmountSLE}
                      min={0}
                      value={splitAmountA}
                      onChange={(e) => setSplitAmountA(parseFloat(e.target.value) || 0)}
                      className="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 font-mono text-amber-400 font-bold"
                    />
                  </div>
                </div>

                {/* Split Part B */}
                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-emerald-400">Portion 2 (Cash in Hand)</span>
                    <p className="text-[11px] text-slate-400">Remaining balance collected in cash</p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-base font-black text-emerald-400">
                      {formatMoney(splitAmountB, 'SLE')}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                id="btn-confirm-split-pay"
                onClick={() => handleCompleteTransaction('split')}
                className="w-full bg-gradient-to-r from-amber-500 to-emerald-500 hover:from-amber-400 hover:to-emerald-400 text-slate-950 font-black text-sm py-2.5 rounded-xl shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Split className="w-4 h-4" />
                <span>Confirm Multi-Channel Split Settlement</span>
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>End-to-End Encrypted POS Gateway</span>
          </div>

          <button
            type="button"
            onClick={closePaymentModal}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
