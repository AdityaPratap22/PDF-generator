import React, { useEffect, useMemo, useState } from 'react';
import {
  Printer,
  FileText,
  Truck,
  FileCheck2,
  ClipboardList,
  ShoppingBag,
  Eye,
  X,
} from 'lucide-react';
import type { CatalogProduct, DocumentData, DocumentType } from './types/document';
import { DEFAULT_LOGO_SVG, PRESETS } from './data/presets';
import { loadProductCatalog, saveProductCatalog } from './data/products';
import { computeDocumentTotals } from './utils/indianFormat';
import { DocumentEditor } from './components/DocumentEditor';
import { TaxInvoiceTemplate } from './components/templates/TaxInvoiceTemplate';
import { DeliveryChallanTemplate } from './components/templates/DeliveryChallanTemplate';
import { ProformaInvoiceTemplate } from './components/templates/ProformaInvoiceTemplate';
import { QuotationTemplate } from './components/templates/QuotationTemplate';
import { SalesOrderTemplate } from './components/templates/SalesOrderTemplate';

const DOC_TABS: Array<{ type: DocumentType; label: string; icon: React.ReactNode }> = [
  { type: 'tax_invoice', label: 'Tax Invoice', icon: <FileText className="w-3.5 h-3.5" /> },
  { type: 'delivery_challan', label: 'Delivery Challan', icon: <Truck className="w-3.5 h-3.5" /> },
  { type: 'proforma_invoice', label: 'Proforma Invoice', icon: <FileCheck2 className="w-3.5 h-3.5" /> },
  { type: 'quotation', label: 'Quotation', icon: <ClipboardList className="w-3.5 h-3.5" /> },
  { type: 'sales_order', label: 'Sales Order', icon: <ShoppingBag className="w-3.5 h-3.5" /> },
];

export function App() {
  const [docsByType, setDocsByType] = useState<Record<DocumentType, DocumentData>>(() => ({
    tax_invoice: structuredClone(PRESETS.tax_invoice),
    delivery_challan: structuredClone(PRESETS.delivery_challan),
    proforma_invoice: structuredClone(PRESETS.proforma_invoice),
    quotation: structuredClone(PRESETS.quotation),
    sales_order: structuredClone(PRESETS.sales_order),
  }));
  const [activeType, setActiveType] = useState<DocumentType>('tax_invoice');
  const [showPreview, setShowPreview] = useState(false);
  const [catalog, setCatalog] = useState<CatalogProduct[]>(() => loadProductCatalog());

  const handleAddCatalogProduct = (product: CatalogProduct) => {
    setCatalog((prev) => {
      const next = [...prev, product];
      saveProductCatalog(next);
      return next;
    });
  };

  const handleUpdateCatalogProduct = (originalProductId: string, updated: CatalogProduct) => {
    setCatalog((prev) => {
      const next = prev.map((p) => (p.productId === originalProductId ? updated : p));
      saveProductCatalog(next);
      return next;
    });
  };

  const currentDoc = docsByType[activeType];
  const totals = useMemo(() => computeDocumentTotals(currentDoc), [currentDoc]);

  const activeCategoryLabel =
    DOC_TABS.find((t) => t.type === activeType)?.label || 'Document';

  const getExportTitle = () => {
    const rawParty = (currentDoc.billTo.name || '').trim().replace(/[\\/:*?"<>|]+/g, '');
    return rawParty ? `${rawParty}_${activeCategoryLabel}` : activeCategoryLabel;
  };

  useEffect(() => {
    document.title = getExportTitle();
  }, [currentDoc.billTo.name, activeCategoryLabel]);

  useEffect(() => {
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon) icon.href = DEFAULT_LOGO_SVG;
  }, []);

  const handleDocChange = (next: DocumentData) => {
    setDocsByType((prev) => ({ ...prev, [activeType]: next }));
  };

  const handleResetPreset = () => {
    setDocsByType((prev) => ({
      ...prev,
      [activeType]: structuredClone(PRESETS[activeType]),
    }));
  };

  const handleConvertTo = (targetType: DocumentType) => {
    if (targetType === activeType) return;
    const baseTarget = structuredClone(PRESETS[targetType]);
    const converted: DocumentData = {
      ...baseTarget,
      seller: structuredClone(currentDoc.seller),
      billTo: structuredClone(currentDoc.billTo),
      shipTo: structuredClone(currentDoc.shipTo),
      sameAsBillTo: currentDoc.sameAsBillTo,
      customerDisplayMode: currentDoc.customerDisplayMode,
      placeOfSupply: currentDoc.placeOfSupply,
      placeOfSupplyCode: currentDoc.placeOfSupplyCode,
      taxMode: currentDoc.taxMode,
      discount: currentDoc.discount,
      items: structuredClone(currentDoc.items),
      bankDetails: structuredClone(currentDoc.bankDetails),
      refNumber: currentDoc.refNumber || baseTarget.refNumber,
      refDate: currentDoc.refDate || baseTarget.refDate,
    };

    setDocsByType((prev) => ({
      ...prev,
      [targetType]: converted,
    }));
    setActiveType(targetType);
  };

  const handlePrint = () => {
    document.title = getExportTitle();
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#f4f7fb] text-slate-900">
      {/* Dark Navy Top Banner */}
      <header className="no-print sticky top-0 z-20 bg-[#0f172a] text-white shadow-sm px-3 sm:px-6 py-2.5">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.12em] uppercase text-slate-100">
              ZOHAN ENTERPRISES · PDF GENERATOR
            </span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
            <nav className="flex items-center gap-1 bg-slate-800/80 p-1 rounded-lg overflow-x-auto max-w-full">
              {DOC_TABS.map((tab) => {
                const active = activeType === tab.type;
                return (
                  <button
                    key={tab.type}
                    type="button"
                    onClick={() => setActiveType(tab.type)}
                    className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-300 hover:text-white hover:bg-slate-700/60'
                    }`}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => setShowPreview((v) => !v)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-600 text-xs font-medium text-slate-200 hover:bg-slate-800 transition shrink-0"
            >
              {showPreview ? <X className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {showPreview ? 'Close Preview' : 'Preview A4'}
            </button>
          </div>
        </div>
      </header>

      {/* Single-Flow Workspace */}
      <main className="max-w-5xl mx-auto px-3 sm:px-6 py-5 sm:py-7 space-y-6">
        <div className="no-print">
          <DocumentEditor
            doc={currentDoc}
            totals={totals}
            catalog={catalog}
            onAddCatalogProduct={handleAddCatalogProduct}
            onUpdateCatalogProduct={handleUpdateCatalogProduct}
            onChange={handleDocChange}
            onResetPreset={handleResetPreset}
            onConvertTo={handleConvertTo}
            onPrint={handlePrint}
            showPreview={showPreview}
            onTogglePreview={() => setShowPreview((v) => !v)}
          />
        </div>

        {/* A4 Preview (Shown when toggled, and always rendered for Print / Save PDF) */}
        <section
          className={`print-preview-section w-full overflow-x-auto pb-6 ${
            showPreview ? 'block' : 'hidden'
          }`}
        >
          <div className="no-print flex items-center justify-between max-w-[794px] mx-auto mb-2.5">
            <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
              A4 Sheet Preview
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium transition"
              >
                <Printer className="w-3.5 h-3.5" />
                Print / Save PDF
              </button>
              <button
                type="button"
                onClick={() => setShowPreview(false)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 text-xs font-medium transition"
              >
                <X className="w-3.5 h-3.5" />
                Hide
              </button>
            </div>
          </div>

          <div className="print-area w-[794px] min-h-[1123px] mx-auto bg-white shadow-md border border-slate-200 px-[45px] py-[38px] box-border">
            <div>
              {activeType === 'tax_invoice' && (
                <TaxInvoiceTemplate doc={currentDoc} totals={totals} />
              )}
              {activeType === 'delivery_challan' && (
                <DeliveryChallanTemplate doc={currentDoc} totals={totals} />
              )}
              {activeType === 'proforma_invoice' && (
                <ProformaInvoiceTemplate doc={currentDoc} totals={totals} />
              )}
              {activeType === 'quotation' && (
                <QuotationTemplate doc={currentDoc} totals={totals} />
              )}
              {activeType === 'sales_order' && (
                <SalesOrderTemplate doc={currentDoc} totals={totals} />
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
