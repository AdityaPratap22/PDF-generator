import React from 'react';
import type { DocumentData } from '../../types/document';
import { type ComputedTotals, formatINR, formatIndianNumber } from '../../utils/indianFormat';

interface Props {
  doc: DocumentData;
  totals: ComputedTotals;
}

export const TaxInvoiceTemplate: React.FC<Props> = ({ doc, totals }) => {
  const shipParty = doc.sameAsBillTo ? doc.billTo : doc.shipTo;

  return (
    <div className="pdf-sheet bg-white text-[#111827] text-[10.5px] leading-[1.4] font-sans flex flex-col justify-between min-h-[1040px]">
      <div className="border border-[#9ca3af] flex-1 flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-stretch border-b border-[#9ca3af] p-3">
          <div className="flex gap-3 items-start max-w-[65%]">
            {doc.seller.logoDataUrl && (
              <img
                src={doc.seller.logoDataUrl}
                alt="Company Logo"
                className="w-[62px] h-[62px] object-contain shrink-0"
              />
            )}
            <div>
              <div className="text-[13px] font-bold tracking-tight text-[#111827]">
                {doc.seller.name}
              </div>
              <div className="whitespace-pre-line text-[9.5px] text-[#1f2937] leading-[1.35]">
                {doc.seller.address}
              </div>
              {doc.seller.gstin && (
                <div className="text-[9.5px] text-[#1f2937] mt-0.5">
                  GSTIN {doc.seller.gstin}
                </div>
              )}
              {doc.seller.email && (
                <div className="text-[9.5px] text-[#1f2937]">{doc.seller.email}</div>
              )}
            </div>
          </div>
          <div className="flex items-end justify-end">
            <h1 className="text-[22px] font-normal tracking-wide text-[#111827] uppercase leading-none">
              TAX INVOICE
            </h1>
          </div>
        </div>

        {/* Invoice Meta */}
        <div className="grid grid-cols-2 border-b border-[#9ca3af]">
          <div className="border-r border-[#9ca3af] px-2.5 py-2 space-y-0.5">
            <div className="grid grid-cols-[95px_12px_1fr] text-[9.5px]">
              <span>#</span>
              <span>:</span>
              <span className="font-bold">{doc.docNumber}</span>
            </div>
            <div className="grid grid-cols-[95px_12px_1fr] text-[9.5px]">
              <span>Invoice Date</span>
              <span>:</span>
              <span className="font-bold">{doc.date}</span>
            </div>
            {doc.terms && (
              <div className="grid grid-cols-[95px_12px_1fr] text-[9.5px]">
                <span>Terms</span>
                <span>:</span>
                <span className="font-bold">{doc.terms}</span>
              </div>
            )}
            {doc.dueDate && (
              <div className="grid grid-cols-[95px_12px_1fr] text-[9.5px]">
                <span>Due Date</span>
                <span>:</span>
                <span className="font-bold">{doc.dueDate}</span>
              </div>
            )}
          </div>
          <div className="px-2.5 py-2">
            <div className="grid grid-cols-[100px_12px_1fr] text-[9.5px]">
              <span>Place Of Supply</span>
              <span>:</span>
              <span className="font-bold">{doc.placeOfSupply}</span>
            </div>
          </div>
        </div>

        {doc.customerDisplayMode === 'bill_and_ship' && (
          <>
            {/* Bill To / Ship To Headers */}
            <div className="grid grid-cols-2 bg-[#f3f4f6] border-b border-[#9ca3af] text-[9.5px] font-semibold text-[#111827]">
              <div className="border-r border-[#9ca3af] px-2.5 py-1">Bill To</div>
              <div className="px-2.5 py-1">Ship To</div>
            </div>

            {/* Bill To / Ship To Content */}
            <div className="grid grid-cols-2 border-b border-[#9ca3af] text-[9.5px]">
              <div className="border-r border-[#9ca3af] px-2.5 py-2">
                {doc.billTo.name && <div className="font-bold text-[#111827]">{doc.billTo.name}</div>}
                <div className="whitespace-pre-line text-[#1f2937] leading-[1.35]">
                  {doc.billTo.address}
                </div>
                {doc.billTo.gstin && (
                  <div className="mt-0.5 text-[#1f2937]">GSTIN {doc.billTo.gstin}</div>
                )}
                {doc.billTo.phone && (
                  <div className="text-[#1f2937]">Phone: {doc.billTo.phone}</div>
                )}
              </div>
              <div className="px-2.5 py-2">
                {shipParty.name && <div className="font-bold text-[#111827]">{shipParty.name}</div>}
                <div className="whitespace-pre-line text-[#1f2937] leading-[1.35]">
                  {shipParty.address}
                </div>
                {shipParty.gstin && (
                  <div className="mt-0.5 text-[#1f2937]">GSTIN {shipParty.gstin}</div>
                )}
                {shipParty.phone && (
                  <div className="text-[#1f2937]">Phone: {shipParty.phone}</div>
                )}
              </div>
            </div>
          </>
        )}

        {doc.customerDisplayMode === 'issue_to' && (
          <>
            <div className="bg-[#f3f4f6] border-b border-[#9ca3af] text-[9.5px] font-semibold text-[#111827] px-2.5 py-1">
              Issue To
            </div>
            <div className="border-b border-[#9ca3af] text-[9.5px] px-2.5 py-2">
              {doc.billTo.name && <div className="font-bold text-[#111827]">{doc.billTo.name}</div>}
              <div className="whitespace-pre-line text-[#1f2937] leading-[1.35]">
                {doc.billTo.address}
              </div>
              {doc.billTo.gstin && (
                <div className="mt-0.5 text-[#1f2937]">GSTIN {doc.billTo.gstin}</div>
              )}
              {doc.billTo.phone && (
                <div className="text-[#1f2937]">Phone: {doc.billTo.phone}</div>
              )}
            </div>
          </>
        )}

        {/* Items Table */}
        <table className="w-full border-collapse text-[9.5px]">
          <thead>
            <tr className="bg-[#f3f4f6] text-[#111827] font-semibold border-b border-[#9ca3af]">
              <th className="border-r border-[#9ca3af] px-2 py-1.5 text-center w-[28px]" rowSpan={2}>
                #
              </th>
              <th className="border-r border-[#9ca3af] px-2 py-1.5 text-left" rowSpan={2}>
                Item &amp; Description
              </th>
              <th className="border-r border-[#9ca3af] px-2 py-1.5 text-center w-[62px]" rowSpan={2}>
                HSN<br />/SAC
              </th>
              <th className="border-r border-[#9ca3af] px-2 py-1.5 text-right w-[48px]" rowSpan={2}>
                Qty
              </th>
              <th className="border-r border-[#9ca3af] px-2 py-1.5 text-right w-[68px]" rowSpan={2}>
                Rate
              </th>
              {totals.isInterstate ? (
                <th className="border-r border-[#9ca3af] px-2 py-1 text-center border-b" colSpan={2}>
                  IGST
                </th>
              ) : (
                <>
                  <th className="border-r border-[#9ca3af] px-2 py-1 text-center border-b" colSpan={2}>
                    CGST
                  </th>
                  <th className="border-r border-[#9ca3af] px-2 py-1 text-center border-b" colSpan={2}>
                    SGST
                  </th>
                </>
              )}
              <th className="px-2 py-1.5 text-right w-[74px]" rowSpan={2}>
                Amount
              </th>
            </tr>
            <tr className="bg-[#f3f4f6] text-[#111827] font-semibold border-b border-[#9ca3af]">
              {totals.isInterstate ? (
                <>
                  <th className="border-r border-[#9ca3af] px-1.5 py-1 text-right w-[34px]">%</th>
                  <th className="border-r border-[#9ca3af] px-1.5 py-1 text-right w-[62px]">Amt</th>
                </>
              ) : (
                <>
                  <th className="border-r border-[#9ca3af] px-1.5 py-1 text-right w-[32px]">%</th>
                  <th className="border-r border-[#9ca3af] px-1.5 py-1 text-right w-[58px]">Amt</th>
                  <th className="border-r border-[#9ca3af] px-1.5 py-1 text-right w-[32px]">%</th>
                  <th className="border-r border-[#9ca3af] px-1.5 py-1 text-right w-[58px]">Amt</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {totals.items.map((item, idx) => (
              <tr key={item.id} className="border-b border-[#9ca3af] align-top">
                <td className="border-r border-[#9ca3af] px-2 py-2 text-center">{idx + 1}</td>
                <td className="border-r border-[#9ca3af] px-2 py-2">
                  <div className="text-[#111827]">{item.name}</div>
                  {item.description && (
                    <div className="whitespace-pre-line text-[8.5px] text-[#4b5563] mt-0.5">
                      {item.description}
                    </div>
                  )}
                </td>
                <td className="border-r border-[#9ca3af] px-2 py-2 text-center break-all">
                  {item.hsnSac}
                </td>
                <td className="border-r border-[#9ca3af] px-2 py-2 text-right">
                  <div>{formatIndianNumber(item.qty, 2)}</div>
                  {item.unit && <div className="text-[8.5px] text-[#374151]">{item.unit}</div>}
                </td>
                <td className="border-r border-[#9ca3af] px-2 py-2 text-right">
                  {formatIndianNumber(item.rate, 2)}
                </td>
                {totals.isInterstate ? (
                  <>
                    <td className="border-r border-[#9ca3af] px-1.5 py-2 text-right">
                      {item.igstRate}%
                    </td>
                    <td className="border-r border-[#9ca3af] px-1.5 py-2 text-right">
                      {formatIndianNumber(item.igstAmount, 2)}
                    </td>
                  </>
                ) : (
                  <>
                    <td className="border-r border-[#9ca3af] px-1.5 py-2 text-right">
                      {item.cgstRate}%
                    </td>
                    <td className="border-r border-[#9ca3af] px-1.5 py-2 text-right">
                      {formatIndianNumber(item.cgstAmount, 2)}
                    </td>
                    <td className="border-r border-[#9ca3af] px-1.5 py-2 text-right">
                      {item.sgstRate}%
                    </td>
                    <td className="border-r border-[#9ca3af] px-1.5 py-2 text-right">
                      {formatIndianNumber(item.sgstAmount, 2)}
                    </td>
                  </>
                )}
                <td className="px-2 py-2 text-right">
                  {formatIndianNumber(item.amount, 2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Bottom Section: Left Notes/Terms & Right Totals/Signature */}
        <div className="grid grid-cols-[1.25fr_1fr] items-start flex-1">
          {/* Left Column */}
          <div className="p-2.5 space-y-3 text-[9.5px]">
            {doc.showTotalInWords && (
              <div>
                <div className="text-[#4b5563]">Total In Words</div>
                <div className="font-bold italic text-[#111827] mt-0.5">
                  {totals.totalInWords}
                </div>
              </div>
            )}

            {doc.notes && (
              <div>
                <div className="text-[#4b5563]">Notes</div>
                <div className="whitespace-pre-line text-[#111827] mt-0.5">{doc.notes}</div>
              </div>
            )}

            {(doc.bankDetails.bankName || doc.bankDetails.accountNo) && (
              <div>
                <div className="text-[#111827] mb-1.5">Here are our Bank Details:</div>
                <div className="text-[#111827] leading-[1.4]">
                  {doc.bankDetails.accountName && <div>{doc.bankDetails.accountName}</div>}
                  {doc.bankDetails.bankName && <div>{doc.bankDetails.bankName}</div>}
                  {doc.bankDetails.branch && (
                    <div className="whitespace-pre-line">{doc.bankDetails.branch}</div>
                  )}
                  {doc.bankDetails.accountNo && (
                    <div>Account No: {doc.bankDetails.accountNo}</div>
                  )}
                  {doc.bankDetails.ifsc && <div>IFSC: {doc.bankDetails.ifsc}</div>}
                </div>
              </div>
            )}

            {doc.termsAndConditions && (
              <div>
                <div className="text-[#4b5563]">Terms &amp; Conditions</div>
                <div className="whitespace-pre-line text-[#111827] mt-0.5 leading-[1.4]">
                  {doc.termsAndConditions}
                </div>
              </div>
            )}
          </div>

          {/* Right Column */}
          <div className="flex flex-col text-[9.5px] border-l border-[#9ca3af]">
            <div className="p-2.5 space-y-1.5 border-b border-[#9ca3af]">
              <div className="flex justify-between">
                <span className="text-[#111827]">Sub Total</span>
                <span className="font-medium">{formatIndianNumber(totals.subTotal, 2)}</span>
              </div>
              {totals.taxGroups.map((tg) => (
                <div key={tg.label} className="flex justify-between">
                  <span className="text-[#111827]">{tg.label}</span>
                  <span>{formatIndianNumber(tg.amount, 2)}</span>
                </div>
              ))}
              <div className="flex justify-between font-bold text-[10px] pt-0.5">
                <span>Total</span>
                <span>{formatINR(totals.grandTotal)}</span>
              </div>
              <div className="flex justify-between font-bold text-[10px]">
                <span>Balance Due</span>
                <span>{formatINR(totals.grandTotal)}</span>
              </div>
            </div>

            {doc.showSignature && (
              <div className="h-[155px] border-b border-[#9ca3af] flex flex-col justify-end items-center pb-2">
                <div className="text-[9.5px] text-[#374151]">Authorized Signature</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Page Footer */}
      <div className="flex justify-end items-center pt-2 text-[9px] text-[#6b7280]">
        <span>1</span>
      </div>
    </div>
  );
};
