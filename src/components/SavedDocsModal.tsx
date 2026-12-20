import React, { useMemo, useState } from 'react';
import { ArrowRightLeft, FolderOpen, Search, Trash2, X } from 'lucide-react';
import type { DocumentData, DocumentType } from '../types/document';
import type { SavedDocumentEntry } from '../data/savedDocs';
import { formatINR } from '../utils/indianFormat';

interface Props {
  open: boolean;
  entries: SavedDocumentEntry[];
  onClose: () => void;
  onOpenDoc: (doc: DocumentData) => void;
  onConvertDoc: (sourceDoc: DocumentData, targetType: DocumentType) => void;
  onDeleteEntry: (id: string) => void;
}

const DOC_LABELS: Record<DocumentType, string> = {
  tax_invoice: 'Tax Invoice',
  delivery_challan: 'Delivery Challan',
  proforma_invoice: 'Proforma Invoice',
  quotation: 'Quotation',
  sales_order: 'Sales Order',
};

const CONVERT_TYPES: DocumentType[] = [
  'tax_invoice',
  'proforma_invoice',
  'sales_order',
  'delivery_challan',
  'quotation',
];

export const SavedDocsModal: React.FC<Props> = ({
  open,
  entries,
  onClose,
  onOpenDoc,
  onConvertDoc,
  onDeleteEntry,
}) => {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<'all' | DocumentType>('all');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return entries.filter((entry) => {
      if (filterType !== 'all' && entry.doc.type !== filterType) return false;
      if (!q) return true;
      return (
        (entry.doc.billTo.name || '').toLowerCase().includes(q) ||
        (entry.doc.docNumber || '').toLowerCase().includes(q) ||
        (entry.doc.date || '').toLowerCase().includes(q)
      );
    });
  }, [entries, search, filterType]);

  if (!open) return null;

  return (
    <div className="no-print fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[1px] flex items-center justify-center p-3 sm:p-5">
      <div className="bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Saved Documents &amp; Convert
            </h2>
            <p className="text-[11px] text-slate-500">
              Documents are auto-saved when you Print / Save PDF or click Save. Open any saved Quotation or PI later to convert it into an Invoice.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
            aria-label="Close saved documents"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search & Filter */}
        <div className="px-4 sm:px-5 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap gap-2">
          <div className="relative flex-1 min-w-[180px]">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Party Name, Doc #, or Date..."
              className="w-full pl-8 pr-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white"
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as 'all' | DocumentType)}
            className="px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs bg-white font-medium"
          >
            <option value="all">All Types</option>
            {CONVERT_TYPES.map((t) => (
              <option key={t} value={t}>
                {DOC_LABELS[t]}
              </option>
            ))}
          </select>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-2.5">
          {filtered.length === 0 ? (
            <div className="border border-dashed border-slate-300 rounded-lg p-8 text-center text-xs text-slate-500">
              {entries.length === 0
                ? 'No saved documents yet. Click "Save" or "Print / Save PDF" to store a document here.'
                : 'No saved documents match your search.'}
            </div>
          ) : (
            filtered.map((entry) => (
              <div
                key={entry.id}
                className="border border-slate-200 rounded-lg p-3 bg-white hover:border-slate-300 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-semibold">
                      {DOC_LABELS[entry.doc.type]}
                    </span>
                    <span className="text-xs font-mono font-semibold text-slate-700">
                      {entry.doc.docNumber}
                    </span>
                    <span className="text-[11px] text-slate-400">• {entry.doc.date}</span>
                  </div>
                  <div className="text-xs font-bold text-slate-900 truncate">
                    {entry.doc.billTo.name || 'No Party Name'}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {entry.doc.items.length} item{entry.doc.items.length === 1 ? '' : 's'} •{' '}
                    <span className="font-semibold text-slate-800">
                      {formatINR(entry.grandTotal)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      onOpenDoc(entry.doc);
                      onClose();
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 transition"
                  >
                    <FolderOpen className="w-3.5 h-3.5" />
                    Open
                  </button>

                  <div className="inline-flex items-center gap-1 bg-blue-600 text-white rounded-md px-2.5 py-1.5">
                    <ArrowRightLeft className="w-3.5 h-3.5 shrink-0" />
                    <select
                      value=""
                      onChange={(e) => {
                        if (e.target.value) {
                          onConvertDoc(entry.doc, e.target.value as DocumentType);
                          onClose();
                        }
                      }}
                      aria-label="Convert saved document to"
                      className="text-xs font-semibold bg-transparent text-white focus:outline-none cursor-pointer"
                    >
                      <option value="" disabled className="text-slate-900">
                        Convert to...
                      </option>
                      {CONVERT_TYPES.filter((t) => t !== entry.doc.type).map((t) => (
                        <option key={t} value={t} className="text-slate-900">
                          {DOC_LABELS[t]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => onDeleteEntry(entry.id)}
                    className="p-1.5 rounded-md text-red-500 hover:bg-red-50 hover:text-red-700 transition"
                    title="Delete saved document"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
