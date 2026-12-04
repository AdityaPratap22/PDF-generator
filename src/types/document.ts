export type DocumentType =
  | 'tax_invoice'
  | 'delivery_challan'
  | 'proforma_invoice'
  | 'quotation'
  | 'sales_order';
export type TaxMode = 'cgst_sgst' | 'igst';
export type CustomerDisplayMode = 'bill_and_ship' | 'issue_to' | 'pricing_only';

export interface CompanyInfo {
  name: string;
  address: string;
  gstin: string;
  email: string;
  website?: string;
  phone?: string;
  branchLabel?: string;
  stateCode: string;
  stateName: string;
  logoDataUrl: string;
}

export interface PartyInfo {
  name: string;
  address: string;
  gstin: string;
  phone?: string;
}

export interface LineItem {
  id: string;
  productId?: string;
  name: string;
  description: string;
  model?: string;
  notes?: string;
  hsnSac: string;
  qty: number;
  unit: string;
  rate: number;
  gstRate: number;
}

export interface CatalogProduct {
  productId: string;
  category?: string;
  name: string;
  description: string;
  model?: string;
  notes?: string;
  hsnSac: string;
  unit: string;
  rate: number;
  gstRate: number;
}

export interface BankDetails {
  accountName: string;
  bankName: string;
  branch: string;
  accountNo: string;
  ifsc: string;
}

export interface DocumentData {
  type: DocumentType;
  seller: CompanyInfo;
  billTo: PartyInfo;
  shipTo: PartyInfo;
  sameAsBillTo: boolean;
  customerDisplayMode: CustomerDisplayMode;

  docNumber: string;
  date: string;
  validTill: string;
  terms: string;
  dueDate: string;
  refNumber: string;
  refDate: string;
  challanType: string;
  placeOfSupply: string;
  placeOfSupplyCode: string;
  taxMode: TaxMode;
  discount: number;

  items: LineItem[];
  notes: string;
  bankDetails: BankDetails;
  termsAndConditions: string;
  showTotalInWords: boolean;
  showSignature: boolean;
}
