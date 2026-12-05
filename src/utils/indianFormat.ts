import type { DocumentData, LineItem } from '../types/document';

export const INDIAN_STATES: Array<{ code: string; name: string }> = [
  { code: '01', name: 'Jammu & Kashmir' },
  { code: '02', name: 'Himachal Pradesh' },
  { code: '03', name: 'Punjab' },
  { code: '04', name: 'Chandigarh' },
  { code: '05', name: 'Uttarakhand' },
  { code: '06', name: 'Haryana' },
  { code: '07', name: 'Delhi' },
  { code: '08', name: 'Rajasthan' },
  { code: '09', name: 'Uttar Pradesh' },
  { code: '10', name: 'Bihar' },
  { code: '11', name: 'Sikkim' },
  { code: '12', name: 'Arunachal Pradesh' },
  { code: '13', name: 'Nagaland' },
  { code: '14', name: 'Manipur' },
  { code: '15', name: 'Mizoram' },
  { code: '16', name: 'Tripura' },
  { code: '17', name: 'Meghalaya' },
  { code: '18', name: 'Assam' },
  { code: '19', name: 'West Bengal' },
  { code: '20', name: 'Jharkhand' },
  { code: '21', name: 'Odisha' },
  { code: '22', name: 'Chhattisgarh' },
  { code: '23', name: 'Madhya Pradesh' },
  { code: '24', name: 'Gujarat' },
  { code: '26', name: 'Dadra & Nagar Haveli and Daman & Diu' },
  { code: '27', name: 'Maharashtra' },
  { code: '29', name: 'Karnataka' },
  { code: '30', name: 'Goa' },
  { code: '31', name: 'Lakshadweep' },
  { code: '32', name: 'Kerala' },
  { code: '33', name: 'Tamil Nadu' },
  { code: '34', name: 'Puducherry' },
  { code: '35', name: 'Andaman & Nicobar Islands' },
  { code: '36', name: 'Telangana' },
  { code: '37', name: 'Andhra Pradesh' },
  { code: '38', name: 'Ladakh' },
];

export function formatTodayDDMMYYYY(offsetDays = 0): string {
  const d = new Date();
  if (offsetDays !== 0) d.setDate(d.getDate() + offsetDays);
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

export function formatTodayDDMMMYYYY(offsetDays = 0): string {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const d = new Date();
  if (offsetDays !== 0) d.setDate(d.getDate() + offsetDays);
  const dd = String(d.getDate()).padStart(2, '0');
  const mmm = months[d.getMonth()];
  const yyyy = d.getFullYear();
  return `${dd} ${mmm} ${yyyy}`;
}

export function formatIndianNumber(value: number, decimals = 2): string {
  const fixed = (Number.isFinite(value) ? value : 0).toFixed(decimals);
  const [intPart, decPart] = fixed.split('.');
  const isNegative = intPart.startsWith('-');
  const digits = isNegative ? intPart.slice(1) : intPart;

  if (digits.length <= 3) {
    return `${isNegative ? '-' : ''}${digits}${decimals > 0 ? '.' + decPart : ''}`;
  }

  const lastThree = digits.slice(-3);
  const otherDigits = digits.slice(0, -3);
  const formattedOther = otherDigits.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return `${isNegative ? '-' : ''}${formattedOther},${lastThree}${decimals > 0 ? '.' + decPart : ''}`;
}

export function formatINR(value: number): string {
  return `₹${formatIndianNumber(value, 2)}`;
}

const ONES = [
  '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
  'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
  'Seventeen', 'Eighteen', 'Nineteen',
];

const TENS = [
  '', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety',
];

function twoDigitsToWords(n: number): string {
  if (n === 0) return '';
  if (n < 20) return ONES[n];
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  return ones > 0 ? `${TENS[tens]}-${ONES[ones]}` : TENS[tens];
}

function threeDigitsToWords(n: number): string {
  const hundred = Math.floor(n / 100);
  const rest = n % 100;
  const parts: string[] = [];
  if (hundred > 0) parts.push(`${ONES[hundred]} Hundred`);
  if (rest > 0) parts.push(twoDigitsToWords(rest));
  return parts.join(' ');
}

export function numberToIndianRupeesWords(amount: number): string {
  const rounded = Math.round((Number.isFinite(amount) ? amount : 0) * 100) / 100;
  const rupees = Math.floor(rounded);
  const paise = Math.round((rounded - rupees) * 100);

  if (rupees === 0 && paise === 0) {
    return 'Indian Rupee Zero Only';
  }

  const convertInt = (n: number): string => {
    if (n === 0) return '';
    const crore = Math.floor(n / 10000000);
    const lakh = Math.floor((n % 10000000) / 100000);
    const thousand = Math.floor((n % 100000) / 1000);
    const rest = n % 1000;

    const parts: string[] = [];
    if (crore > 0) parts.push(`${convertInt(crore)} Crore`);
    if (lakh > 0) parts.push(`${twoDigitsToWords(lakh)} Lakh`);
    if (thousand > 0) parts.push(`${twoDigitsToWords(thousand)} Thousand`);
    if (rest > 0) parts.push(threeDigitsToWords(rest));
    return parts.join(' ');
  };

  let result = `Indian Rupee ${convertInt(rupees)}`;
  if (paise > 0) {
    result += ` and ${twoDigitsToWords(paise)} Paise`;
  }
  return `${result} Only`;
}

export interface ComputedItem extends LineItem {
  amount: number;
  cgstRate: number;
  cgstAmount: number;
  sgstRate: number;
  sgstAmount: number;
  igstRate: number;
  igstAmount: number;
  totalTax: number;
  lineTotal: number;
}

export interface ComputedTotals {
  isInterstate: boolean;
  items: ComputedItem[];
  subTotal: number;
  discount: number;
  taxableAmount: number;
  cgstTotal: number;
  sgstTotal: number;
  igstTotal: number;
  taxGroups: Array<{ label: string; amount: number }>;
  grandTotal: number;
  totalInWords: string;
}

export function computeDocumentTotals(doc: DocumentData): ComputedTotals {
  const isInterstate = doc.taxMode === 'igst';

  const items: ComputedItem[] = doc.items.map((item) => {
    const amount = (item.qty || 0) * (item.rate || 0);
    const gst = item.gstRate || 0;
    if (isInterstate) {
      const igstAmount = (amount * gst) / 100;
      return {
        ...item,
        amount,
        cgstRate: 0,
        cgstAmount: 0,
        sgstRate: 0,
        sgstAmount: 0,
        igstRate: gst,
        igstAmount,
        totalTax: igstAmount,
        lineTotal: amount + igstAmount,
      };
    } else {
      const halfRate = gst / 2;
      const cgstAmount = (amount * halfRate) / 100;
      const sgstAmount = (amount * halfRate) / 100;
      return {
        ...item,
        amount,
        cgstRate: halfRate,
        cgstAmount,
        sgstRate: halfRate,
        sgstAmount,
        igstRate: 0,
        igstAmount: 0,
        totalTax: cgstAmount + sgstAmount,
        lineTotal: amount + cgstAmount + sgstAmount,
      };
    }
  });

  const subTotal = items.reduce((s, i) => s + i.amount, 0);
  const discount = Math.max(0, Math.min(subTotal, doc.discount || 0));
  const taxableAmount = Math.max(0, subTotal - discount);
  const discountFactor = subTotal > 0 ? taxableAmount / subTotal : 1;

  const cgstTotal = items.reduce((s, i) => s + i.cgstAmount, 0) * discountFactor;
  const sgstTotal = items.reduce((s, i) => s + i.sgstAmount, 0) * discountFactor;
  const igstTotal = items.reduce((s, i) => s + i.igstAmount, 0) * discountFactor;

  const taxGroupMap = new Map<string, number>();
  for (const item of items) {
    if (isInterstate && item.igstRate > 0) {
      const key = `IGST${item.igstRate} (${item.igstRate}%)`;
      taxGroupMap.set(key, (taxGroupMap.get(key) || 0) + item.igstAmount * discountFactor);
    } else if (!isInterstate && item.gstRate > 0) {
      const half = item.gstRate / 2;
      const cKey = `CGST${half} (${half}%)`;
      const sKey = `SGST${half} (${half}%)`;
      taxGroupMap.set(cKey, (taxGroupMap.get(cKey) || 0) + item.cgstAmount * discountFactor);
      taxGroupMap.set(sKey, (taxGroupMap.get(sKey) || 0) + item.sgstAmount * discountFactor);
    }
  }

  const taxGroups = Array.from(taxGroupMap.entries()).map(([label, amount]) => ({
    label,
    amount,
  }));

  const grandTotal = taxableAmount + cgstTotal + sgstTotal + igstTotal;

  return {
    isInterstate,
    items,
    subTotal,
    discount,
    taxableAmount,
    cgstTotal,
    sgstTotal,
    igstTotal,
    taxGroups,
    grandTotal,
    totalInWords: numberToIndianRupeesWords(grandTotal),
  };
}
