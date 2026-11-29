/**
 * Which cut of a guide video a reader plays (ADR 0062): the cut narrated in their own language when the
 * library has one, else the Hindi cut every video has. Hinglish speaks Hindi, so it plays the Hindi cut.
 * Pure: whether a cut is already uploaded is the caller's question (pass `isUploaded`).
 */
import type { DealerLang } from '../types/dealerLanguage';
import type { GuideVideoEntry, GuideVideoVariant } from '../types/videoLibrary';

export interface VideoCut {
  lang: DealerLang;
  storageKey: string;
  posterKey: string | undefined;
  filename: string;
  durationMs: number;
  chapters: GuideVideoVariant['chapters'];
  /** True for the Hindi default, false for a language's own variant. */
  isDefault: boolean;
}

export function videoCutFor(
  entry: Pick<GuideVideoEntry, 'storageKey' | 'posterKey' | 'filename' | 'durationMs' | 'chapters' | 'variants'>,
  lang: DealerLang,
  isUploaded: (storageKey: string) => boolean = () => true,
): VideoCut {
  const variant = lang === 'hi' || lang === 'hl' ? undefined : entry.variants?.[lang];
  if (variant && isUploaded(variant.storageKey)) {
    return {
      lang,
      storageKey: variant.storageKey,
      posterKey: variant.posterKey,
      filename: variant.filename,
      durationMs: variant.durationMs,
      chapters: variant.chapters,
      isDefault: false,
    };
  }
  return {
    lang: 'hi',
    storageKey: entry.storageKey,
    posterKey: entry.posterKey,
    filename: entry.filename,
    durationMs: entry.durationMs,
    chapters: entry.chapters,
    isDefault: true,
  };
}

/** The languages a video has its own cut in, in registry order is the caller's business: the codes present. */
export function videoLangsOf(entry: Pick<GuideVideoEntry, 'variants'>): DealerLang[] {
  return Object.keys(entry.variants ?? {}) as DealerLang[];
}
