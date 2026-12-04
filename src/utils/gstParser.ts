import { INDIAN_STATES } from './indianFormat';

export const GST_SEARCH_URL = 'https://services.gst.gov.in/services/searchtp';

export interface ParsedGstDetails {
  name?: string;
  gstin?: string;
  address?: string;
  stateCode?: string;
  stateName?: string;
}

const GSTIN_REGEX = /\b([0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z])\b/i;

const STOP_LABELS = [
  'Additional Place of Business',
  'Nature of Business Activities',
  'Nature of Core Business Activity',
  'Date of Registration',
  'Date of Cancellation',
  'Constitution of Business',
  'Taxpayer Type',
  'GSTIN / UIN Status',
  'GSTIN/UIN Status',
  'Administrative Office',
  'Other Office',
  'State Jurisdiction',
  'Center Jurisdiction',
  'Centre Jurisdiction',
  'Whether Aadhaar Authenticated',
  'e-KYC Verified',
  'Filing Status',
  'Show Filing Table',
  'HSN / SAC',
  'Goods/Services',
];

function cleanValue(val: string): string {
  return val
    .replace(/\t+/g, ' ')
    .replace(/[ ]{2,}/g, ' ')
    .trim();
}

function isPlaceholder(val: string): boolean {
  const lower = val.trim().toLowerCase();
  return !lower || lower === '-' || lower === '--' || lower === 'na' || lower === 'n/a' || lower === 'nil';
}

function extractField(lines: string[], labelPatterns: RegExp[]): string | undefined {
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    for (const pattern of labelPatterns) {
      const match = line.match(pattern);
      if (match) {
        const inlineVal = cleanValue(match[1] || '');
        if (!isPlaceholder(inlineVal)) {
          return inlineVal;
        }
        // Check next non-empty line if label was on its own line
        for (let j = i + 1; j < Math.min(i + 3, lines.length); j++) {
          const next = cleanValue(lines[j]);
          if (next && !STOP_LABELS.some((l) => next.toLowerCase().startsWith(l.toLowerCase()))) {
            if (!isPlaceholder(next)) return next;
            break;
          }
        }
      }
    }
  }
  return undefined;
}

function extractAddress(rawText: string): string | undefined {
  const startMatch = rawText.match(
    /(?:Principal Place of Business|Place of Business|Address)\s*[:\t]?\s*/i
  );
  if (!startMatch || startMatch.index === undefined) return undefined;

  let after = rawText.slice(startMatch.index + startMatch[0].length);

  // Stop at the earliest known subsequent GST portal label
  let earliestStop = after.length;
  for (const label of STOP_LABELS) {
    const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(?:^|[\\r\\n\\t])\\s*${escaped}\\b`, 'i');
    const m = after.match(re);
    if (m && m.index !== undefined && m.index < earliestStop) {
      earliestStop = m.index;
    }
  }

  after = after.slice(0, earliestStop);

  // Clean tabs/extra whitespace and split into neat lines
  const lines = after
    .split(/\r?\n/)
    .map((l) => cleanValue(l))
    .filter((l) => !isPlaceholder(l));

  if (lines.length === 0) return undefined;
  return lines.join('\n');
}

export function parseGstPortalText(rawText: string): ParsedGstDetails {
  const normalized = rawText.replace(/\r\n/g, '\n');
  const lines = normalized.split('\n').map((l) => l.trim()).filter(Boolean);

  // 1. GSTIN
  const gstinMatch = normalized.toUpperCase().match(GSTIN_REGEX);
  const gstin = gstinMatch ? gstinMatch[1] : undefined;

  // 2. Trade Name preferred, fallback to Legal Name of Business
  const tradeName = extractField(lines, [
    /^Trade Name\s*[:\t-]?\s*(.*)$/i,
  ]);
  const legalName = extractField(lines, [
    /^Legal Name of Business\s*[:\t-]?\s*(.*)$/i,
    /^Legal Name\s*[:\t-]?\s*(.*)$/i,
    /^Name of Business\s*[:\t-]?\s*(.*)$/i,
  ]);
  const name = tradeName || legalName;

  // 3. Principal Place of Business / Address
  const address = extractAddress(normalized);

  // 4. State from GSTIN first 2 digits
  let stateCode: string | undefined;
  let stateName: string | undefined;
  if (gstin) {
    const code = gstin.slice(0, 2);
    const found = INDIAN_STATES.find((s) => s.code === code);
    if (found) {
      stateCode = found.code;
      stateName = found.name;
    }
  }

  return { name, gstin, address, stateCode, stateName };
}
