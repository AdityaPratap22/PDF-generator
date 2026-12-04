import React from 'react';
import type { DocumentData } from '../../types/document';
import { type ComputedTotals, formatINR } from '../../utils/indianFormat';

interface Props {
  doc: DocumentData;
  totals: ComputedTotals;
}

export const QuotationTemplate: React.FC<Props> = ({ doc, totals }) => {
  const totalGstRate =
    totals.items.length > 0 ? totals.items[0].gstRate : 18;
  const totalTaxAmount = totals.cgstTotal + totals.sgstTotal + totals.igstTotal;

  return (
    <div className="pdf-sheet bg-white text-[#111827] text-[10px] leading-[1.45] font-sans flex flex-col justify-between min-h-[1040px]">
      <div className="space-y-4">
        {/* Top Header */}
        <div className="flex justify-between items-start gap-4 pb-3 border-b border-[#cbd5e1]">
          <div className="flex items-start gap-3 max-w-[66%]">
            {doc.seller.logoDataUrl && (
              <img
                src={doc.seller.logoDataUrl}
                alt="Company Logo"
                className="w-[62px] h-[62px] object-contain shrink-0"
              />
            )}
            <div className="space-y-0.5">
              <div className="text-[20px] font-bold text-[#111827] leading-tight">
                {doc.seller.name}
              </div>
              {(doc.seller.website || doc.seller.phone) && (
                <div className="text-[9px] font-semibold text-[#1f2937]">
                  {doc.seller.website && <span>Website: {doc.seller.website}</span>}
                  {doc.seller.website && doc.seller.phone && <span className="mx-1.5">|</span>}
                  {doc.seller.phone && <span>Phone: {doc.seller.phone}</span>}
                </div>
              )}
              <div className="text-[9px] font-bold text-[#111827]">
                {doc.seller.branchLabel ? `Bill From — ${doc.seller.branchLabel}` : 'Bill From'}
                {doc.seller.gstin ? ` · GSTIN ${doc.seller.gstin}` : ''}
              </div>
              <div className="whitespace-pre-line text-[9px] font-semibold text-[#1f2937] leading-[1.35]">
                {doc.seller.address}
              </div>
            </div>
          </div>

          {/* Right Quotation Box */}
          <div className="border border-[#374151] rounded-xl px-4 py-3 min-w-[205px] text-right shadow-xs">
            <div className="text-[11px] font-bold tracking-[0.22em] text-[#111827] uppercase mb-2">
              QUOTATION
            </div>
            <div className="space-y-1 text-[9.5px]">
              <div className="flex justify-end gap-2">
                <span className="text-[#4b5563]">Date of Issue</span>
                <span className="font-bold text-[#111827] min-w-[72px] text-right">
                  {doc.date}
                </span>
              </div>
              {doc.validTill && (
                <div className="flex justify-end gap-2">
                  <span className="text-[#4b5563]">Valid till</span>
                  <span className="font-bold text-[#111827] min-w-[72px] text-right">
                    {doc.validTill}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bill To / Issue To Card */}
        {doc.customerDisplayMode !== 'pricing_only' && (
          <div className="border border-[#d1d5db] rounded-xl p-3.5 text-[9.5px] space-y-0.5">
            <div className="font-bold text-[#111827] mb-1">
              {doc.customerDisplayMode === 'issue_to' ? 'Issue To' : 'Bill To'}
            </div>
            {doc.billTo.name && <div className="text-[#111827]">{doc.billTo.name}</div>}
            {doc.billTo.gstin && (
              <div className="text-[#1f2937]">GSTIN: {doc.billTo.gstin}</div>
            )}
            {doc.billTo.phone && (
              <div className="text-[#1f2937]">Phone: {doc.billTo.phone}</div>
            )}
            <div className="whitespace-pre-line text-[#1f2937] leading-[1.4]">
              {doc.billTo.address}
            </div>
          </div>
        )}

        {/* Items Table */}
        <div className="border border-[#d1d5db] rounded-md overflow-hidden">
          <table className="w-full border-collapse text-[9.5px]">
            <thead>
              <tr className="bg-[#e5e7eb] text-[#111827] font-bold border-b border-[#d1d5db]">
                <th className="border-r border-[#d1d5db] px-2.5 py-2 text-center w-[30px]">#</th>
                <th className="border-r border-[#d1d5db] px-2.5 py-2 text-left">
                  Product Description
                </th>
                <th className="border-r border-[#d1d5db] px-2.5 py-2 text-left w-[72px]">
                  Model
                </th>
                <th className="border-r border-[#d1d5db] px-2.5 py-2 text-left w-[125px]">
                  Notes / Accessories
                </th>
                <th className="border-r border-[#d1d5db] px-2.5 py-2 text-right w-[40px]">Qty</th>
                <th className="border-r border-[#d1d5db] px-2.5 py-2 text-right w-[86px]">
                  Unit Price
                </th>
                <th className="px-2.5 py-2 text-right w-[88px]">Amount</th>
              </tr>
            </thead>
            <tbody>
              {totals.items.map((item, idx) => (
                <tr key={item.id} className="border-b border-[#d1d5db] last:border-b-0 align-top">
                  <td className="border-r border-[#d1d5db] px-2.5 py-2 text-center">{idx + 1}</td>
                  <td className="border-r border-[#d1d5db] px-2.5 py-2">
                    <div className="text-[#111827]">{item.name}</div>
                    {item.description && (
                      <div className="whitespace-pre-line text-[8.5px] text-[#4b5563] mt-0.5">
                        {item.description}
                      </div>
                    )}
                  </td>
                  <td className="border-r border-[#d1d5db] px-2.5 py-2 text-[#1f2937]">
                    {item.model || '—'}
                  </td>
                  <td className="border-r border-[#d1d5db] px-2.5 py-2 text-[#1f2937] whitespace-pre-line">
                    {item.notes || '—'}
                  </td>
                  <td className="border-r border-[#d1d5db] px-2.5 py-2 text-right">
                    {item.qty}
                  </td>
                  <td className="border-r border-[#d1d5db] px-2.5 py-2 text-right">
                    {formatINR(item.rate)}
                  </td>
                  <td className="px-2.5 py-2 text-right">{formatINR(item.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals Summary */}
        <div className="flex justify-end pt-1">
          <div className="w-[42%] text-[9.5px] space-y-1.5">
            <div className="flex justify-between">
              <span className="text-[#374151]">Subtotal</span>
              <span className="text-[#111827]">{formatINR(totals.subTotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#374151]">Discount</span>
              <span className="text-[#111827]">{formatINR(totals.discount)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#374151]">Taxable Amount</span>
              <span className="text-[#111827]">{formatINR(totals.taxableAmount)}</span>
            </div>
            {totals.isInterstate ? (
              <div className="flex justify-between">
                <span className="text-[#374151]">GST ({totalGstRate}%)</span>
                <span className="text-[#111827]">{formatINR(totalTaxAmount)}</span>
              </div>
            ) : (
              <>
                <div className="flex justify-between">
                  <span className="text-[#374151]">CGST ({totalGstRate / 2}%)</span>
                  <span className="text-[#111827]">{formatINR(totals.cgstTotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#374151]">SGST ({totalGstRate / 2}%)</span>
                  <span className="text-[#111827]">{formatINR(totals.sgstTotal)}</span>
                </div>
              </>
            )}

            <div className="border-t-2 border-[#111827] pt-2 mt-1.5 flex justify-between items-center font-bold text-[12px] text-[#111827]">
              <span>Grand Total</span>
              <span>{formatINR(totals.grandTotal)}</span>
            </div>
          </div>
        </div>

        {/* Bank Details & GSTIN Card */}
        {(doc.seller.gstin || doc.bankDetails.bankName || doc.bankDetails.accountNo) && (
          <div className="bg-[#f8fafc] border border-[#e2e8f0] rounded-xl px-5 py-4 flex justify-between items-center gap-4">
            <div className="text-[12px] text-[#1f2937]">
              {doc.seller.gstin && <span>GSTIN: {doc.seller.gstin}</span>}
            </div>
            <div className="text-right">
              {doc.bankDetails.bankName && (
                <div className="text-[13px] font-bold text-[#111827]">
                  {doc.bankDetails.bankName}
                </div>
              )}
              {doc.bankDetails.accountNo && (
                <div className="text-[13px] font-bold text-[#111827]">
                  Account No. {doc.bankDetails.accountNo}
                </div>
              )}
              {doc.bankDetails.ifsc && (
                <div className="text-[9.5px] font-bold text-[#374151] mt-0.5">
                  IFSC: {doc.bankDetails.ifsc}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Terms & Conditions Card */}
        {doc.termsAndConditions && (
          <div className="border border-[#d1d5db] rounded-xl px-4 py-3 text-[9px]">
            <div className="font-bold text-[#111827] text-[10px] mb-1.5">
              Terms &amp; Conditions
            </div>
            <div className="whitespace-pre-line text-[#1f2937] leading-[1.5]">
              {doc.termsAndConditions}
            </div>
          </div>
        )}
      </div>

      {/* Optional Signature / Bottom spacer */}
      <div className="pt-4">
        {doc.showSignature && (
          <div className="flex justify-end">
            <div className="text-center pt-6">
              <div className="w-[180px] border-b border-[#374151] mb-1" />
              <div className="text-[9px] text-[#4b5563]">Authorized Signature</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
