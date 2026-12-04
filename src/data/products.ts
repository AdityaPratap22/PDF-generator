import type { CatalogProduct } from '../types/document';

function p(
  productId: string,
  model: string,
  name: string,
  rate: number,
  category: string,
  hsnSac = '84799090'
): CatalogProduct {
  return {
    productId,
    category,
    name,
    description: `Model no. ${model}`,
    model,
    notes: '—',
    hsnSac,
    unit: 'pcs',
    rate,
    gstRate: 18,
  };
}

export const DEFAULT_PRODUCTS: CatalogProduct[] = [
  // 1. Wire Crimping Machines
  p('ZE-6T', 'ZE-6T', 'ZE-6T Automatic Wire Crimping Machine', 150000, 'Wire Crimping Machines'),
  p('ZE-2T-PANEL', 'ZE-2T', 'ZE-2T Semi Automatic Side Panel Crimping Machine', 70000, 'Wire Crimping Machines'),
  p('ZE-5275', 'ZE-5275', 'ZE-5275 Stripping & Terminal Crimping Machine', 160000, 'Wire Crimping Machines'),
  p('ZE-2T-TERM', 'ZE-2T', 'ZE-2T Terminal Crimping Machine', 55000, 'Wire Crimping Machines'),
  p('ZE-FRC', 'ZE-FRC', 'ZE-FRC Semi Automatic Housing Ribbon Wire Crimping Machine', 35000, 'Wire Crimping Machines'),
  p('ZE-CR2T-DH', 'ZE-CR2T', 'ZE-CR2T Fully Automatic Double Head Wire Crimping Machine', 475000, 'Wire Crimping Machines'),
  p('ZE-1.5T', 'ZE-1.5 Ton', 'ZE-1.5 Ton Wire Crimping Machine', 49000, 'Wire Crimping Machines'),
  p('ZE-50KM', 'ZE-50 KM', 'ZE-50 KM Electric Battery Hydraulic Crimping Tool', 45000, 'Wire Crimping Machines'),
  p('ZE-60KM', 'ZE-60 KM', 'ZE-60 KM Electric Battery Hydraulic Crimping Tool', 75000, 'Wire Crimping Machines'),
  p('ZE-S1', 'ZE-S1', 'ZE-S1 Fully Automatic Single Head Wire Crimping Machine', 390000, 'Wire Crimping Machines'),
  p('ZE-50T', 'ZE-50T', 'ZE-50T Fully Automatic Wire Crimping Machine', 800000, 'Wire Crimping Machines'),
  p('ZE-30T', 'ZE-30T', 'ZE-30T Fully Automatic Thimble Wire Crimping Machine', 700000, 'Wire Crimping Machines'),
  p('ZE-2T-REGENTO', 'ZE-2T', 'ZE-2T Regento Wire Crimping Machine', 85000, 'Wire Crimping Machines'),

  // 2. Wire Cutting & Stripping Machines
  p('ZE-6MM', 'ZE-6mm', 'ZE-6mm PVC Wire Automatic Wire Cutting Stripping Machine', 90000, 'Wire Cutting & Stripping Machines'),
  p('ZE-516', 'ZE-516', 'ZE-516 Semi Automatic Wire Cutting Stripping Machine', 125000, 'Wire Cutting & Stripping Machines'),
  p('ZE-10MM', 'ZE-10mm', 'ZE-10mm PVC Wire Automatic Wire Cutting Stripping Machine', 110000, 'Wire Cutting & Stripping Machines'),
  p('ZE-515B', 'ZE-515B', 'ZE-515B 4mm Automatic Wire Cutting Stripping Machine', 78000, 'Wire Cutting & Stripping Machines'),
  p('ZE-320', 'ZE-320', 'ZE-320 Automatic Wire Cutting Stripping Machine', 85000, 'Wire Cutting & Stripping Machines'),
  p('ZE-25MM', 'ZE-25mm', 'ZE-25mm Automatic Wire Cutting Stripping Machine', 160000, 'Wire Cutting & Stripping Machines'),
  p('ZE-35MM', 'ZE-35mm', 'ZE-35mm PVC Wire Automatic Wire Cutting Stripping Machine', 260000, 'Wire Cutting & Stripping Machines'),
  p('ZE-BW100', 'ZE-BW100', 'ZE-BW100 Beaded Wire Cutting Stripping Machine', 125000, 'Wire Cutting & Stripping Machines'),
  p('ZE-2.5MM', 'ZE-2.5mm', 'ZE-2.5mm PVC Wire Automatic Wire Cutting Stripping Machine', 70000, 'Wire Cutting & Stripping Machines'),
  p('ZE-70SQMM', 'ZE-70Sqmm', 'ZE-70Sqmm Automatic Wire Cutting Stripping Machine', 300000, 'Wire Cutting & Stripping Machines'),

  // 3. Scrap Wire Stripping Machines
  p('ZE-KA200', 'ZE-KA200', 'ZE-KA200 Scrap Wire Machine KA', 60000, 'Scrap Wire Stripping Machines'),
  p('ZE-120M', 'ZE-120M', 'ZE-120M Semi Automatic Copper Scrap Wire Stripping Machine', 170000, 'Scrap Wire Stripping Machines'),
  p('ZE-025-AUTO', 'ZE-025', 'ZE-025 Automatic Copper Scrap Wire Stripping Machine', 24000, 'Scrap Wire Stripping Machines'),
  p('ZE-KOF', 'ZE-KOF', 'ZE-KOF Automatic Copper Scrap Wire Stripping Machine', 75000, 'Scrap Wire Stripping Machines'),
  p('ZE-025-MAN', 'ZE-025', 'ZE-025 Manual Scrap Wire Stripping Machine', 9500, 'Scrap Wire Stripping Machines'),
  p('ZE-S80', 'ZE-S80', 'ZE-S80 Automatic Copper Scrap Wire Stripping Machine', 85000, 'Scrap Wire Stripping Machines'),
  p('ZE-35', 'ZE-35', 'ZE-35 Automatic Scrap Wire Stripping Machine', 32000, 'Scrap Wire Stripping Machines'),
  p('ZE-038', 'ZE-038', 'ZE-038 Scrap Wire Stripping Machine', 40000, 'Scrap Wire Stripping Machines'),
  p('ZE-20-2', 'ZE-20-2', 'ZE-20-2 Scrap Wire Stripping Machine', 28000, 'Scrap Wire Stripping Machines'),

  // 4. Pneumatic Wire Stripping Machines
  p('ZE-3FN', 'ZE-3FN', 'ZE-3FN Pneumatic Wire Stripping Machine', 35000, 'Pneumatic Wire Stripping Machines'),
  p('ZE-310', 'ZE-310', 'ZE-310 Pneumatic Wire Stripping Machine', 32000, 'Pneumatic Wire Stripping Machines'),
  p('ZE-315', 'ZE-315', 'ZE-315 Pneumatic Wire Stripping Machine', 37000, 'Pneumatic Wire Stripping Machines'),
  p('ZE-3F', 'ZE-3F', 'ZE-3F Pneumatic Wire Stripping Machine', 25000, 'Pneumatic Wire Stripping Machines'),
  p('ZE-ISP250', 'ZE-ISP 250', 'ZE-ISP 250 Pneumatic Induction Wire Stripping Machine', 79000, 'Pneumatic Wire Stripping Machines'),
  p('ZE-305', 'ZE-305', 'ZE-305 Pneumatic Wire Stripping Machine', 30000, 'Pneumatic Wire Stripping Machines'),

  // 5. Automatic Wire Cutting, Stripping & Twisting Machines
  p('ZE-515T', 'ZE-515T', 'ZE-515T PVC Wire Cutting Stripping And Twisting Machine', 115000, 'Cutting, Stripping & Twisting'),
  p('ZE-TCF100', 'ZE-TCF100', 'ZE-TCF100 Two Core Flat Wire Cutting Stripping And Twisting Machine', 150000, 'Cutting, Stripping & Twisting'),
  p('ZE-TCFX', 'ZE-TCFX', 'ZE-TCFX Two Core Flat Cable Wire Cutting Stripping And Twisting Machine', 150000, 'Cutting, Stripping & Twisting'),
  p('ZE-320T', 'ZE-320T', 'ZE-320T Wire Cutting Stripping And Twisting Machine', 120000, 'Cutting, Stripping & Twisting'),

  // 6. Soldering Machines
  p('ZE-USB100', 'ZE-USB100', 'ZE-USB100 Fully Automatic USB Soldering Machine', 260000, 'Soldering Machines'),
  p('ZE-SM200', 'ZE-SM200', 'ZE-SM200 Semi Automatic Soldering Machine', 70000, 'Soldering Machines'),
  p('ZE-FS3', 'ZE-FS3', 'ZE-FS3 Fully Automatic Soldering Machine', 255000, 'Soldering Machines'),
  p('ZE-200', 'ZE-200', 'ZE-200 Stripping & Soldering Machine', 160000, 'Soldering Machines'),

  // 7. Wire Stripping Machinery
  p('ZE-15MM', 'ZE-15mm', 'ZE-15mm Multi 10 Core Cutting Stripping Machine', 450000, 'Wire Stripping Machinery'),
  p('ZE-ISM250', 'ZE-ISM 250', 'ZE-ISM 250 Electric Induction Wire Stripping Machine', 130000, 'Wire Stripping Machinery'),
  p('ZE-360', 'ZE-360', 'ZE-360 High Speed Cutting Stripping Machine', 110000, 'Wire Stripping Machinery'),
  p('ZE-320-HS', 'ZE-320', 'ZE-320 High Speed Cutting Stripping Machine', 85000, 'Wire Stripping Machinery'),

  // 8. Cable Tying & Wire Winding Machines
  p('ZE-28T', 'ZE-28T', 'ZE-28T Cable Tying Machine', 50000, 'Cable Tying & Wire Winding'),
  p('ZE-35MM-CT', 'ZE-35mm', 'ZE-35mm Cable Tying And Wire Winding Machine', 62000, 'Cable Tying & Wire Winding'),
  p('ZE-50MM-CT', 'ZE-50mm', 'ZE-50mm Cable Tying And Wire Winding Machine', 70000, 'Cable Tying & Wire Winding'),
  p('ZE-70MM-CT', 'ZE-70mm', 'ZE-70mm Cable Tying And Wire Winding Machine', 90000, 'Cable Tying & Wire Winding'),

  // 9. Plastic Crushing Machines
  p('ZE-3.7KW', 'ZE-3.7KW', 'ZE-3.7KW Plastic Crushing Machine', 175000, 'Plastic Crushing Machines'),
  p('ZE-2.2KW', 'ZE-2.2KW', 'ZE-2.2KW / 3HP Plastic Crushing Machine', 125000, 'Plastic Crushing Machines'),
  p('ZE-5.5KW', 'ZE-5.5KW', 'ZE-5.5KW Plastic Crushing Machine', 250000, 'Plastic Crushing Machines'),
  p('ZE-7.5KW', 'ZE-7.5KW', 'ZE-7.5KW Plastic Crushing Machine', 350000, 'Plastic Crushing Machines'),

  // 10. Automatic Terminal Crimping Machines
  p('ZE-4T', 'ZE-4T', 'ZE-4T Semi Automatic Terminal Crimping Machine', 95000, 'Automatic Terminal Crimping'),
  p('ZE-ISM200', 'ZE-ISM200', 'ZE-ISM200 Semi Automatic Copper Belt Crimping Machine', 70000, 'Automatic Terminal Crimping'),
  p('ZE-CJ100', 'ZE-CJ100', 'ZE-CJ100 Copper Joint Crimping Machine', 69500, 'Automatic Terminal Crimping'),
  p('ZE-CR2T', 'ZE-CR2T', 'ZE-CR2T Automatic Terminal Crimping Machine', 395000, 'Automatic Terminal Crimping'),

  // 11. Terminal Crimping Feed Applicators
  p('ZE-SF', 'ZE-SF', 'ZE-SF Side Feed Terminal Crimping Feed Applicator', 18999, 'Feed Applicators'),
  p('ZE-FA', 'ZE-FA', 'ZE-FA Front Feed Terminal Crimping Feed Applicator', 19000, 'Feed Applicators'),
  p('ZE-APL2', 'ZE-Apl2', 'ZE-Apl2 Hexa Applicator', 35000, 'Feed Applicators'),

  // 12. Other Crimping Machines
  p('ZE-FC2', 'ZE-FC2', 'ZE-FC2 Ferrule Crimping Machine', 35000, 'Other Crimping Machines'),
  p('ZE-6TON-WIRE', '6 Ton', '6 Ton Terminal Wire Crimping Machine', 150000, 'Other Crimping Machines'),
  p('ZE-50A', 'ZE-50A', 'ZE-50A Pneumatic Terminal Crimping Machine', 75000, 'Other Crimping Machines'),

  // 13. Granulator Machines
  p('ZE-100', 'ZE-100', 'ZE-100 Electric Copper Granulator Copper Wire Separating Machine', 425000, 'Granulator Machines'),
  p('ZE-260', 'ZE-260', 'ZE-260 Copper Wire Granulator Machine', 700000, 'Granulator Machines'),
  p('ZE-150', 'ZE-150', 'ZE-150 Copper Wire Granulator Machine', 525000, 'Granulator Machines'),

  // 14. Twisting Machines
  p('ZE-CT100', 'ZE-CT100', 'ZE-CT100 Copper Wire Twisting Machine', 25000, 'Twisting Machines'),
  p('ZE-HWT100', 'ZE-HWT100', 'ZE-HWT100 Half Wire Stripping Twisting Machine', 30000, 'Twisting Machines'),
  p('ZE-WT100', 'ZE-WT100', 'ZE-WT100 Wire Twister', 35000, 'Twisting Machines'),

  // 15. Tape Dispensers
  p('ZE-ZCUT9', 'ZE-ZCut9', 'ZE-ZCut9 Automatic Tape Dispenser', 14999, 'Tape Dispensers'),
  p('ZE-M1000', 'ZE-M1000', 'ZE-M1000 Automatic Tape Dispenser', 9500, 'Tape Dispensers'),
  p('ZE-ZCUT2', 'ZE-ZCut2', 'ZE-ZCut2 Automatic Tape Dispenser', 12000, 'Tape Dispensers'),

  // 16. Sleeve Cutting Machines
  p('ZE-KT100', 'ZE-KT100', 'ZE-KT100 Automatic Sleeve Cutting Machine', 90000, 'Sleeve Cutting Machines', '84798999'),
  p('ZE-C90', 'ZE-C90', 'ZE-C90 Automatic Sleeve Cutting Machine', 72000, 'Sleeve Cutting Machines', '84798999'),

  // 17. Thimble Push-Pull Testers
  p('ZE-50KG', 'ZE-50kg', 'ZE-50kg Push Pull Tester', 67000, 'Thimble Push-Pull Testers'),
  p('ZE-100KG', 'ZE-100kg', 'ZE-100kg Push Pull Tester', 80000, 'Thimble Push-Pull Testers'),

  // 18-31. Other Products & Specialised Machinery
  p('ZE-330R', 'ZE-330R', 'ZE-330R Fully Automatic Ribbon Wire Cutting Stripping Machine', 140000, 'Ribbon Wire Cutting'),
  p('ZE-RJ45', 'ZE-RJ45', 'ZE-RJ45 Connector Crimping Machine', 38000, 'Connector Crimping'),
  p('ZE-6010', 'ZE-6010', 'ZE-6010 Automatic Coaxial Cable Wire Stripping Machine', 170000, 'Coaxial Cable Stripping'),
  p('ZE-905', 'ZE-905', 'ZE-905 Multi-Core Sheathed Wire Stripping Machine (Inner & Outer Stripping)', 150000, 'Automatic Cutting & Peeling'),
  p('ZE-ASC200', 'ZE-ASC 200', 'ZE-ASC 200 Automatic Sleeve Cutting Machine', 165000, 'Automatic Sleeve Cutting'),
  p('ZE-100S', 'ZE-100S', 'ZE-100S Fully Automatic Multi-Core Wire Cutting Stripping Machine', 270000, 'Multi-Core Wire Cutting'),
  p('ZE-SPO100', 'ZE-SPO100', 'ZE-SPO100 Single Wire Pay-Off Stand', 45000, 'Wire Pay-Off Stand'),
  p('ZE-PCT100', 'ZE-PCT100', 'ZE-PCT100 Power Cord Wire Testing Machine', 200000, 'Testing Machine'),
  p('ZE-100NT', 'ZE-100NT', 'ZE-100NT Nut Tightening Machine', 170000, 'Bolt Tightening'),
  p('ZE-25T-IM', '25 Ton', '25 Ton Injection Molding Machine', 350000, 'Injection Molding'),
  p('ZE-310-H', 'ZE-310 Heater', 'ZE-310 Heater Pneumatic Wire Stripping Machine', 52000, 'Pneumatic Stripping'),
  p('ZE-315-H', 'ZE-315 Heater', 'ZE-315 Heater Pneumatic Wire Stripping Machine', 59000, 'Pneumatic Stripping'),
  p('ZE-BWG45', 'ZE-BWG45', 'ZE-BWG45 Automatic Corrugated Tube Cutting Machine', 265000, 'Pipe Cutting'),
  p('ZE-200-DCG', 'ZE-200', 'ZE-200 Dry Copper Cable Wire Granulator & Separator Recycling Machine', 600000, 'Copper Recycling'),
];

const STORAGE_KEY = 'zohan_product_catalog_v2';

export function loadProductCatalog(): CatalogProduct[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PRODUCTS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Ignore storage read errors
  }
  return DEFAULT_PRODUCTS;
}

export function saveProductCatalog(products: CatalogProduct[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  } catch {
    // Ignore storage write errors
  }
}
