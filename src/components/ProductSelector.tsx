import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import type { CatalogProduct, LineItem } from '../types/document';
import { formatINR } from '../utils/indianFormat';

interface Props {
  catalog: CatalogProduct[];
  items: LineItem[];
  showQuotationFields: boolean;
  onAddCatalogProduct: (product: CatalogProduct) => void;
  onUpdateCatalogProduct: (originalProductId: string, updated: CatalogProduct) => void;
  onSelectProduct: (product: CatalogProduct) => void;
  onUpdateItem: (id: string, patch: Partial<LineItem>) => void;
  onRemoveItem: (id: string) => void;
}

const EMPTY_NEW_PRODUCT: CatalogProduct = {
  productId: '',
  name: '',
  description: '',
  model: '',
  notes: '—',
  hsnSac: '84799090',
  unit: 'pcs',
  rate: 0,
  gstRate: 18,
};

const PRESET_GST_RATES = [0, 5, 12, 18, 28];

export const ProductSelector: React.FC<Props> = ({
  catalog,
  items,
  showQuotationFields,
  onAddCatalogProduct,
  onUpdateCatalogProduct,
  onSelectProduct,
  onUpdateItem,
  onRemoveItem,
}) => {
  const [query, setQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [highlightIdx, setHighlightIdx] = useState(0);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCatalogId, setEditingCatalogId] = useState<string | null>(null);
  const [editingItemIds, setEditingItemIds] = useState<Record<string, boolean>>({});
  const [newProduct, setNewProduct] = useState<CatalogProduct>(EMPTY_NEW_PRODUCT);
  const [newRateInput, setNewRateInput] = useState('');
  const [newCustomGst, setNewCustomGst] = useState(false);
  const [customGstIds, setCustomGstIds] = useState<Record<string, boolean>>({});
  const [formError, setFormError] = useState('');

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredCatalog = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return catalog;
    return catalog.filter(
      (p) =>
        p.productId.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        (p.model && p.model.toLowerCase().includes(q)) ||
        (p.category && p.category.toLowerCase().includes(q))
    );
  }, [catalog, query]);

  const handlePickProduct = (product: CatalogProduct) => {
    onSelectProduct(product);
    setQuery('');
    setHighlightIdx(0);
    setDropdownOpen(false);
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!dropdownOpen && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      setDropdownOpen(true);
      return;
    }
    if (!dropdownOpen || filteredCatalog.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightIdx((i) => (i + 1) % filteredCatalog.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightIdx((i) => (i - 1 + filteredCatalog.length) % filteredCatalog.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = filteredCatalog[highlightIdx] || filteredCatalog[0];
      if (target) handlePickProduct(target);
    } else if (e.key === 'Escape') {
      setDropdownOpen(false);
    }
  };

  const startEditCatalogProduct = (product: CatalogProduct, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingCatalogId(product.productId);
    setNewProduct({ ...product });
    setNewRateInput(product.rate ? String(product.rate) : '');
    setNewCustomGst(!PRESET_GST_RATES.includes(product.gstRate));
    setFormError('');
    setShowAddForm(true);
    setDropdownOpen(false);
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const rawPid = newProduct.productId.trim();
    const pname = newProduct.name.trim();
    if (!pname) {
      setFormError('Product Name is required.');
      return;
    }
    if (
      rawPid &&
      catalog.some(
        (p) =>
          p.productId.toLowerCase() === rawPid.toLowerCase() &&
          p.productId !== editingCatalogId
      )
    ) {
      setFormError(`Product ID "${rawPid}" already exists.`);
      return;
    }

    const pid = rawPid || editingCatalogId || `PRD-${Date.now().toString().slice(-5)}`;
    const parsedRate = parseFloat(newRateInput);

    const saved: CatalogProduct = {
      ...newProduct,
      productId: pid,
      name: pname,
      model: newProduct.model?.trim() || rawPid || '',
      rate: Number.isFinite(parsedRate) && parsedRate >= 0 ? parsedRate : 0,
    };

    if (editingCatalogId) {
      onUpdateCatalogProduct(editingCatalogId, saved);
    } else {
      onAddCatalogProduct(saved);
      onSelectProduct(saved);
    }

    setEditingCatalogId(null);
    setNewProduct(EMPTY_NEW_PRODUCT);
    setNewRateInput('');
    setNewCustomGst(false);
    setFormError('');
    setShowAddForm(false);
  };

  return (
    <section className="bg-white border border-slate-200 rounded-lg p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-medium text-slate-700 text-xs uppercase tracking-wider">
          Products
        </h3>
        <button
          type="button"
          onClick={() => {
            if (showAddForm) {
              setEditingCatalogId(null);
              setNewProduct(EMPTY_NEW_PRODUCT);
              setNewRateInput('');
              setNewCustomGst(false);
            }
            setShowAddForm((prev) => !prev);
            setFormError('');
          }}
          className="inline-flex items-center gap-1 text-xs bg-slate-900 text-white px-2.5 py-1 rounded-md hover:bg-slate-800 transition"
        >
          {showAddForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          {showAddForm ? 'Cancel' : 'Add Product'}
        </button>
      </div>

      {/* Add / Edit Product Form */}
      {showAddForm && (
        <form
          onSubmit={handleCreateProduct}
          className="border border-slate-200 rounded-md p-3 bg-slate-50 space-y-2.5"
        >
          <div className="text-xs font-semibold text-slate-700">
            {editingCatalogId ? `Edit Product (${editingCatalogId})` : 'New Product Details'}
          </div>
          {formError && (
            <div className="text-[11px] text-red-600 bg-red-50 border border-red-200 rounded px-2 py-1">
              {formError}
            </div>
          )}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] text-slate-600 mb-0.5">
                Product ID (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. ZE-10T"
                value={newProduct.productId}
                onChange={(e) =>
                  setNewProduct((p) => ({ ...p, productId: e.target.value }))
                }
                className="w-full px-2 py-1.5 border border-slate-300 rounded text-xs bg-white"
              />
            </div>
            <div>
              <label className="block text-[11px] text-slate-600 mb-0.5">Model</label>
              <input
                type="text"
                placeholder="e.g. ZE-10T"
                value={newProduct.model || ''}
                onChange={(e) =>
                  setNewProduct((p) => ({ ...p, model: e.target.value }))
                }
                className="w-full px-2 py-1.5 border border-slate-300 rounded text-xs bg-white"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-[11px] text-slate-600 mb-0.5">Product Name *</label>
              <input
                type="text"
                placeholder="e.g. Wire Crimping Machine"
                value={newProduct.name}
                onChange={(e) =>
                  setNewProduct((p) => ({ ...p, name: e.target.value }))
                }
                className="w-full px-2 py-1.5 border border-slate-300 rounded text-xs bg-white"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-[11px] text-slate-600 mb-0.5">
                Description (Optional)
              </label>
              <textarea
                rows={2}
                placeholder="Specifications / details"
                value={newProduct.description}
                onChange={(e) =>
                  setNewProduct((p) => ({ ...p, description: e.target.value }))
                }
                className="w-full px-2 py-1.5 border border-slate-300 rounded text-xs bg-white"
              />
            </div>
            <div>
              <label className="block text-[11px] text-slate-600 mb-0.5">HSN/SAC</label>
              <input
                type="text"
                value={newProduct.hsnSac}
                onChange={(e) =>
                  setNewProduct((p) => ({ ...p, hsnSac: e.target.value }))
                }
                className="w-full px-2 py-1.5 border border-slate-300 rounded text-xs bg-white"
              />
            </div>
            <div>
              <label className="block text-[11px] text-slate-600 mb-0.5">Unit</label>
              <input
                type="text"
                value={newProduct.unit}
                onChange={(e) =>
                  setNewProduct((p) => ({ ...p, unit: e.target.value }))
                }
                className="w-full px-2 py-1.5 border border-slate-300 rounded text-xs bg-white"
              />
            </div>
            <div>
              <label className="block text-[11px] text-slate-600 mb-0.5">Rate (₹)</label>
              <input
                type="number"
                min={0}
                step="0.01"
                placeholder="0"
                value={newRateInput}
                onChange={(e) => setNewRateInput(e.target.value)}
                className="w-full px-2 py-1.5 border border-slate-300 rounded text-xs bg-white"
              />
            </div>
            <div>
              <label className="block text-[11px] text-slate-600 mb-0.5">GST %</label>
              <div className="flex gap-1.5">
                <select
                  value={
                    newCustomGst || !PRESET_GST_RATES.includes(newProduct.gstRate)
                      ? 'custom'
                      : String(newProduct.gstRate)
                  }
                  onChange={(e) => {
                    if (e.target.value === 'custom') {
                      setNewCustomGst(true);
                    } else {
                      setNewCustomGst(false);
                      setNewProduct((p) => ({
                        ...p,
                        gstRate: parseFloat(e.target.value) || 0,
                      }));
                    }
                  }}
                  className="w-full px-2 py-1.5 border border-slate-300 rounded text-xs bg-white"
                >
                  <option value="0">0%</option>
                  <option value="5">5%</option>
                  <option value="12">12%</option>
                  <option value="18">18%</option>
                  <option value="28">28%</option>
                  <option value="custom">Custom %</option>
                </select>
                {(newCustomGst || !PRESET_GST_RATES.includes(newProduct.gstRate)) && (
                  <input
                    type="number"
                    min={0}
                    max={100}
                    step="0.01"
                    placeholder="%"
                    value={newProduct.gstRate === 0 ? '' : newProduct.gstRate}
                    onChange={(e) =>
                      setNewProduct((p) => ({
                        ...p,
                        gstRate: Math.max(0, parseFloat(e.target.value) || 0),
                      }))
                    }
                    className="w-20 px-2 py-1.5 border border-slate-300 rounded text-xs bg-white"
                  />
                )}
              </div>
            </div>
          </div>
          <button
            type="submit"
            className="w-full py-1.5 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium transition"
          >
            {editingCatalogId ? 'Save Changes' : 'Save & Add to Document'}
          </button>
        </form>
      )}

      {/* Searchable Product Dropdown */}
      <div ref={containerRef} className="relative">
        <div className="flex items-center justify-between mb-1">
          <label className="block text-xs font-medium text-slate-700">
            Search Product by ID or Name
          </label>
          <span className="text-[10px] text-slate-400 hidden sm:inline">
            Type to search · ↑ ↓ to choose · Enter to add
          </span>
        </div>
        <div className="relative flex items-center">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" />
          <input
            type="text"
            value={query}
            onFocus={() => setDropdownOpen(true)}
            onKeyDown={handleSearchKeyDown}
            onChange={(e) => {
              setQuery(e.target.value);
              setHighlightIdx(0);
              setDropdownOpen(true);
            }}
            placeholder="Search Product ID (e.g. ZE-6T, BOTWISTT1000M)..."
            className="w-full pl-8 pr-8 py-2 border border-slate-300 rounded-md text-xs bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
          />
          <button
            type="button"
            onClick={() => setDropdownOpen((o) => !o)}
            className="absolute right-2 text-slate-400 hover:text-slate-600"
            aria-label="Toggle product dropdown"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>

        {dropdownOpen && (
          <div className="absolute z-30 mt-1 w-full max-h-56 overflow-y-auto bg-white border border-slate-200 rounded-md shadow-lg divide-y divide-slate-100">
            {filteredCatalog.length === 0 ? (
              <div className="px-3 py-3 text-xs text-slate-500 text-center">
                No product found for &ldquo;{query}&rdquo;.{' '}
                <button
                  type="button"
                  onClick={() => {
                    setNewProduct({ ...EMPTY_NEW_PRODUCT, productId: query.trim() });
                    setShowAddForm(true);
                    setDropdownOpen(false);
                  }}
                  className="text-blue-600 hover:underline font-medium"
                >
                  + Add &ldquo;{query.trim()}&rdquo;
                </button>
              </div>
            ) : (
              filteredCatalog.map((p, idx) => (
                <div
                  key={p.productId}
                  onMouseEnter={() => setHighlightIdx(idx)}
                  onClick={() => handlePickProduct(p)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handlePickProduct(p);
                    }
                  }}
                  className={`w-full text-left px-3 py-2 flex items-center justify-between gap-2 cursor-pointer transition ${
                    idx === highlightIdx ? 'bg-blue-50' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="inline-block px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-mono text-[10px] font-semibold shrink-0">
                        {p.productId}
                      </span>
                      <span className="text-xs font-medium text-slate-900 truncate">
                        {p.name}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {p.category ? `${p.category} • ` : ''}HSN: {p.hsnSac} • GST: {p.gstRate}%
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-semibold text-slate-800">
                      {formatINR(p.rate)}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => startEditCatalogProduct(p, e)}
                      className="p-1 rounded text-slate-400 hover:text-blue-600 hover:bg-blue-100/70 transition"
                      title="Edit catalog product"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Selected Products in Document */}
      <div className="space-y-2 pt-1">
        {items.length === 0 ? (
          <div className="border border-dashed border-slate-300 rounded-lg p-4 text-center text-xs text-slate-500 bg-slate-50/50">
            No products added yet. Search by Product ID above or click &ldquo;+ Add Product&rdquo;.
          </div>
        ) : (
          items.map((item, idx) => (
            <div
              key={item.id}
              className="border border-slate-200 rounded-md p-2.5 bg-slate-50/70 space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-bold text-slate-400">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {(item.productId || item.model) && (
                      <span className="px-1.5 py-0.5 rounded bg-slate-200/80 text-slate-700 font-mono text-[10px] font-semibold">
                        {item.productId || item.model}
                      </span>
                    )}
                    <span className="text-xs font-medium text-slate-900 truncate">
                      {item.name}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-xs font-semibold text-slate-800 mr-1">
                    {formatINR((item.qty || 0) * (item.rate || 0))}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingItemIds((prev) => ({
                        ...prev,
                        [item.id]: !prev[item.id],
                      }))
                    }
                    className={`p-0.5 rounded transition ${
                      editingItemIds[item.id]
                        ? 'text-blue-600 bg-blue-100'
                        : 'text-slate-400 hover:text-blue-600'
                    }`}
                    title="Edit product details"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.id)}
                    className="text-red-500 hover:text-red-700 p-0.5"
                    title="Remove item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {editingItemIds[item.id] && (
                <div className="grid grid-cols-2 gap-2 pt-1 pb-1 border-b border-slate-200">
                  <div className="col-span-2">
                    <label className="block text-[10px] text-slate-500 mb-0.5">
                      Product Name
                    </label>
                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) => onUpdateItem(item.id, { name: e.target.value })}
                      className="w-full px-2 py-1 border border-slate-300 rounded text-xs bg-white"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-[10px] text-slate-500 mb-0.5">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={item.description}
                      onChange={(e) =>
                        onUpdateItem(item.id, { description: e.target.value })
                      }
                      className="w-full px-2 py-1 border border-slate-300 rounded text-xs bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-500 mb-0.5">HSN/SAC</label>
                    <input
                      type="text"
                      value={item.hsnSac}
                      onChange={(e) => onUpdateItem(item.id, { hsnSac: e.target.value })}
                      className="w-full px-2 py-1 border border-slate-300 rounded text-xs bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-500 mb-0.5">Unit</label>
                    <input
                      type="text"
                      value={item.unit}
                      onChange={(e) => onUpdateItem(item.id, { unit: e.target.value })}
                      className="w-full px-2 py-1 border border-slate-300 rounded text-xs bg-white"
                    />
                  </div>
                </div>
              )}

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-[10px] text-slate-500 mb-0.5">Qty</label>
                <input
                  type="number"
                  min={1}
                  step={1}
                  value={item.qty}
                  onChange={(e) => {
                    const parsed = parseInt(e.target.value, 10);
                    onUpdateItem(item.id, {
                      qty: Number.isNaN(parsed) ? 1 : Math.max(1, parsed),
                    });
                  }}
                  className="w-full px-2 py-1 border border-slate-300 rounded text-xs bg-white"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500 mb-0.5">Rate (₹)</label>
                <input
                  type="number"
                  min={0}
                  step="0.01"
                  placeholder="0"
                  value={item.rate === 0 ? '' : item.rate}
                  onChange={(e) => {
                    const val = e.target.value;
                    onUpdateItem(item.id, {
                      rate: val === '' ? 0 : Math.max(0, parseFloat(val) || 0),
                    });
                  }}
                  className="w-full px-2 py-1 border border-slate-300 rounded text-xs bg-white"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500 mb-0.5">GST %</label>
                <div className="flex gap-1">
                  <select
                    value={
                      customGstIds[item.id] || !PRESET_GST_RATES.includes(item.gstRate)
                        ? 'custom'
                        : String(item.gstRate)
                    }
                    onChange={(e) => {
                      if (e.target.value === 'custom') {
                        setCustomGstIds((prev) => ({ ...prev, [item.id]: true }));
                      } else {
                        setCustomGstIds((prev) => ({ ...prev, [item.id]: false }));
                        onUpdateItem(item.id, {
                          gstRate: parseFloat(e.target.value) || 0,
                        });
                      }
                    }}
                    className="w-full px-1.5 py-1 border border-slate-300 rounded text-xs bg-white"
                  >
                    <option value="0">0%</option>
                    <option value="5">5%</option>
                    <option value="12">12%</option>
                    <option value="18">18%</option>
                    <option value="28">28%</option>
                    <option value="custom">Custom %</option>
                  </select>
                  {(customGstIds[item.id] || !PRESET_GST_RATES.includes(item.gstRate)) && (
                    <input
                      type="number"
                      min={0}
                      max={100}
                      step="0.01"
                      placeholder="%"
                      value={item.gstRate === 0 ? '' : item.gstRate}
                      onChange={(e) =>
                        onUpdateItem(item.id, {
                          gstRate:
                            e.target.value === ''
                              ? 0
                              : Math.max(0, parseFloat(e.target.value) || 0),
                        })
                      }
                      className="w-16 px-1.5 py-1 border border-slate-300 rounded text-xs bg-white"
                    />
                  )}
                </div>
              </div>
            </div>

            {showQuotationFields && (
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] text-slate-500 mb-0.5">Model</label>
                  <input
                    type="text"
                    value={item.model || ''}
                    onChange={(e) => onUpdateItem(item.id, { model: e.target.value })}
                    className="w-full px-2 py-1 border border-slate-300 rounded text-xs bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 mb-0.5">
                    Notes / Accessories
                  </label>
                  <input
                    type="text"
                    value={item.notes || ''}
                    onChange={(e) => onUpdateItem(item.id, { notes: e.target.value })}
                    className="w-full px-2 py-1 border border-slate-300 rounded text-xs bg-white"
                  />
                </div>
              </div>
            )}
          </div>
        ))
        )}
      </div>
    </section>
  );
};
