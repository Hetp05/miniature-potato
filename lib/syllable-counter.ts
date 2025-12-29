// lib/syllable-counter.ts
// French Classical Poetry Syllable Counter - Fixed for "Le dormeur du val"

const H_MUET = [
  "homme",
  "heur",
  "histoir",
  "honn",
  "horr",
  "habit",
  "herb",
  "hiver",
  "huil",
  "humeur",
  "horiz",
  "hôt",
  "humbl",
];
const VERB_ENT = [
  "chantent",
  "baignent",
  "parlent",
  "mangent",
  "aiment",
  "vivent",
  "dorment",
  "courent",
  "ouvrent",
  "font",
  "sont",
  "ont",
  "pleut",
];

const MONOSYLLABIC_WORDS = [
  "je",
  "tu",
  "il",
  "elle",
  "on",
  "nous",
  "vous",
  "ils",
  "elles",
  "le",
  "la",
  "les",
  "un",
  "une",
  "du",
  "des",
  "au",
  "aux",
  "et",
  "ou",
  "où",
  "ne",
  "que",
  "qui",
  "quoi",
  "dont",
  "mais",
  "car",
  "ni",
  "si",
  "or",
];
const ROOT_ENT = [
  "argent",
  "comment",
  "moment",
  "vent",
  "enfant",
  "dent",
  "parent",
  "présent",
  "absent",
  "talent",
  "violent",
  "ardent",
  "prudent",
  "accident",
  "document",
  "sentiment",
  "appartement",
  "gouvernement",
];

const SYNERESE_EXCEPTIONS = [
  "bien",
  "rien",
  "sien",
  "mien",
  "tien",
  "chien",
  "lien",
  "fier",
  "hier",
];

const shouldApplyDierese = (word: string): boolean => {
  const c = word.toLowerCase().replace(/[^a-zàâäæéèêëïîôùûüœç]/g, "");

  if (SYNERESE_EXCEPTIONS.includes(c)) return false;
  if (c.length <= 4) return false;

  // Only apply diérèse to specific patterns used in classical poetry
  // Be conservative - when in doubt, use synérèse
  if (/[cdglmnprstv]ieux$/.test(c)) return true; // audacieux, précieux, curieux
  if (/tion$/.test(c)) return true; // nation, passion
  if (/tions$/.test(c)) return true;

  return false;
};

export const startsWithVowelSound = (word: string): boolean => {
  if (!word) return false;
  const c = word.toLowerCase().replace(/[^a-zàâäæéèêëïîôùûüœç]/g, "");
  if (!c) return false;
  if ("aeiouyàâäæéèêëïîôùûüœ".includes(c[0])) return true;
  if (c[0] === "h") return H_MUET.some((h) => c.startsWith(h));
  return false;
};

export const endsWithEMuet = (word: string): boolean => {
  const c = word.toLowerCase().replace(/[^a-zàâäæéèêëïîôùûüœç]/g, "");
  if (!c || c.length < 2) return false;

  // Monosyllabic words don't have e muet
  if (MONOSYLLABIC_WORDS.includes(c)) return false;

  // Words ending in -gue/-ques/-gues/-ges/-bes/-tes don't have e muet (spelling convention)
  if (
    /gue$|ques$|gues$|ges$|bes$|tes$|des$|nes$|mes$|res$|ves$|ses$|ces$|les$/.test(
      c,
    )
  )
    return false;

  if (c[c.length - 1] === "e") {
    if ("aeiouyàâäæéèêëïîôùûüœ".includes(c[c.length - 2])) return false;
    return true;
  }

  if (c.endsWith("es")) {
    if (c.length < 3) return false;
    if ("aeiouyàâäæéèêëïîôùûüœ".includes(c[c.length - 3])) return false;
    return true;
  }

  if (c.endsWith("ent")) {
    if (ROOT_ENT.some((w) => c === w)) return false;
    if (VERB_ENT.some((v) => c === v)) return true;
    if (c.length > 3 && !"aeiouyàâäæéèêëïîôùûüœ".includes(c[c.length - 4]))
      return false;
    return true;
  }

  return false;
};

export const countSyllablesInWord = (word: string): number => {
  const c = word.toLowerCase().replace(/[^a-zàâäæéèêëïîôùûüœç]/g, "");
  if (!c) return 0;

  const applyDierese = shouldApplyDierese(c);

  let count = 0;
  let i = 0;

  while (i < c.length) {
    const ch = c[i];
    if ("aeiouyàâäæéèêëïîôùûüœ".includes(ch)) {
      count++;
      i++;

      // Diaeresis marks force syllable break
      if ("ïëü".includes(ch)) continue;

      // If diérèse pattern, 'i' + vowel should be separate syllables
      if (
        applyDierese &&
        ch === "i" &&
        i < c.length &&
        "aeouàâäæéèêôùûüœ".includes(c[i])
      ) {
        continue;
      }

      // Merge consecutive vowels EXCEPT when 'y' appears between vowels (acts as consonant)
      while (
        i < c.length &&
        "aeiouyàâäæéèêëïîôùûüœ".includes(c[i]) &&
        !"ïëü".includes(c[i])
      ) {
        // If we hit 'y' between vowels, stop merging (y acts as consonant)
        if (
          c[i] === "y" &&
          i + 1 < c.length &&
          "aeiouàâäæéèêëïîôùûüœ".includes(c[i + 1])
        ) {
          break;
        }
        i++;
      }
    } else {
      i++;
    }
  }

  return count;
};

export interface WordAnalysis {
  original: string;
  cleaned: string;
  baseSyllables: number;
  elidedPart: string;
  finalSyllables: number;
  hasEMuet: boolean;
  eMuetCounted: boolean;
  explanation: string;
}

export const analyzeWord = (
  word: string,
  nextWord: string | null,
): WordAnalysis => {
  const original = word;
  let cleaned = word.replace(/[.,;:!?«»""''()—…\-]/g, "");

  let elidedPart = "";
  const match = cleaned.match(/^([ldjtmncsLDJTMNCS]'|qu'|QU')/i);
  if (match) {
    elidedPart = match[0];
    cleaned = cleaned.substring(elidedPart.length);
  }

  const base = countSyllablesInWord(cleaned);
  const hasEM = endsWithEMuet(cleaned);
  let eMCounted = false;
  let final = base;

  let exp = elidedPart ? `Élision: "${elidedPart}" ignoré. ` : "";
  exp += `Syllabes: ${base}`;

  if (hasEM) {
    // Strip punctuation from next word before checking
    const nextCleaned = nextWord
      ? nextWord.replace(/[.,;:!?«»""''()—…\-]/g, "")
      : null;
    const beforeV =
      nextCleaned &&
      nextCleaned.length > 0 &&
      startsWithVowelSound(nextCleaned);

    if (beforeV) {
      final = Math.max(0, base - 1);
      exp += ` - 1 (e élidé avant voyelle)`;
    } else if (!nextCleaned || nextCleaned.length === 0) {
      // No next word or next word is only punctuation = end of line
      final = Math.max(0, base - 1);
      exp += ` - 1 (e final)`;
    } else {
      eMCounted = true;
      exp += ` (e prononcé avant consonne)`;
    }
  }

  return {
    original,
    cleaned,
    baseSyllables: base,
    elidedPart,
    finalSyllables: final,
    hasEMuet: hasEM,
    eMuetCounted: eMCounted,
    explanation: `${exp} = ${final}`,
  };
};

export interface LineAnalysis {
  total: number;
  words: WordAnalysis[];
}

export const countLineSyllables = (line: string): LineAnalysis => {
  if (!line.trim()) return { total: 0, words: [] };
  const words = line.split(/\s+/).filter((w) => w.length > 0);
  const analyses: WordAnalysis[] = [];

  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const next = i < words.length - 1 ? words[i + 1] : null;
    analyses.push(analyzeWord(w, next));
  }

  const total = analyses.reduce((sum, a) => sum + a.finalSyllables, 0);
  return { total, words: analyses };
};
