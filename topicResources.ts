import { ResourceType, SubtopicResourceGroup, SyllabusResource } from '../types/syllabus';

export type ArticleDomain =
  | 'bio.libretexts.org'
  | 'chem.libretexts.org'
  | 'med.libretexts.org'
  | 'stats.libretexts.org'
  | 'eng.libretexts.org'
  | 'microbenotes.com';

export interface CourseResourceProfile {
  discipline: string;
  articleDomain: ArticleDomain;
}

const COURSE_PROFILES: Record<string, CourseResourceProfile> = {
  mc1: { discipline: 'biochemistry', articleDomain: 'bio.libretexts.org' },
  mc2: { discipline: 'microbiology', articleDomain: 'microbenotes.com' },
  nm1: { discipline: 'virology', articleDomain: 'microbenotes.com' },
  mc3: { discipline: 'biochemistry metabolism', articleDomain: 'bio.libretexts.org' },
  mc4: { discipline: 'cell biology', articleDomain: 'bio.libretexts.org' },
  mc5: { discipline: 'molecular biology', articleDomain: 'bio.libretexts.org' },
  mc6: { discipline: 'physiology', articleDomain: 'bio.libretexts.org' },
  mc7: { discipline: 'immunology', articleDomain: 'med.libretexts.org' },
  mc8: { discipline: 'genetics', articleDomain: 'bio.libretexts.org' },
  mc9: { discipline: 'biophysical instrumentation', articleDomain: 'chem.libretexts.org' },
  mc10: { discipline: 'recombinant DNA technology', articleDomain: 'bio.libretexts.org' },
  mc11: { discipline: 'industrial microbiology', articleDomain: 'microbenotes.com' },
  mc12: { discipline: 'biostatistics', articleDomain: 'stats.libretexts.org' },
  mc13: { discipline: 'medical microbiology', articleDomain: 'microbenotes.com' },
  mc14: { discipline: 'bioprocess engineering', articleDomain: 'eng.libretexts.org' },
  mc15: { discipline: 'bioinformatics', articleDomain: 'bio.libretexts.org' },
  mc16: { discipline: 'plant biotechnology', articleDomain: 'bio.libretexts.org' },
  mc17: { discipline: 'pharmaceutical biotechnology', articleDomain: 'med.libretexts.org' },
  mc18: { discipline: 'genomics proteomics', articleDomain: 'bio.libretexts.org' },
  mc19: { discipline: 'animal cell culture biotechnology', articleDomain: 'bio.libretexts.org' },
  mc20: { discipline: 'developmental biology', articleDomain: 'bio.libretexts.org' },
  mc21: { discipline: 'biotechnology', articleDomain: 'bio.libretexts.org' },
  mc22: { discipline: 'biotechnology', articleDomain: 'bio.libretexts.org' },
  nm6: { discipline: 'microbial diversity archaea', articleDomain: 'bio.libretexts.org' },
  me_courses: { discipline: 'biotechnology diagnostics', articleDomain: 'bio.libretexts.org' },
};

export function getCourseProfile(unitId: string): CourseResourceProfile {
  const prefix = unitId.startsWith('me_') ? 'me_courses' : unitId.split('_')[0];
  return (
    COURSE_PROFILES[prefix] || {
      discipline: 'biotechnology',
      articleDomain: 'bio.libretexts.org',
    }
  );
}

export function cleanSearchTerms(rawText: string): string {
  return rawText
    .replace(/^\d+\.\s*/, '')
    .replace(/^Viva Unit \d+:\s*/i, '')
    .replace(/[∝^]/g, ' ')
    .replace(/_/g, '')
    .replace(/[[\]]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 95);
}

/**
 * Splits a string on top-level delimiters (ignoring delimiters inside parentheses).
 */
function splitOutsideParens(text: string, delimiters: RegExp): string[] {
  const parts: string[] = [];
  let current = '';
  let depth = 0;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '(') depth++;
    else if (ch === ')' && depth > 0) depth--;

    if (depth === 0) {
      const rest = text.slice(i);
      const match = rest.match(delimiters);
      if (match && match.index === 0) {
        if (current.trim()) parts.push(current.trim());
        current = '';
        i += match[0].length - 1;
        continue;
      }
    }
    current += ch;
  }

  if (current.trim()) parts.push(current.trim());
  return parts;
}

/**
 * Finds the index of the first colon outside parentheses.
 */
function findTopLevelColon(text: string): number {
  let depth = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '(') depth++;
    else if (ch === ')' && depth > 0) depth--;
    else if (ch === ':' && depth === 0) return i;
  }
  return -1;
}

export function extractSubtopicTitles(rawTopic: string): string[] {
  const stripped = rawTopic.replace(/^\d+\.\s*/, '').trim();
  const colonIdx = findTopLevelColon(stripped);

  let contextPrefix = '';
  let body = stripped;
  if (colonIdx > 0 && colonIdx < stripped.length - 2) {
    contextPrefix = stripped.slice(0, colonIdx).trim();
    body = stripped.slice(colonIdx + 1).trim();
  }

  // Split on top-level ';', ',', or '&' (keep 'A vs. B' comparisons cohesive)
  let segments = splitOutsideParens(body, /^(?:;\s*|,\s+|\s+&\s+)/i);

  // If still a single segment, check for descriptive parenthetical enumeration of 2+ real terms
  if (segments.length <= 1) {
    const parenMatch = body.match(/^(.+?)\s*\(([^()]{10,})\)$/);
    if (parenMatch) {
      const base = parenMatch[1].trim();
      const inner = parenMatch[2].trim();
      // Avoid splitting numeric/formulaic parentheses like (0.4-4 kJ/mol) or (pH = pKa + ...)
      const looksFormulaic = /[=∝<>]|kJ\/mol|nm|bp\/turn|bond angle/i.test(inner);
      if (!looksFormulaic) {
        const innerParts = inner
          .split(/;\s*|,\s+|\s+&\s+/i)
          .map((s) => s.trim())
          .filter((s) => s.length >= 3);
        if (innerParts.length >= 2) {
          segments = innerParts.map((part) => `${base}: ${part}`);
        }
      }
    }
  }

  const normalized = segments
    .map((seg) => seg.trim())
    .filter((seg) => seg.length >= 2);

  if (normalized.length <= 1) {
    if (contextPrefix && normalized.length === 1) {
      return [`${contextPrefix}: ${normalized[0]}`];
    }
    return [stripped];
  }

  return normalized.map((seg) =>
    contextPrefix && !seg.toLowerCase().startsWith(contextPrefix.toLowerCase())
      ? `${contextPrefix}: ${seg}`
      : seg
  );
}

function makeResource(
  id: string,
  type: ResourceType,
  label: string,
  url: string
): SyllabusResource {
  return { id, type, label, url };
}

export function buildArticleUrl(query: string, domain: ArticleDomain): string {
  if (domain === 'microbenotes.com') {
    return `https://microbenotes.com/?s=${encodeURIComponent(query)}`;
  }
  return `https://${domain}/Special:Search?query=${encodeURIComponent(query)}`;
}

export function buildStudyLinksForText(
  baseId: string,
  rawText: string,
  profile: CourseResourceProfile,
  isSubtopic = false
): SyllabusResource[] {
  const clean = cleanSearchTerms(rawText);
  const lectureQuery = `${clean} ${profile.discipline} lecture`;
  const pdfQuery = isSubtopic
    ? `${clean} ${profile.discipline} filetype:pdf`
    : `${clean} ${profile.discipline} notes filetype:pdf`;

  const articleLabel =
    profile.articleDomain === 'microbenotes.com'
      ? 'Microbe Notes Article'
      : profile.articleDomain === 'chem.libretexts.org'
        ? 'LibreTexts Chemistry'
        : profile.articleDomain === 'med.libretexts.org'
          ? 'LibreTexts Medicine'
          : profile.articleDomain === 'stats.libretexts.org'
            ? 'LibreTexts Statistics'
            : profile.articleDomain === 'eng.libretexts.org'
              ? 'LibreTexts Engineering'
              : 'LibreTexts Biology';

  return [
    makeResource(
      `${baseId}_lec`,
      'Lecture',
      'Video Lecture',
      `https://www.youtube.com/results?search_query=${encodeURIComponent(lectureQuery)}`
    ),
    makeResource(
      `${baseId}_art`,
      'Article',
      articleLabel,
      buildArticleUrl(clean, profile.articleDomain)
    ),
    makeResource(
      `${baseId}_pdf`,
      'PDF',
      isSubtopic ? 'Scholar PDF' : 'Study Notes PDF',
      isSubtopic
        ? `https://scholar.google.com/scholar?q=${encodeURIComponent(pdfQuery)}`
        : `https://www.google.com/search?q=${encodeURIComponent(pdfQuery)}`
    ),
  ];
}

export function buildSubtopicsForTopic(
  topicId: string,
  rawTopic: string,
  profile: CourseResourceProfile
): SubtopicResourceGroup[] {
  const titles = extractSubtopicTitles(rawTopic);
  // Always provide subtopic breakdown if >1 subtopic; for single-clause topics also expose direct subtopic link trio if colon/detail exists
  if (titles.length <= 1) {
    return [];
  }

  return titles.map((title, index) => {
    const subId = `${topicId}_s${index + 1}`;
    return {
      id: subId,
      title,
      resources: buildStudyLinksForText(subId, title, profile, true),
    };
  });
}
