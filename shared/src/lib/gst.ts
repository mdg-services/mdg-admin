/**
 * GST on what a dealer pays MDG (ADR 0022 §11): the 18% inside a payment, how
 * it splits between the Centre and the State, and the GSTIN check.
 *
 * EVERY PAYMENT AMOUNT INCLUDES GST. ₹3,540 is ₹3,000 for the service and ₹540
 * of tax. The invoice works backwards from the total the dealer paid, so the
 * figure on the invoice is always the figure that left their bank.
 *
 * WHICH TAX: a dealer registered in the same state as us (Haryana, code 06)
 * pays CGST 9% + SGST 9%; anyone else pays IGST 18%. The place of supply is the
 * dealer's state — from their GSTIN, or from the state the admin picked when
 * they have none.
 *
 * ROUNDING: each tax line is rounded to the paisa on its own, as a printed
 * invoice shows it, and whatever is left over (a paisa or two either way) is a
 * "Round off" line, so taxable + taxes + round off always equals the total.
 *
 * Shared because the server issues the invoice and the admin shows the same
 * split while a payment is being raised; two copies of a rounding rule is how
 * an invoice and the form that raised it disagree by a paisa.
 */

export const GST_RATE_PERCENT = 18;

/** The supplier's state. VRUOOM PRIVATE LIMITED is registered in Haryana. */
export const SUPPLIER_STATE_CODE = '06';

/** GST state codes: the first two digits of a GSTIN, and the place of supply. */
export const GST_STATES: Record<string, string> = {
  '01': 'Jammu and Kashmir',
  '02': 'Himachal Pradesh',
  '03': 'Punjab',
  '04': 'Chandigarh',
  '05': 'Uttarakhand',
  '06': 'Haryana',
  '07': 'Delhi',
  '08': 'Rajasthan',
  '09': 'Uttar Pradesh',
  '10': 'Bihar',
  '11': 'Sikkim',
  '12': 'Arunachal Pradesh',
  '13': 'Nagaland',
  '14': 'Manipur',
  '15': 'Mizoram',
  '16': 'Tripura',
  '17': 'Meghalaya',
  '18': 'Assam',
  '19': 'West Bengal',
  '20': 'Jharkhand',
  '21': 'Odisha',
  '22': 'Chhattisgarh',
  '23': 'Madhya Pradesh',
  '24': 'Gujarat',
  // Daman and Diu before its 2020 merger into 26: GSTINs issued then still carry it.
  '25': 'Daman and Diu',
  '26': 'Dadra and Nagar Haveli and Daman and Diu',
  '27': 'Maharashtra',
  // Andhra Pradesh before the 2014 split (37 since): older GSTINs still carry it.
  '28': 'Andhra Pradesh (old)',
  '29': 'Karnataka',
  '30': 'Goa',
  '31': 'Lakshadweep',
  '32': 'Kerala',
  '33': 'Tamil Nadu',
  '34': 'Puducherry',
  '35': 'Andaman and Nicobar Islands',
  '36': 'Telangana',
  '37': 'Andhra Pradesh',
  '38': 'Ladakh',
  '97': 'Other Territory',
  '99': 'Centre Jurisdiction',
};

/**
 * Each GST state's name in Hindi. The server sends these with the Pump details
 * form's state list, so the app needs no list of its own (the dealer app and the
 * admin each keep an older copy, `GST_STATE_HI`, for the bill-to card).
 */
export const GST_STATE_NAMES_HI: Readonly<Record<string, string>> = {
  '01': 'जम्मू और कश्मीर',
  '02': 'हिमाचल प्रदेश',
  '03': 'पंजाब',
  '04': 'चंडीगढ़',
  '05': 'उत्तराखंड',
  '06': 'हरियाणा',
  '07': 'दिल्ली',
  '08': 'राजस्थान',
  '09': 'उत्तर प्रदेश',
  '10': 'बिहार',
  '11': 'सिक्किम',
  '12': 'अरुणाचल प्रदेश',
  '13': 'नागालैंड',
  '14': 'मणिपुर',
  '15': 'मिज़ोरम',
  '16': 'त्रिपुरा',
  '17': 'मेघालय',
  '18': 'असम',
  '19': 'पश्चिम बंगाल',
  '20': 'झारखंड',
  '21': 'ओडिशा',
  '22': 'छत्तीसगढ़',
  '23': 'मध्य प्रदेश',
  '24': 'गुजरात',
  // 25 and 28 are old codes (before the 2020 merger, before the 2014 split) that older GSTINs still carry.
  '25': 'दमन और दीव',
  '26': 'दादरा और नगर हवेली और दमन और दीव',
  '27': 'महाराष्ट्र',
  '28': 'आंध्र प्रदेश (पुराना)',
  '29': 'कर्नाटक',
  '30': 'गोवा',
  '31': 'लक्षद्वीप',
  '32': 'केरल',
  '33': 'तमिल नाडु',
  '34': 'पुदुचेरी',
  '35': 'अंडमान और निकोबार द्वीप समूह',
  '36': 'तेलंगाना',
  '37': 'आंध्र प्रदेश',
  '38': 'लद्दाख',
  '97': 'अन्य क्षेत्र',
  '99': 'केंद्र अधिकार क्षेत्र',
};

/**
 * Each GST state's name in Odia, the same codes as {@link GST_STATES}. The server
 * sends these with the Pump details form's state list (`label.or`), so an Odia
 * reader's state picker is in Odia without the app holding a list of its own.
 */
export const GST_STATE_NAMES_OR: Readonly<Record<string, string>> = {
  '01': 'ଜମ୍ମୁ ଓ କାଶ୍ମୀର',
  '02': 'ହିମାଚଳ ପ୍ରଦେଶ',
  '03': 'ପଞ୍ଜାବ',
  '04': 'ଚଣ୍ଡୀଗଡ଼',
  '05': 'ଉତ୍ତରାଖଣ୍ଡ',
  '06': 'ହରିୟାଣା',
  '07': 'ଦିଲ୍ଲୀ',
  '08': 'ରାଜସ୍ଥାନ',
  '09': 'ଉତ୍ତର ପ୍ରଦେଶ',
  '10': 'ବିହାର',
  '11': 'ସିକ୍କିମ',
  '12': 'ଅରୁଣାଚଳ ପ୍ରଦେଶ',
  '13': 'ନାଗାଲାଣ୍ଡ',
  '14': 'ମଣିପୁର',
  '15': 'ମିଜୋରାମ',
  '16': 'ତ୍ରିପୁରା',
  '17': 'ମେଘାଳୟ',
  '18': 'ଆସାମ',
  '19': 'ପଶ୍ଚିମ ବଙ୍ଗ',
  '20': 'ଝାଡ଼ଖଣ୍ଡ',
  '21': 'ଓଡ଼ିଶା',
  '22': 'ଛତିଶଗଡ଼',
  '23': 'ମଧ୍ୟ ପ୍ରଦେଶ',
  '24': 'ଗୁଜରାଟ',
  '25': 'ଦମନ ଓ ଦିଉ',
  '26': 'ଦାଦରା ଓ ନଗର ହାଭେଲି ଏବଂ ଦମନ ଓ ଦିଉ',
  '27': 'ମହାରାଷ୍ଟ୍ର',
  '28': 'ଆନ୍ଧ୍ର ପ୍ରଦେଶ (ପୁରୁଣା)',
  '29': 'କର୍ଣ୍ଣାଟକ',
  '30': 'ଗୋଆ',
  '31': 'ଲକ୍ଷଦ୍ୱୀପ',
  '32': 'କେରଳ',
  '33': 'ତାମିଲନାଡୁ',
  '34': 'ପୁଡୁଚେରୀ',
  '35': 'ଆଣ୍ଡାମାନ ଓ ନିକୋବର ଦ୍ୱୀପପୁଞ୍ଜ',
  '36': 'ତେଲଙ୍ଗାନା',
  '37': 'ଆନ୍ଧ୍ର ପ୍ରଦେଶ',
  '38': 'ଲଦାଖ',
  '97': 'ଅନ୍ୟ ଅଞ୍ଚଳ',
  '99': 'କେନ୍ଦ୍ର ଅଧିକାର କ୍ଷେତ୍ର',
};

const GSTIN_SHAPE = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
const GSTIN_CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

/** `" 06abcde1234f1z5 "` → `"06ABCDE1234F1Z5"`. */
export function cleanGstin(raw: string): string {
  return raw.toUpperCase().replace(/[\s-]/g, '');
}

/** The check character a GSTIN's first fourteen characters call for. */
export function gstinCheckChar(first14: string): string {
  let sum = 0;
  for (let i = 0; i < 14; i += 1) {
    const v = GSTIN_CHARS.indexOf(first14[i] ?? '');
    const p = v * (i % 2 === 0 ? 1 : 2);
    sum += Math.floor(p / 36) + (p % 36);
  }
  return GSTIN_CHARS[(36 - (sum % 36)) % 36] ?? '';
}

/**
 * A real GSTIN: the right shape, a known state, and the right check character
 * — so one mistyped letter is caught on the form, not on an invoice the
 * dealer's accountant sends back.
 */
export function isGstin(raw: string): boolean {
  const g = cleanGstin(raw);
  if (!GSTIN_SHAPE.test(g)) return false;
  if (!GST_STATES[g.slice(0, 2)]) return false;
  return gstinCheckChar(g.slice(0, 14)) === g[14];
}

export interface GstSplit {
  /** The service's value before tax. */
  taxablePaise: number;
  cgstPaise: number;
  sgstPaise: number;
  igstPaise: number;
  /** What rounding left over; may be negative. Taxable + taxes + this = total. */
  roundOffPaise: number;
  totalPaise: number;
  /** Same state as the supplier: CGST + SGST. Otherwise IGST. */
  intraState: boolean;
}

/**
 * Split a GST-inclusive total. `placeOfSupply` is the buyer's two-digit state
 * code. ₹3,540 in Haryana → ₹3,000 + CGST ₹270 + SGST ₹270; elsewhere →
 * ₹3,000 + IGST ₹540.
 */
export function splitGstInclusive(totalPaise: number, placeOfSupply: string): GstSplit {
  const intraState = placeOfSupply === SUPPLIER_STATE_CODE;
  const taxablePaise = Math.round((totalPaise * 100) / (100 + GST_RATE_PERCENT));
  const half = Math.round((taxablePaise * GST_RATE_PERCENT) / 2 / 100);
  const full = Math.round((taxablePaise * GST_RATE_PERCENT) / 100);
  const cgstPaise = intraState ? half : 0;
  const sgstPaise = intraState ? half : 0;
  const igstPaise = intraState ? 0 : full;
  const roundOffPaise = totalPaise - taxablePaise - cgstPaise - sgstPaise - igstPaise;
  return {
    taxablePaise,
    cgstPaise,
    sgstPaise,
    igstPaise,
    roundOffPaise,
    totalPaise,
    intraState,
  };
}

/**
 * India's financial year for an instant, as invoice numbers print it:
 * 23 Oct 2026 → `26-27`; 15 Mar 2027 → `26-27`; 1 Apr 2027 → `27-28`. In IST.
 */
export function financialYearLabel(at: Date): string {
  const ist = new Date(at.getTime() + 5.5 * 60 * 60 * 1000);
  const y = ist.getUTCFullYear();
  const start = ist.getUTCMonth() >= 3 ? y : y - 1;
  const two = (n: number) => String(n % 100).padStart(2, '0');
  return `${two(start)}-${two(start + 1)}`;
}
