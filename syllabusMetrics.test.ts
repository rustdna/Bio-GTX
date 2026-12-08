import test from 'node:test';
import assert from 'node:assert/strict';
import { SYLLABUS_SEMESTERS } from '../data/syllabusData';
import { extractSubtopicTitles } from './topicResources';
import {
  computeCourseStats,
  computeOverallStats,
  expandLegacyUnitProgress,
  filterSemesters,
  flattenAllResources,
  getTopicLeafIds,
  getUnitLeafIds,
  isValidEntityId,
  MAX_UNIT_IDS,
  mergeUniqueIds,
  sanitizeIdList,
  sanitizeNoteText,
} from './syllabusMetrics';

test('overall stats compute exact granular leaf checkpoint totals across all 8 semesters', () => {
  const stats = computeOverallStats(SYLLABUS_SEMESTERS, [], [], 'research_plus_electives');
  assert.equal(stats.completedItems, 0);
  assert.ok(stats.totalUnits >= 1000, `expected >= 1000 leaf checkpoints, got ${stats.totalUnits}`);
  assert.ok(stats.totalUnits < MAX_UNIT_IDS, 'total leaf checkpoints fit safely under MAX_UNIT_IDS');
  assert.ok(stats.totalPracticals >= 50, 'should include all syllabus practical items');
  assert.equal(stats.percentage, 0);
  assert.equal(stats.earnedCredits, 0);
  assert.ok(stats.totalCredits >= 100);
});

test('every topic and subtopic has Lecture, Article, and PDF https links', () => {
  let subtopicCount = 0;
  for (const sem of SYLLABUS_SEMESTERS) {
    for (const course of sem.courses) {
      for (const unit of course.units) {
        for (const topic of unit.topics) {
          const types = topic.resources.map((r) => r.type);
          assert.ok(types.includes('Lecture'), `Missing Lecture on ${topic.id}`);
          assert.ok(types.includes('Article'), `Missing Article on ${topic.id}`);
          assert.ok(types.includes('PDF'), `Missing PDF on ${topic.id}`);
          for (const r of topic.resources) {
            assert.ok(r.url.startsWith('https://'), `Invalid URL ${r.url} on ${topic.id}`);
          }
          for (const sub of topic.subtopics) {
            subtopicCount++;
            const subTypes = sub.resources.map((r) => r.type);
            assert.ok(subTypes.includes('Lecture'), `Missing Lecture on ${sub.id}`);
            assert.ok(subTypes.includes('Article'), `Missing Article on ${sub.id}`);
            assert.ok(subTypes.includes('PDF'), `Missing PDF on ${sub.id}`);
            for (const sr of sub.resources) {
              assert.ok(sr.url.startsWith('https://'), `Invalid subtopic URL ${sr.url}`);
            }
          }
        }
      }
    }
  }
  assert.ok(subtopicCount >= 500, `expected >= 500 subtopic groups, got ${subtopicCount}`);
});

test('extractSubtopicTitles preserves formulas and extracts clean immunology subtopics', () => {
  const hh = extractSubtopicTitles(
    '5. Acid-base equilibria & Henderson-Hasselbalch equation (pH = pK_a + log([A^−]/[HA]))'
  );
  assert.deepEqual(hh, [
    'Acid-base equilibria',
    'Henderson-Hasselbalch equation (pH = pK_a + log([A^−]/[HA]))',
  ]);

  const innate = extractSubtopicTitles(
    '1. Innate immunity: anatomical/physiological barriers, TLRs, NK cells & phagocytosis'
  );
  assert.deepEqual(innate, [
    'Innate immunity: anatomical/physiological barriers',
    'Innate immunity: TLRs',
    'Innate immunity: NK cells',
    'Innate immunity: phagocytosis',
  ]);
});

test('completing all leaf checkpoints and practicals in MC-1 awards 5 credits and 100% progress', () => {
  const mc1 = SYLLABUS_SEMESTERS[0].courses[0];
  const leafIds = mc1.units.flatMap(getUnitLeafIds);
  const pracIds = mc1.practicals.map((p) => p.id);

  const stats = computeCourseStats(mc1, new Set(leafIds), new Set(pracIds), 'research_plus_electives');
  assert.equal(stats.percentage, 100);
  assert.equal(stats.earnedCredits, 5);
  assert.equal(stats.completedItems, stats.totalItems);
});

test('ME Project track counts 12 credits from me_research leaf checkpoints alone', () => {
  const sem8 = SYLLABUS_SEMESTERS[7];
  const meCourse = sem8.courses.find((c) => c.id === 'me_courses');
  assert.ok(meCourse);

  const researchLeafIds = getUnitLeafIds(meCourse.units[0]);
  const electivesLeafIds = getUnitLeafIds(meCourse.units[1]);

  const statsProject = computeCourseStats(meCourse, new Set(researchLeafIds), new Set(), 'me_project');
  assert.equal(statsProject.totalUnits, researchLeafIds.length);
  assert.equal(statsProject.percentage, 100);
  assert.equal(statsProject.earnedCredits, 12);

  const statsElectives = computeCourseStats(
    meCourse,
    new Set(researchLeafIds),
    new Set(),
    'research_plus_electives'
  );
  assert.equal(statsElectives.totalUnits, researchLeafIds.length + electivesLeafIds.length);
  assert.equal(
    statsElectives.percentage,
    Math.round((researchLeafIds.length / (researchLeafIds.length + electivesLeafIds.length)) * 100)
  );
  assert.equal(statsElectives.earnedCredits, 4);
});

test('expandLegacyUnitProgress expands old unit IDs and parent topic IDs into leaf IDs', () => {
  const mc1FirstUnit = SYLLABUS_SEMESTERS[0].courses[0].units[0];
  const mc1Unit3Topic1 = SYLLABUS_SEMESTERS[0].courses[0].units[1].topics[0];
  const expanded = expandLegacyUnitProgress(
    [mc1FirstUnit.id, mc1Unit3Topic1.id],
    SYLLABUS_SEMESTERS
  );
  for (const leafId of getUnitLeafIds(mc1FirstUnit)) {
    assert.ok(expanded.includes(leafId), `Expected leaf ${leafId} from unit expansion`);
  }
  for (const leafId of getTopicLeafIds(mc1Unit3Topic1)) {
    assert.ok(expanded.includes(leafId), `Expected leaf ${leafId} from topic expansion`);
  }
  assert.ok(!expanded.includes(mc1FirstUnit.id));
  if (mc1Unit3Topic1.subtopics.length > 0) {
    assert.ok(!expanded.includes(mc1Unit3Topic1.id));
  }
});

test('search, subtopic filtering, leaf-level status filtering, and practicals filtering work accurately', () => {
  const crisprResults = filterSemesters(SYLLABUS_SEMESTERS, {
    activeSemester: 'all',
    searchQuery: 'CRISPR',
    filterStatus: 'all',
    completedUnitIds: [],
    completedPracticalIds: [],
    selectedMePath: 'research_plus_electives',
  });
  assert.ok(crisprResults.length >= 2);
  const matchedCodes = crisprResults.flatMap((s) => s.courses.map((c) => c.code));
  assert.ok(matchedCodes.includes('MC-10'));
  assert.ok(matchedCodes.includes('MC-21'));

  const innateResults = filterSemesters(SYLLABUS_SEMESTERS, {
    activeSemester: 'all',
    searchQuery: 'phagocytosis',
    filterStatus: 'all',
    completedUnitIds: [],
    completedPracticalIds: [],
    selectedMePath: 'research_plus_electives',
  });
  const innateTopics = innateResults.flatMap((s) =>
    s.courses.flatMap((c) => c.units.flatMap((u) => u.topics))
  );
  assert.ok(innateTopics.some((t) => t.subtopics.some((st) => st.title.includes('phagocytosis'))));

  const firstLeafId = getUnitLeafIds(SYLLABUS_SEMESTERS[0].courses[0].units[0])[0];
  const completedOnly = filterSemesters(SYLLABUS_SEMESTERS, {
    activeSemester: 1,
    searchQuery: '',
    filterStatus: 'completed',
    completedUnitIds: [firstLeafId],
    completedPracticalIds: [],
    selectedMePath: 'research_plus_electives',
  });
  assert.equal(completedOnly.length, 1);
  assert.equal(completedOnly[0].courses[0].units[0].topics.length, 1);
  assert.equal(completedOnly[0].courses[0].units[0].topics[0].subtopics.length, 1);
  assert.equal(completedOnly[0].courses[0].units[0].topics[0].subtopics[0].id, firstLeafId);

  const practicalOnly = filterSemesters(SYLLABUS_SEMESTERS, {
    activeSemester: 1,
    searchQuery: '',
    filterStatus: 'practicals',
    completedUnitIds: [],
    completedPracticalIds: [],
    selectedMePath: 'research_plus_electives',
  });
  assert.equal(practicalOnly.length, 1);
  assert.equal(practicalOnly[0].courses.every((c) => c.units.length === 0 && c.practicals.length > 0), true);
});

test('every resource URL in the dataset is a valid https link', () => {
  const resources = flattenAllResources(SYLLABUS_SEMESTERS);
  assert.ok(resources.length > 1000);
  for (const r of resources) {
    assert.ok(r.url.startsWith('https://'), `Expected https URL for ${r.id}, got ${r.url}`);
    assert.ok(isValidEntityId(r.id), `Invalid resource ID ${r.id}`);
  }
});

test('ID sanitization, merge, and payload truncation enforce schema limits', () => {
  const dirtyIds = ['mc1_u1_2_t1', 'bad$id', 'mc1_u1_2_t1', 'mc2_u3_t1', '', 'x'.repeat(80)];
  const clean = sanitizeIdList(dirtyIds, MAX_UNIT_IDS);
  assert.deepEqual(clean, ['mc1_u1_2_t1', 'mc2_u3_t1']);

  const merged = mergeUniqueIds(['mc1_u1_2_t1', 'mc1_u3_t1'], ['mc1_u3_t1', 'mc2_u3_t1'], MAX_UNIT_IDS);
  assert.equal(merged.length, 3);
  assert.ok(merged.includes('mc1_u1_2_t1'));
  assert.ok(merged.includes('mc1_u3_t1'));
  assert.ok(merged.includes('mc2_u3_t1'));

  const longNote = sanitizeNoteText('a'.repeat(6000));
  assert.equal(longNote.length, 5000);
});
