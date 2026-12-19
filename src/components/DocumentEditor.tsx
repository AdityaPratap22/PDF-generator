import React, { useState } from 'react';
import {
  ArrowRightLeft,
  Upload,
  RotateCcw,
  ExternalLink,
  Check,
  Printer,
  Eye,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import type {
  CatalogProduct,
  CustomerDisplayMode,
  DocumentData,
  DocumentType,
  LineItem,
} from '../types/document';
import { type ComputedTotals, INDIAN_STATES, formatINR } from '../utils/indianFormat';
import { GST_SEARCH_URL, parseGstPortalText } from '../utils/gstParser';
import {
  DELIVERY_CHALLAN_DEMO_TERMS,
  OFFICE_BRANCHES,
  buildChallanPoTerms,
} from '../data/presets';
import { ProductSelector } from './ProductSelector';

interface Props {
  doc: DocumentData;
  totals: ComputedTotals;
  catalog: CatalogProduct[];
  onAddCatalogProduct: (product: CatalogProduct) => void;
  onUpdateCatalogProduct: (originalProductId: string, updated: CatalogProduct) => void;
  onChange: (next: DocumentData) => void;
  onResetPreset: () => void;
  onConvertTo: (targetType: DocumentType) => void;
  onPrint: () => void;
  showPreview: boolean;
  onTogglePreview: () => void;
}

export const DocumentEditor: React.FC<Props> = ({
  doc,
  totals,
  catalog,
  onAddCatalogProduct,
  onUpdateCatalogProduct,
  onChange,
  onResetPreset,
  onConvertTo,
  onPrint,
  showPreview,
  onTogglePreview,
}) => {
  const [gstPasteText, setGstPasteText] = useState('');
  const [gstStatusMsg, setGstStatusMsg] = useState('');
  const [showAdvancedSeller, setShowAdvancedSeller] = useState(false);

  const syncChallanTerms = (termsText: string, poNumber: string, dateStr: string): string => {
    const cleanPo = poNumber.trim() || '________';
    const cleanDate = dateStr.trim() || '________';
    const pattern = /^This delivery is made against Purchase Order No\.\s*.*?\s*dated\s*.*?\./im;
    const replacement = `This delivery is made against Purchase Order No. ${cleanPo} dated ${cleanDate}.`;
    if (pattern.test(termsText)) {
      return termsText.replace(pattern, replacement);
    }
    return termsText;
  };

  const applyParsedGstText = (raw: string) => {
    const parsed = parseGstPortalText(raw);
    if (!parsed.name && !parsed.gstin && !parsed.address) {
      setGstStatusMsg('Could not detect GSTIN, Name, or Address in the pasted text.');
      return;
    }

    const nextBillTo = {
      ...doc.billTo,
      ...(parsed.name ? { name: parsed.name } : {}),
      ...(parsed.gstin ? { gstin: parsed.gstin } : {}),
      ...(parsed.address ? { address: parsed.address } : {}),
    };

    const nextStateCode = parsed.stateCode || doc.placeOfSupplyCode;
    const nextPlaceOfSupply =
      parsed.stateCode && parsed.stateName
        ? `${parsed.stateName} (${parsed.stateCode})`
        : doc.placeOfSupply;
    const nextTaxMode = doc.seller.stateCode === nextStateCode ? 'cgst_sgst' : 'igst';

    onChange({
      ...doc,
      billTo: nextBillTo,
      placeOfSupplyCode: nextStateCode,
      placeOfSupply: nextPlaceOfSupply,
      taxMode: nextTaxMode,
    });

    const foundFields: string[] = [];
    if (parsed.name) foundFields.push('Name');
    if (parsed.gstin) foundFields.push('GSTIN');
    if (parsed.address) foundFields.push('Address');
    if (parsed.stateName) foundFields.push(`Place of Supply (${parsed.stateName})`);
    setGstStatusMsg(`Extracted: ${foundFields.join(', ')}`);
    setGstPasteText('');
  };

  const updateSeller = (patch: Partial<DocumentData['seller']>) =>
    onChange({ ...doc, seller: { ...doc.seller, ...patch } });

  const updateBillTo = (patch: Partial<DocumentData['billTo']>) =>
    onChange({ ...doc, billTo: { ...doc.billTo, ...patch } });

  const updateShipTo = (patch: Partial<DocumentData['shipTo']>) =>
    onChange({ ...doc, shipTo: { ...doc.shipTo, ...patch } });

  const updateBank = (patch: Partial<DocumentData['bankDetails']>) =>
    onChange({ ...doc, bankDetails: { ...doc.bankDetails, ...patch } });

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateSeller({ logoDataUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSelectProduct = (product: CatalogProduct) => {
    const newItem: LineItem = {
      id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      productId: product.productId,
      name: product.name,
      description: product.description,
      model: product.model,
      notes: product.notes,
      hsnSac: product.hsnSac,
      qty: 1,
      unit: product.unit,
      rate: product.rate,
      gstRate: product.gstRate,
    };
    onChange({ ...doc, items: [...doc.items, newItem] });
  };

  const updateItem = (id: string, patch: Partial<LineItem>) => {
    onChange({
      ...doc,
      items: doc.items.map((it) => (it.id === id ? { ...it, ...patch } : it)),
    });
  };

  const removeItem = (id: string) => {
    onChange({ ...doc, items: doc.items.filter((it) => it.id !== id) });
  };

  const handleStateChange = (target: 'seller' | 'pos', code: string) => {
    const found = INDIAN_STATES.find((s) => s.code === code);
    if (!found) return;
    if (target === 'seller') {
      const nextTaxMode = found.code === doc.placeOfSupplyCode ? 'cgst_sgst' : 'igst';
      onChange({
        ...doc,
        seller: { ...doc.seller, stateCode: found.code, stateName: found.name },
        taxMode: nextTaxMode,
      });
    } else {
      const nextTaxMode = doc.seller.stateCode === found.code ? 'cgst_sgst' : 'igst';
      onChange({
        ...doc,
        placeOfSupplyCode: found.code,
        placeOfSupply: `${found.name} (${found.code})`,
        taxMode: nextTaxMode,
      });
    }
  };

  const selectedBranchId =
    OFFICE_BRANCHES.find((b) => b.gstin === doc.seller.gstin)?.id || 'custom';

  const handleBranchChange = (branchId: string) => {
    const branch = OFFICE_BRANCHES.find((b) => b.id === branchId);
    if (!branch) return;
    const nextTaxMode =
      branch.stateCode === doc.placeOfSupplyCode ? 'cgst_sgst' : 'igst';
    onChange({
      ...doc,
      seller: {
        ...doc.seller,
        name: branch.name,
        address: branch.address,
        gstin: branch.gstin,
        stateCode: branch.stateCode,
        stateName: branch.stateName,
        branchLabel: branch.label,
      },
      bankDetails: {
        ...doc.bankDetails,
        bankName: branch.bankName,
        branch: '',
        accountNo: branch.accountNo,
        ifsc: branch.ifsc,
      },
      taxMode: nextTaxMode,
    });
  };

  const docTitle =
    doc.type === 'delivery_challan'
      ? 'Delivery Challan'
      : doc.type === 'proforma_invoice'
      ? 'Proforma Invoice'
      : doc.type === 'quotation'
      ? 'Quotation'
      : doc.type === 'sales_order'
      ? 'Sales Order'
      : 'Tax Invoice';

  const CONVERT_TARGETS: Array<{ type: DocumentType; label: string }> = [
    { type: 'tax_invoice', label: 'Tax Invoice' },
    { type: 'delivery_challan', label: 'Delivery Challan' },
    { type: 'proforma_invoice', label: 'Proforma Invoice' },
    { type: 'quotation', label: 'Quotation' },
    { type: 'sales_order', label: 'Sales Order' },
  ];

  const isPoChallanTerms = /^This delivery is made against Purchase Order No\./im.test(
    doc.termsAndConditions
  );

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{docTitle}</h2>
            <p className="text-xs text-slate-500">
              Select a branch, paste customer GST details, pick products, and save your A4 PDF.
            </p>
          </div>
          <button
            type="button"
            onClick={onResetPreset}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 shadow-2xs transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Load Sample Data
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 bg-white border border-slate-200/90 rounded-xl px-3 py-2 shadow-2xs">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 mr-1">
            <ArrowRightLeft className="w-3.5 h-3.5" />
            Convert to:
          </span>
          {CONVERT_TARGETS.filter((t) => t.type !== doc.type).map((t) => (
            <button
              key={t.type}
              type="button"
              onClick={() => onConvertTo(t.type)}
              className="px-2.5 py-1 rounded-md text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-600 hover:text-white border border-blue-200/80 transition"
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Card 1: Main Document & Customer Details */}
      <section className="bg-white border border-slate-200/90 rounded-xl shadow-2xs p-4 sm:p-6 space-y-5">
        {/* Row 1: Branch + Document # + Date */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Bill From Branch *
            </label>
            <select
              value={selectedBranchId}
              onChange={(e) => handleBranchChange(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            >
              {OFFICE_BRANCHES.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.label} — {b.bankName} ({b.stateName})
                </option>
              ))}
              {selectedBranchId === 'custom' && <option value="custom">Custom Branch</option>}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              {doc.type === 'delivery_challan'
                ? 'Challan #'
                : doc.type === 'proforma_invoice'
                ? 'Proforma #'
                : doc.type === 'quotation'
                ? 'Quotation #'
                : doc.type === 'sales_order'
                ? 'Sales Order #'
                : 'Invoice #'}
            </label>
            <input
              type="text"
              value={doc.docNumber}
              onChange={(e) => onChange({ ...doc, docNumber: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              {doc.type === 'delivery_challan'
                ? 'Challan Date'
                : doc.type === 'quotation'
                ? 'Date of Issue'
                : doc.type === 'sales_order'
                ? 'Order Date'
                : 'Date'}
            </label>
            <input
              type="text"
              value={doc.date}
              onChange={(e) => {
                const nextDate = e.target.value;
                if (doc.type === 'delivery_challan') {
                  onChange({
                    ...doc,
                    date: nextDate,
                    termsAndConditions: syncChallanTerms(
                      doc.termsAndConditions,
                      doc.refNumber,
                      nextDate || doc.refDate
                    ),
                  });
                } else {
                  onChange({ ...doc, date: nextDate });
                }
              }}
              placeholder={doc.type === 'quotation' ? '01 Dec 2026' : 'DD/MM/YYYY'}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
            />
          </div>
        </div>

        {/* Conditional Meta + Place of Supply + Tax Type */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {doc.type === 'tax_invoice' && (
            <>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Terms</label>
                <input
                  type="text"
                  value={doc.terms}
                  onChange={(e) => onChange({ ...doc, terms: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Due Date</label>
                <input
                  type="text"
                  value={doc.dueDate}
                  onChange={(e) => onChange({ ...doc, dueDate: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </div>
            </>
          )}

          {(doc.type === 'delivery_challan' || doc.type === 'sales_order') && (
            <>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Ref# (e.g. PO No.)
                </label>
                <input
                  type="text"
                  value={doc.refNumber}
                  onChange={(e) => {
                    const nextRef = e.target.value;
                    onChange({
                      ...doc,
                      refNumber: nextRef,
                      termsAndConditions:
                        doc.type === 'delivery_challan'
                          ? syncChallanTerms(
                              doc.termsAndConditions,
                              nextRef,
                              doc.refDate || doc.date
                            )
                          : doc.termsAndConditions,
                    });
                  }}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Ref Date</label>
                <input
                  type="text"
                  value={doc.refDate}
                  onChange={(e) => {
                    const nextRefDate = e.target.value;
                    onChange({
                      ...doc,
                      refDate: nextRefDate,
                      termsAndConditions:
                        doc.type === 'delivery_challan'
                          ? syncChallanTerms(
                              doc.termsAndConditions,
                              doc.refNumber,
                              nextRefDate || doc.date
                            )
                          : doc.termsAndConditions,
                    });
                  }}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </div>
              {doc.type === 'delivery_challan' && (
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Challan Type
                  </label>
                  <input
                    type="text"
                    value={doc.challanType}
                    onChange={(e) => onChange({ ...doc, challanType: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                  />
                </div>
              )}
            </>
          )}

          {doc.type === 'quotation' && (
            <>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Valid till
                </label>
                <input
                  type="text"
                  value={doc.validTill}
                  onChange={(e) => onChange({ ...doc, validTill: e.target.value })}
                  placeholder="15 Dec 2026"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Discount (₹)
                </label>
                <input
                  type="number"
                  min={0}
                  step="1"
                  value={doc.discount}
                  onChange={(e) =>
                    onChange({ ...doc, discount: Math.max(0, parseFloat(e.target.value) || 0) })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Place Of Supply
            </label>
            <select
              value={doc.placeOfSupplyCode}
              onChange={(e) => handleStateChange('pos', e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white"
            >
              {INDIAN_STATES.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.name} ({s.code})
                </option>
              ))}
            </select>
          </div>

          <div className={doc.type === 'proforma_invoice' ? 'sm:col-span-2' : ''}>
            <label className="block text-xs font-medium text-slate-700 mb-1">Tax Type</label>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => onChange({ ...doc, taxMode: 'cgst_sgst' })}
                className={`px-2.5 py-2 rounded-lg text-xs font-medium border transition ${
                  doc.taxMode === 'cgst_sgst'
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                CGST &amp; SGST
              </button>
              <button
                type="button"
                onClick={() => onChange({ ...doc, taxMode: 'igst' })}
                className={`px-2.5 py-2 rounded-lg text-xs font-medium border transition ${
                  doc.taxMode === 'igst'
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                IGST (Combined)
              </button>
            </div>
          </div>
        </div>

        {/* Bill To / Deliver To (GST Portal Paste + Editable Fields) */}
        <div className="pt-4 border-t border-slate-100 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-semibold text-slate-800 uppercase tracking-wider">
              {doc.type === 'delivery_challan' ? 'Deliver To' : 'Bill To'}
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] text-slate-500">Customer Details on PDF:</span>
                <select
                  value={doc.customerDisplayMode}
                  onChange={(e) =>
                    onChange({
                      ...doc,
                      customerDisplayMode: e.target.value as CustomerDisplayMode,
                    })
                  }
                  className="px-2 py-1 border border-slate-300 rounded-md text-xs bg-white font-medium"
                >
                  <option value="bill_and_ship">
                    {doc.type === 'quotation' ? 'Bill To' : 'Bill & Ship To'}
                  </option>
                  <option value="issue_to">Issue To</option>
                  <option value="pricing_only">Pricing Only</option>
                </select>
              </div>
              <a
                href={GST_SEARCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700 px-2.5 py-1 rounded-md border border-blue-200 bg-blue-50/70 hover:bg-blue-50 transition"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Get GSTIN Info
              </a>
            </div>
          </div>

          <div className="border border-slate-200 rounded-lg p-2.5 bg-slate-50/80 space-y-1.5">
            <textarea
              rows={2}
              value={gstPasteText}
              onChange={(e) => setGstPasteText(e.target.value)}
              onPaste={(e) => {
                const pasted = e.clipboardData.getData('text');
                if (pasted) {
                  e.preventDefault();
                  applyParsedGstText(pasted);
                }
              }}
              placeholder="Paste copied GST portal details here (auto-fills Name, GSTIN, Address & State)..."
              className="w-full px-3 py-2 border border-slate-300 rounded-md text-xs bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
            {gstPasteText.trim() && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => applyParsedGstText(gstPasteText)}
                  className="px-3 py-1 rounded bg-blue-600 text-white text-xs font-medium hover:bg-blue-700"
                >
                  Extract &amp; Fill
                </button>
              </div>
            )}
          </div>

          {gstStatusMsg && (
            <div className="flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-1.5">
              <Check className="w-3.5 h-3.5 shrink-0" />
              <span>{gstStatusMsg}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Party Name</label>
              <input
                type="text"
                value={doc.billTo.name}
                onChange={(e) => updateBillTo({ name: e.target.value })}
                placeholder="Customer / Company name"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">GSTIN</label>
              <input
                type="text"
                value={doc.billTo.gstin}
                onChange={(e) => updateBillTo({ gstin: e.target.value })}
                placeholder="Customer GSTIN"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Phone (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. +91-9876543210"
                value={doc.billTo.phone || ''}
                onChange={(e) => updateBillTo({ phone: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Billing Address
              </label>
              <textarea
                rows={5}
                value={doc.billTo.address}
                onChange={(e) => updateBillTo({ address: e.target.value })}
                placeholder="Billing Address"
                className="w-full min-h-[110px] resize-y px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white"
              />
            </div>
          </div>
        </div>

        {/* Shipping Address */}
        {doc.type !== 'delivery_challan' &&
          doc.type !== 'quotation' &&
          doc.customerDisplayMode === 'bill_and_ship' && (
          <div className="pt-3 border-t border-slate-100 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-700">Shipping Address</span>
              <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={doc.sameAsBillTo}
                  onChange={(e) => onChange({ ...doc, sameAsBillTo: e.target.checked })}
                />
                Same as billing address
              </label>
            </div>
            {!doc.sameAsBillTo && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  type="text"
                  placeholder="Recipient Name (optional)"
                  value={doc.shipTo.name}
                  onChange={(e) => updateShipTo({ name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
                <input
                  type="text"
                  placeholder="Ship To GSTIN (optional)"
                  value={doc.shipTo.gstin}
                  onChange={(e) => updateShipTo({ gstin: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
                <textarea
                  rows={5}
                  placeholder="Shipping Address"
                  value={doc.shipTo.address}
                  onChange={(e) => updateShipTo({ address: e.target.value })}
                  className="sm:col-span-2 w-full min-h-[110px] resize-y px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </div>
            )}
          </div>
        )}

        {/* Terms & Conditions + Notes */}
        <div className="pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
              <label className="block text-xs font-medium text-slate-700">
                Terms &amp; Conditions
              </label>
              {doc.type === 'delivery_challan' && (
                <select
                  value={isPoChallanTerms ? 'po' : 'demo'}
                  onChange={(e) => {
                    const mode = e.target.value;
                    onChange({
                      ...doc,
                      termsAndConditions:
                        mode === 'po'
                          ? buildChallanPoTerms(doc.refNumber, doc.refDate || doc.date)
                          : DELIVERY_CHALLAN_DEMO_TERMS,
                    });
                  }}
                  className="px-2 py-1 border border-slate-300 rounded-md text-[11px] font-medium bg-white text-slate-700"
                >
                  <option value="demo">1. Demo / Sample Challan (Default)</option>
                  <option value="po">2. Partial Delivery Against PO</option>
                </select>
              )}
            </div>
            <textarea
              rows={5}
              value={doc.termsAndConditions}
              onChange={(e) => onChange({ ...doc, termsAndConditions: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Declaration / Notes (Optional)
            </label>
            <textarea
              rows={3}
              value={doc.notes}
              onChange={(e) => onChange({ ...doc, notes: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
            />
          </div>
        </div>

        {/* Collapsible Advanced Seller / Logo / Bank Overrides */}
        <div className="pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setShowAdvancedSeller((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800"
          >
            {showAdvancedSeller ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
            Customize Company Logo, Contact &amp; Bank Details
          </button>

          {showAdvancedSeller && (
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-lg border border-slate-200">
              <div>
                <label className="block text-xs text-slate-600 mb-1">Company Name</label>
                <input
                  type="text"
                  value={doc.seller.name}
                  onChange={(e) => updateSeller({ name: e.target.value })}
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md text-xs bg-white"
                />
              </div>
              <div className="flex items-end gap-2">
                <div className="flex-1">
                  <label className="block text-xs text-slate-600 mb-1">Seller State</label>
                  <select
                    value={doc.seller.stateCode}
                    onChange={(e) => handleStateChange('seller', e.target.value)}
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md text-xs bg-white"
                  >
                    {INDIAN_STATES.map((s) => (
                      <option key={s.code} value={s.code}>
                        {s.name} ({s.code})
                      </option>
                    ))}
                  </select>
                </div>
                <label className="inline-flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-700 cursor-pointer font-medium px-2.5 py-1.5 border border-blue-200 rounded-md bg-white shrink-0">
                  <Upload className="w-3.5 h-3.5" />
                  Logo
                  <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                </label>
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1">Email</label>
                <input
                  type="email"
                  value={doc.seller.email}
                  onChange={(e) => updateSeller({ email: e.target.value })}
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md text-xs bg-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1">Website</label>
                <input
                  type="text"
                  value={doc.seller.website || ''}
                  onChange={(e) => updateSeller({ website: e.target.value })}
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md text-xs bg-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1">Bank Name</label>
                <input
                  type="text"
                  value={doc.bankDetails.bankName}
                  onChange={(e) => updateBank({ bankName: e.target.value })}
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md text-xs bg-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1">Account No</label>
                <input
                  type="text"
                  value={doc.bankDetails.accountNo}
                  onChange={(e) => updateBank({ accountNo: e.target.value })}
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md text-xs bg-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1">IFSC</label>
                <input
                  type="text"
                  value={doc.bankDetails.ifsc}
                  onChange={(e) => updateBank({ ifsc: e.target.value })}
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md text-xs bg-white"
                />
              </div>
              <div className="flex items-center gap-4 pt-4">
                <label className="inline-flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={doc.showTotalInWords}
                    onChange={(e) => onChange({ ...doc, showTotalInWords: e.target.checked })}
                  />
                  Total in Words
                </label>
                <label className="inline-flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={doc.showSignature}
                    onChange={(e) => onChange({ ...doc, showSignature: e.target.checked })}
                  />
                  Signature
                </label>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 2-Column Split: Products Left (2/3) + Totals & CTA Right (1/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.85fr_1fr] gap-5 items-start">
        <ProductSelector
          catalog={catalog}
          items={doc.items}
          showQuotationFields={doc.type === 'quotation'}
          onAddCatalogProduct={onAddCatalogProduct}
          onUpdateCatalogProduct={onUpdateCatalogProduct}
          onSelectProduct={handleSelectProduct}
          onUpdateItem={updateItem}
          onRemoveItem={removeItem}
        />

        {/* Right Totals Summary & Primary CTA */}
        <div className="space-y-3 lg:sticky lg:top-20">
          <div className="bg-white border border-slate-200/90 rounded-xl shadow-2xs p-5 space-y-2.5 text-xs">
            <h3 className="font-semibold text-slate-800 uppercase tracking-wider text-[11px] pb-1 border-b border-slate-100">
              Summary
            </h3>
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="font-medium text-slate-900 tabular-nums">
                {formatINR(totals.subTotal)}
              </span>
            </div>
            {doc.type === 'quotation' && (
              <>
                <div className="flex justify-between text-slate-600">
                  <span>Discount</span>
                  <span className="font-medium text-slate-900 tabular-nums">
                    {formatINR(totals.discount)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Taxable Amount</span>
                  <span className="font-medium text-slate-900 tabular-nums">
                    {formatINR(totals.taxableAmount)}
                  </span>
                </div>
              </>
            )}
            {totals.taxGroups.map((tg) => (
              <div key={tg.label} className="flex justify-between text-slate-600">
                <span>{tg.label}</span>
                <span className="font-medium text-slate-900 tabular-nums">
                  {formatINR(tg.amount)}
                </span>
              </div>
            ))}
            <div className="border-t border-slate-200 pt-2.5 mt-1 flex justify-between items-center text-sm font-bold text-slate-900">
              <span>Grand Total</span>
              <span className="tabular-nums">{formatINR(totals.grandTotal)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onPrint}
            className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm inline-flex items-center justify-center gap-2 transition"
          >
            <Printer className="w-4 h-4" />
            Print / Save PDF
          </button>

          <button
            type="button"
            onClick={onTogglePreview}
            className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-xs font-medium inline-flex items-center justify-center gap-2 transition"
          >
            <Eye className="w-4 h-4" />
            {showPreview ? 'Hide A4 Preview' : 'Preview A4 Sheet'}
          </button>
        </div>
      </div>

      {/* Bottom Read-Only Active Branch Card */}
      <div className="bg-white border border-slate-200/90 rounded-xl shadow-2xs p-4 text-xs text-slate-600 flex flex-wrap justify-between gap-4">
        <div className="space-y-0.5 max-w-xl">
          <div className="font-semibold text-slate-800">
            {doc.seller.branchLabel || doc.seller.name}
          </div>
          <div className="whitespace-pre-line text-[11px] leading-relaxed">
            {doc.seller.address}
          </div>
        </div>
        <div className="text-[11px] space-y-0.5 sm:text-right">
          {doc.seller.gstin && (
            <div>
              <span className="text-slate-400">GSTIN:</span>{' '}
              <span className="font-mono font-medium text-slate-800">{doc.seller.gstin}</span>
            </div>
          )}
          {doc.bankDetails.bankName && (
            <div>
              <span className="text-slate-400">Bank:</span>{' '}
              <span className="font-medium text-slate-800">{doc.bankDetails.bankName}</span>
            </div>
          )}
          {doc.bankDetails.accountNo && (
            <div>
              <span className="text-slate-400">A/C:</span>{' '}
              <span className="font-mono font-medium text-slate-800">
                {doc.bankDetails.accountNo}
              </span>{' '}
              {doc.bankDetails.ifsc && (
                <span className="text-slate-500">({doc.bankDetails.ifsc})</span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
