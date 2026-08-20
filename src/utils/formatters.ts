import { Currency } from '../types';
import { LOUNGE_INFO } from '../data/initialData';

export function formatCurrencySLE(amount: number): string {
  return `NLe ${new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)}`;
}

export function formatCurrencyUSD(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatMoney(amountSLE: number, currency: Currency = 'SLE', customUSD?: number): string {
  if (currency === 'USD') {
    const usd = customUSD !== undefined ? customUSD : amountSLE / LOUNGE_INFO.usdRate;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(usd);
  }

  // Format in Sierra Leone New Leones (NLe / SLE)
  return `NLe ${new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amountSLE)}`;
}

export function formatPhoneNumber(phone: string): string {
  if (!phone) return '';
  return phone.trim();
}

export function formatTime(isoOrTimeStr: string): string {
  if (!isoOrTimeStr) return '';
  if (isoOrTimeStr.length <= 5 && isoOrTimeStr.includes(':')) {
    return isoOrTimeStr;
  }
  try {
    const d = new Date(isoOrTimeStr);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return isoOrTimeStr;
  }
}

export function generateVerificationCode(): string {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

export function generateTxRef(prefix: string = 'TX'): string {
  const randomNum = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}-BO-${randomNum}`;
}
