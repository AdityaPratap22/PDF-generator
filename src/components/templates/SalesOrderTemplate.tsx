import React from 'react';
import type { DocumentData } from '../../types/document';
import { type ComputedTotals, formatINR, formatIndianNumber } from '../../utils/indianFormat';

interface Props {
  doc: DocumentData;
  totals: ComputedTotals;
}

export const SalesOrderTemplate: React.FC<Props> = ({ doc, totals }) => {
  const shipParty = doc.sameAsBillTo ? doc.billTo : doc.shipTo;

  return (
    <div className="pdf-sheet bg-white text-[#111827] text-[10.5px] leading-[1.45] font-sans flex flex-col justify-between min-h-[1040px]">
      <div>
        {/* Top Header */}
        <div className="flex justify-between items-start mb-5">
          <div className="max-w-[55%]">
            {doc.seller.logoDataUrl && (
              <img
                src={doc.seller.logoDataUrl}
                alt="Company Logo"
                className="w-[120px] h-[120px] object-contain mb-2"
              />
            )}
            <div className="text-[11px] font-bold text-[#111827]">{doc.seller.name}</div>
            <div className="whitespace-pre-line text-[9.5px] text-[#374151] leading-[1.35]">
              {doc.seller.address}
            </div>
            {doc.seller.gstin && (
              <div className="text-[9.5px] text-[#374151]">GSTIN {doc.seller.gstin}</div>
            )}
            {doc.seller.email && (
              <div className="text-[9.5px] text-[#374151]">{doc.seller.email}</div>
            )}
          </div>

          <div className="text-right pt-1">
            <div className="text-[28px] font-normal tracking-wide text-[#111827] leading-[1.15] uppercase">
              SALES ORDER
            </div>
            <div className="text-[10.5px] font-bold text-[#111827] mt-1">
              Sales Order# {doc.docNumber}
            </div>
          </div>
        </div>

        {/* Bill To */}
        {doc.customerDisplayMode !== 'pricing_only' && (
          <div className="text-[9.5px] mb-3.5 max-w-[56%]">
            <div className="text-[#4b5563] text-[10px]">
              {doc.customerDisplayMode === 'issue_to' ? 'Issue To' : 'Bill To'}
            </div>
            {doc.billTo.name && (
              <div className="font-bold text-[#111827] mt-0.5">{doc.billTo.name}</div>
            )}
            <div className="whitespace-pre-line text-[#374151] leading-[1.35]">
              {doc.billTo.address}
            </div>
            {doc.billTo.phone && (
              <div className="text-[#374151]">Ph: {doc.billTo.phone}</div>
            )}
            {doc.billTo.gstin && (
              <div className="text-[#374151]">GSTIN {doc.billTo.gstin}</div>
            )}
          </div>
        )}

        {/* Ship To & Order Meta */}
        <div className="flex justify-between items-end mb-4">
          {doc.customerDisplayMode === 'bill_and_ship' ? (
            <div className="text-[9.5px] max-w-[56%]">
              <div className="text-[#4b5563] text-[10px]">Ship To</div>
              {shipParty.name && (
                <div className="text-[#111827] mt-0.5">{shipParty.name}</div>
              )}
              <div className="whitespace-pre-line text-[#374151] leading-[1.35]">
                {shipParty.address}
              </div>
              {shipParty.phone && (
                <div className="text-[#374151]">Ph: {shipParty.phone}</div>
              )}
              {shipParty.gstin && (
                <div className="text-[#374151]">GSTIN {shipParty.gstin}</div>
              )}
            </div>
          ) : (
            <div />
          )}

          <div className="text-[9.5px] space-y-1.5 min-w-[235px]">
            <div className="flex justify-between gap-4">
              <span className="text-[#4b5563]">Order Date :</span>
              <span className="text-[#111827] text-right">{doc.date}</span>
            </div>
            {doc.refNumber && (
              <div className="flex justify-between gap-4">
                <span className="text-[#4b5563]">Ref# :</span>
                <div className="text-right text-[#111827]">
                  <div>{doc.refNumber}</div>
                  {doc.refDate && <div>Date : {doc.refDate}</div>}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Place of Supply */}
        <div className="text-[9.5px] text-[#374151] mb-3">
          Place Of Supply: {doc.placeOfSupply}
        </div>

        {/* Items Table */}
        <table className="w-full border-collapse text-[9.5px]">
          <thead>
            <tr className="bg-[#3c3c3c] text-white font-medium">
              <th className="px-2.5 py-2 text-center w-[32px]">#</th>
              <th className="px-2.5 py-2 text-left">Item &amp; Description</th>
              <th className="px-2.5 py-2 text-right w-[85px]">HSN/SAC</th>
              <th className="px-2.5 py-2 text-right w-[65px]">Qty</th>
              <th className="px-2.5 py-2 text-right w-[80px]">Rate</th>
              <th className="px-2.5 py-2 text-right w-[90px]">Amount</th>
            </tr>
          </thead>
          <tbody>
            {totals.items.map((item, idx) => (
              <tr key={item.id} className="border-b border-[#d1d5db] align-top">
                <td className="px-2.5 py-2.5 text-center">{idx + 1}</td>
                <td className="px-2.5 py-2.5">
                  <div className="text-[#111827] font-medium">{item.name}</div>
                  {item.description && (
                    <div className="whitespace-pre-line text-[9px] text-[#4b5563] mt-0.5 leading-[1.35]">
                      {item.description}
                    </div>
                  )}
                </td>
                <td className="px-2.5 py-2.5 text-right">{item.hsnSac}</td>
                <td className="px-2.5 py-2.5 text-right">
                  <div>{formatIndianNumber(item.qty, 2)}</div>
                  {item.unit && <div className="text-[8.5px] text-[#4b5563]">{item.unit}</div>}
                </td>
                <td className="px-2.5 py-2.5 text-right">{formatIndianNumber(item.rate, 2)}</td>
                <td className="px-2.5 py-2.5 text-right">{formatIndianNumber(item.amount, 2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals Summary */}
        <div className="flex justify-end mt-2">
          <div className="w-[48%] text-[9.5px]">
            <div className="flex justify-between py-1.5 px-2.5">
              <span className="text-[#374151]">Sub Total</span>
              <span className="text-[#111827]">{formatIndianNumber(totals.subTotal, 2)}</span>
            </div>
            {totals.taxGroups.map((tg) => (
              <div key={tg.label} className="flex justify-between py-1.5 px-2.5">
                <span className="text-[#374151]">{tg.label}</span>
                <span className="text-[#111827]">{formatIndianNumber(tg.amount, 2)}</span>
              </div>
            ))}
            <div className="flex justify-between py-2 px-2.5 bg-[#f3f4f6] font-bold text-[10.5px] mt-1">
              <span>Total</span>
              <span>{formatINR(totals.grandTotal)}</span>
            </div>
          </div>
        </div>

        {/* Total In Words */}
        {doc.showTotalInWords && (
          <div className="flex justify-end mt-3">
            <div className="w-[58%] flex justify-end gap-3 text-[9.5px]">
              <span className="text-[#4b5563] shrink-0">Total In Words:</span>
              <span className="font-bold italic text-[#111827] text-left">
                {totals.totalInWords}
              </span>
            </div>
          </div>
        )}

        {/* Notes / Bank Details */}
        {(doc.notes || doc.bankDetails.bankName || doc.bankDetails.accountNo) && (
          <div className="mt-6 text-[9.5px]">
            <div className="text-[#374151] text-[10.5px] mb-1">Notes</div>
            <div className="text-[#374151] leading-[1.4]">
              {doc.bankDetails.accountName && <div>{doc.bankDetails.accountName}</div>}
              {doc.bankDetails.bankName && <div>{doc.bankDetails.bankName}</div>}
              {doc.bankDetails.branch && (
                <div className="whitespace-pre-line">{doc.bankDetails.branch}</div>
              )}
              {doc.bankDetails.accountNo && <div>Account No: {doc.bankDetails.accountNo}</div>}
              {doc.bankDetails.ifsc && <div>IFSC: {doc.bankDetails.ifsc}</div>}
            </div>
            {doc.notes && (
              <div className="whitespace-pre-line text-[#374151] mt-3 leading-[1.4]">
                {doc.notes}
              </div>
            )}
          </div>
        )}

        {/* Terms & Conditions */}
        {doc.termsAndConditions && (
          <div className="mt-5 text-[9px]">
            <div className="text-[#374151] text-[10.5px] mb-1">Terms &amp; Conditions</div>
            <div className="whitespace-pre-line text-[#374151] leading-[1.45]">
              {doc.termsAndConditions}
            </div>
          </div>
        )}

        {/* Signature */}
        {doc.showSignature && (
          <div className="mt-8 flex items-end gap-2 text-[10.5px] text-[#374151]">
            <span>Authorized Signature</span>
            <span className="inline-block w-[220px] border-b border-[#111827] mb-1" />
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-[#9ca3af] pt-2 mt-8 flex justify-end text-[9px] text-[#6b7280]">
        <span>1</span>
      </div>
    </div>
  );
};
