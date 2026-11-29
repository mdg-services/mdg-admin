/**
 * Words overlay for 'ta': exact English text -> the text written for that language (ADR 0062).
 * Placeholders ({name}), numbers, links and codes stay exactly as in the English. Empty until written:
 * a gap reads English. Check with `npm run lang:check` in mdg-client (the backend also drops a bad line at boot: lib/installCheckedWords).
 */
export const words: Readonly<Record<string, string>> = {};
