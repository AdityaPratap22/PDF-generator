import type { DocumentData, DocumentType } from '../types/document';
import { formatTodayDDMMMYYYY, formatTodayDDMMYYYY } from '../utils/indianFormat';
import logoUrl from '../assets/logo.png';

export const DEFAULT_LOGO_SVG = logoUrl;

export const DELIVERY_CHALLAN_DEMO_TERMS =
  '1. Purpose & Ownership: The goods dispatched under this challan are strictly for Demonstration purposes only and are NOT FOR SALE. Ownership of the goods shall remain solely with Zohan Enterprises.\n2. Return Timeline: The demonstration unit must be returned in its original working condition and packaging.\n3. Damage & Liability: The consignee (receiver) shall be fully responsible for the safe custody of the goods. Any physical damage, theft, or loss while in the consignee\'s possession will be billed to the consignee at the full declared value.\n4. Conversion to Sale: In case the consignee decides to retain or purchase the unit, a formal Purchase Order must be issued, against which a valid GST Tax Invoice will be raised.\nShipping Charges : As Per Actual\nGST: As Per Government Norms.\nNote: Sold Material Not Be Taken Back.';

export function buildChallanPoTerms(poNumber = '072627BO0675', dateStr = '29/10/2026'): string {
  const cleanPo = poNumber.trim() || '________';
  const cleanDate = dateStr.trim() || '________';
  return `This delivery is made against Purchase Order No. ${cleanPo} dated ${cleanDate}.\nThe material dispatched under this Delivery Challan is part of the total quantity ordered under the above-mentioned Purchase Order.\nThis is a partial delivery. The balance quantity shall be supplied separately as per the mutually agreed delivery schedule.\nThis Delivery Challan is issued for material movement purposes only and shall not be treated as a Tax Invoice.\nThe recipient is requested to verify the material quantity and condition at the time of delivery.\nShipping Charges : As Per Actual\nGST: As Per Government Norms.`;
}

export interface OfficeBranch {
  id: string;
  label: string;
  name: string;
  address: string;
  gstin: string;
  stateCode: string;
  stateName: string;
  bankName: string;
  accountNo: string;
  ifsc: string;
}

export const OFFICE_BRANCHES: OfficeBranch[] = [
  {
    id: 'noida',
    label: 'Noida Branch',
    name: 'ZOHAN ENTERPRISES',
    address:
      'Ground Floor, Plot No. A-279, T.P. Nagar\nSector 69, Noida\nDistrict: Gautam Buddha Nagar\nState: Uttar Pradesh\nPIN Code: 201309',
    gstin: '09AFKPA1191F1ZP',
    stateCode: '09',
    stateName: 'Uttar Pradesh',
    bankName: 'ICICI Bank',
    accountNo: '197205000337',
    ifsc: 'ICIC0001972',
  },
  {
    id: 'bangalore',
    label: 'Bangalore Branch',
    name: 'ZOHAN ENTERPRISES',
    address:
      'Building No./Flat No.: 7/35, 0013\nRoad/Street: 9th Main Road, 6th Block\nNearby Landmark: K.B. Temple Road\nLocality: Rajajinagar\nCity: Bengaluru\nDistrict: Bengaluru Urban\nState: Karnataka\nPIN Code: 560010',
    gstin: '29APXPA8911J1ZA',
    stateCode: '29',
    stateName: 'Karnataka',
    bankName: 'IDFC FIRST Bank',
    accountNo: '78678656701',
    ifsc: 'IDFB0020158',
  },
  {
    id: 'pune',
    label: 'Pune Branch',
    name: 'Zohan Enterprises',
    address:
      'Ground Floor, Gat No. 698, Shop No. 03\nMatashree Complex, Badhalwadi, Tal. Mawal\nCity: Pune\nState: Maharashtra\nPIN Code: 410507',
    gstin: '27AFKPA1191F1ZR',
    stateCode: '27',
    stateName: 'Maharashtra',
    bankName: 'IndusInd Bank',
    accountNo: '258329765700',
    ifsc: 'INDB00000270',
  },
];

export const PRESETS: Record<DocumentType, DocumentData> = {
  tax_invoice: {
    type: 'tax_invoice',
    seller: {
      name: 'ZOHAN ENTERPRISES',
      address: 'Ground Floor, PLOT NO A-279, TP Nagar\nSector 69, Noida\nGautambuddha Nagar Uttar Pradesh 201309\nIndia',
      gstin: '09AFKPA1191F1ZP',
      email: '',
      stateCode: '09',
      stateName: 'Uttar Pradesh',
      logoDataUrl: DEFAULT_LOGO_SVG,
    },
    billTo: {
      name: '',
      address: '',
      gstin: '',
    },
    shipTo: {
      name: '',
      address: '',
      gstin: '',
    },
    sameAsBillTo: true,
    customerDisplayMode: 'bill_and_ship',
    docNumber: 'INV-2026-27/074',
    date: formatTodayDDMMYYYY(),
    validTill: '',
    terms: 'Due on Receipt',
    dueDate: formatTodayDDMMYYYY(),
    refNumber: '',
    refDate: '',
    challanType: 'Others',
    placeOfSupply: 'Uttar Pradesh (09)',
    placeOfSupplyCode: '09',
    taxMode: 'cgst_sgst',
    discount: 0,
    items: [],
    notes: 'We declare that this invoice shows the actual price of the goods described and that all particulars are true and correct.',
    bankDetails: {
      accountName: 'Zohan Enterprises',
      bankName: 'ICICI Bank',
      branch: 'Sector 51, Wealth Branch,\nNoida 201301',
      accountNo: '197205000337',
      ifsc: 'ICIC0001972',
    },
    termsAndConditions:
      'Interest will be charged @24% P.A, if the payment is delayed beyond due date\nShipping Charges : As Per Actual\nWarranty One Year\nGST: As Per Government Norms.\nNote: During the warranty period, no service charges will be applicable. However, the travel expenses of the technician visiting for machine repair will be paid by the customer.',
    showTotalInWords: true,
    showSignature: true,
  },

  delivery_challan: {
    type: 'delivery_challan',
    seller: {
      name: 'ZOHAN ENTERPRISES',
      address: 'Ground Floor, PLOT NO A-279, TP Nagar\nSector 69, Noida\nGautambuddha Nagar Uttar Pradesh 201309\nIndia',
      gstin: '09AFKPA1191F1ZP',
      email: '',
      stateCode: '09',
      stateName: 'Uttar Pradesh',
      logoDataUrl: DEFAULT_LOGO_SVG,
    },
    billTo: {
      name: '',
      address: '',
      gstin: '',
    },
    shipTo: {
      name: '',
      address: '',
      gstin: '',
    },
    sameAsBillTo: true,
    customerDisplayMode: 'bill_and_ship',
    docNumber: 'DC-0029',
    date: formatTodayDDMMYYYY(),
    validTill: '',
    terms: '',
    dueDate: '',
    refNumber: 'P.O-072627BO0675',
    refDate: '29/10/2026',
    challanType: 'Others',
    placeOfSupply: 'Maharashtra (27)',
    placeOfSupplyCode: '27',
    taxMode: 'igst',
    discount: 0,
    items: [],
    notes: '',
    bankDetails: {
      accountName: 'Zohan Enterprises',
      bankName: 'ICICI Bank',
      branch: 'Sector 51, Wealth Branch,',
      accountNo: '197205000337',
      ifsc: 'ICIC0001972',
    },
    termsAndConditions: DELIVERY_CHALLAN_DEMO_TERMS,
    showTotalInWords: true,
    showSignature: true,
  },

  proforma_invoice: {
    type: 'proforma_invoice',
    seller: {
      name: 'ZOHAN ENTERPRISES',
      address: 'Ground Floor Gat No 698 Shop No 03\nMatashree Complex Badhalwadi Tal Mawal\nPune Maharashtra 410507\nIndia',
      gstin: '27AFKPA1191F1ZR',
      email: 'saif.zohanenterprises@gmail.com',
      stateCode: '27',
      stateName: 'Maharashtra',
      logoDataUrl: DEFAULT_LOGO_SVG,
    },
    billTo: {
      name: '',
      address: '',
      gstin: '',
    },
    shipTo: {
      name: '',
      address: '',
      gstin: '',
    },
    sameAsBillTo: true,
    customerDisplayMode: 'bill_and_ship',
    docNumber: 'PI-0013',
    date: formatTodayDDMMYYYY(),
    validTill: '',
    terms: '',
    dueDate: '',
    refNumber: '',
    refDate: '',
    challanType: '',
    placeOfSupply: 'Maharashtra (27)',
    placeOfSupplyCode: '27',
    taxMode: 'cgst_sgst',
    discount: 0,
    items: [],
    notes: '',
    bankDetails: {
      accountName: 'Zohan Enterprises',
      bankName: 'Indusind Bank',
      branch: 'BHIWANDI',
      accountNo: '258329765700',
      ifsc: 'INDB0000270',
    },
    termsAndConditions:
      'Payment Terms : 100% Advance Before Dispatch the material.\nInterest will be charged @24% P.A, if the payment is delayed beyond due date\nShipping Charges : As Per Actual\nWarranty One Year\nGST: As Per Government Norms.\nNote: Sold Material Not Be Taken Back.\nNote: During the warranty period, no service charges will be applicable. However, the travel expenses of the technician visiting for machine repair will be paid by the customer.',
    showTotalInWords: false,
    showSignature: true,
  },

  quotation: {
    type: 'quotation',
    seller: {
      name: 'Zohan Enterprises',
      address:
        'Ground Floor, Plot No. A-279, T.P. Nagar Sector 69, Noida District: Gautam Buddha Nagar State: Uttar Pradesh PIN Code: 201309',
      gstin: '09AFKPA1191F1ZP',
      email: '',
      website: 'zohanenterprises.com',
      phone: '+91-9220725765',
      branchLabel: 'Noida Branch',
      stateCode: '09',
      stateName: 'Uttar Pradesh',
      logoDataUrl: DEFAULT_LOGO_SVG,
    },
    billTo: {
      name: '',
      address: '',
      gstin: '',
    },
    shipTo: {
      name: '',
      address: '',
      gstin: '',
    },
    sameAsBillTo: true,
    customerDisplayMode: 'bill_and_ship',
    docNumber: 'QT-0001',
    date: formatTodayDDMMMYYYY(),
    validTill: formatTodayDDMMMYYYY(14),
    terms: '',
    dueDate: '',
    refNumber: '',
    refDate: '',
    challanType: '',
    placeOfSupply: 'Himachal Pradesh (02)',
    placeOfSupplyCode: '02',
    taxMode: 'igst',
    discount: 0,
    items: [],
    notes: '',
    bankDetails: {
      accountName: 'Zohan Enterprises',
      bankName: 'ICICI Bank',
      branch: '',
      accountNo: '197205000337',
      ifsc: 'ICIC0001972',
    },
    termsAndConditions:
      '1. Payment: 100% Advance\n2. Warranty: 1 Year\n3. Delivery: Delhi NCR – 2–3 business days; Other Locations – 5–7 business days\n4. Freight: As Per Actual',
    showTotalInWords: false,
    showSignature: false,
  },

  sales_order: {
    type: 'sales_order',
    seller: {
      name: 'ZOHAN ENTERPRISES',
      address:
        'Ground Floor, PLOT NO A-279, TP Nagar\nSector 69, Noida\nGautambuddha Nagar Uttar Pradesh 201309\nIndia',
      gstin: '09AFKPA1191F1ZP',
      email: '',
      stateCode: '09',
      stateName: 'Uttar Pradesh',
      branchLabel: 'Noida Branch',
      logoDataUrl: DEFAULT_LOGO_SVG,
    },
    billTo: {
      name: '',
      address: '',
      gstin: '',
      phone: '',
    },
    shipTo: {
      name: '',
      address: '',
      gstin: '',
    },
    sameAsBillTo: true,
    customerDisplayMode: 'bill_and_ship',
    docNumber: 'SO-0049',
    date: formatTodayDDMMYYYY(),
    validTill: '',
    terms: '',
    dueDate: '',
    refNumber: 'PO No. 4501238086',
    refDate: '23/10/2026',
    challanType: '',
    placeOfSupply: 'Maharashtra (27)',
    placeOfSupplyCode: '27',
    taxMode: 'igst',
    discount: 0,
    items: [],
    notes:
      "Note:\nAll payments must be made only to the company's official bank account.\nWe do not authorize payments to any individual, personal account, or third party.",
    bankDetails: {
      accountName: 'Zohan Enterprises',
      bankName: 'ICICI Bank',
      branch: 'Sector 51, Wealth Branch,\nNoida 201301',
      accountNo: '197205000337',
      ifsc: 'ICIC0001972',
    },
    termsAndConditions:
      '100% Advance Before Dispatch The Material\nSold material not be taken back\nShipping Charges As Per Actual\nWarranty : One year\nInterest will be charged @24% P.A, if the payment is delayed beyonddue date\nNote: During the warranty period, no service charges will be applicable. However, the travel expenses of the technician visiting for machine repair will be paid by the customer.',
    showTotalInWords: false,
    showSignature: true,
  },
};
