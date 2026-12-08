import {
  ConfidenceLevel,
  Course,
  FilterStatus,
  MeTrackChoice,
  ProgressStats,
  SemesterGroup,
  SyllabusResource,
  SyllabusUnit,
  TopicTodo,
} from '../types/syllabus';

export const MAX_UNIT_IDS = 2000;
export const MAX_PRACTICAL_IDS = 250;
export const MAX_ID_LENGTH = 64;
export const MAX_NOTE_LENGTH = 5000;
export const ID_PATTERN = /^[a-zA-Z0-9_-]+$/;

export function isValidEntityId(id: unknown, maxLen = 128): id is string {
  return typeof id === 'string' && id.length >= 1 && id.length <= maxLen && ID_PATTERN.test(id);
}

export function sanitizeIdList(ids: unknown, maxItems: number): string[] {
  if (!Array.isArray(ids)) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of ids) {
    if (isValidEntityId(item, MAX_ID_LENGTH) && !seen.has(item)) {
      seen.add(item);
      result.push(item);
      if (result.length >= maxItems) break;
    }
  }
  return result;
}

export function sanitizeNoteText(text: unknown): string {
  if (typeof text !== 'string') return '';
  return text.slice(0, MAX_NOTE_LENGTH);
}

export function isValidConfidence(val: unknown): val is ConfidenceLevel {
  return val === 'unstarted' || val === 'reviewing' || val === 'mastered';
}

export function isValidMeTrack(val: unknown): val is MeTrackChoice {
  return val === 'research_plus_electives' || val === 'me_project';
}

export function mergeUniqueIds(localIds: string[], remoteIds: string[], maxItems: number): string[] {
  const merged = new Set<string>();
  for (const id of remoteIds) {
    if (isValidEntityId(id, MAX_ID_LENGTH)) merged.add(id);
  }
  for (const id of localIds) {
    if (isValidEntityId(id, MAX_ID_LENGTH)) merged.add(id);
  }
  return Array.from(merged).slice(0, maxItems);
}

export function getTopicLeafIds(topic: TopicTodo): string[] {
  if (topic.subtopics.length > 0) {
    return topic.subtopics.map((s) => s.id);
  }
  return [topic.id];
}

export function getUnitLeafIds(unit: SyllabusUnit): string[] {
  return unit.topics.flatMap(getTopicLeafIds);
}

export function expandLegacyUnitProgress(ids: string[], semesters: SemesterGroup[]): string[] {
  const parentToLeaves = new Map<string, string[]>();
  for (const sem of semesters) {
    for (const course of sem.courses) {
      for (const unit of course.units) {
        parentToLeaves.set(unit.id, getUnitLeafIds(unit));
        for (const topic of unit.topics) {
          if (topic.subtopics.length > 0) {
            parentToLeaves.set(topic.id, getTopicLeafIds(topic));
          }
        }
      }
    }
  }

  const expanded: string[] = [];
  const seen = new Set<string>();
  for (const id of ids) {
    if (!isValidEntityId(id, MAX_ID_LENGTH)) continue;
    const leaves = parentToLeaves.get(id);
    if (leaves && leaves.length > 0) {
      for (const leafId of leaves) {
        if (!seen.has(leafId)) {
          seen.add(leafId);
          expanded.push(leafId);
          if (expanded.length >= MAX_UNIT_IDS) return expanded;
        }
      }
    } else if (!seen.has(id)) {
      seen.add(id);
      expanded.push(id);
      if (expanded.length >= MAX_UNIT_IDS) return expanded;
    }
  }
  return expanded;
}

export function getActiveUnitsForCourse(course: Course, selectedMePath: MeTrackChoice) {
  if (course.id === 'me_courses' && selectedMePath === 'me_project') {
    return course.units.filter((u) => u.id === 'me_research');
  }
  return course.units;
}

function isUnitFullyCompleted(
  unit: SyllabusUnit | undefined,
  completedLeafSet: Set<string>
): boolean {
  if (!unit) return false;
  const leaves = getUnitLeafIds(unit);
  if (leaves.length === 0) return completedLeafSet.has(unit.id);
  return leaves.every((id) => completedLeafSet.has(id));
}

export function computeCourseStats(
  course: Course,
  completedUnitSet: Set<string>,
  completedPracticalSet: Set<string>,
  selectedMePath: MeTrackChoice
): ProgressStats {
  const activeUnits = getActiveUnitsForCourse(course, selectedMePath);
  const allLeafIds = activeUnits.flatMap(getUnitLeafIds);
  const totalUnits = allLeafIds.length;
  const completedUnits = allLeafIds.filter((id) => completedUnitSet.has(id)).length;

  const totalPracticals = course.practicals.length;
  const completedPracticals = course.practicals.filter((p) => completedPracticalSet.has(p.id)).length;

  const totalItems = totalUnits + totalPracticals;
  const completedItems = completedUnits + completedPracticals;
  const percentage = totalItems === 0 ? 0 : Math.round((completedItems / totalItems) * 100);

  let earnedCredits = 0;
  if (course.id === 'me_courses') {
    const researchUnit = course.units.find((u) => u.id === 'me_research');
    const electivesUnit = course.units.find((u) => u.id === 'me_electives');
    if (selectedMePath === 'me_project') {
      earnedCredits = isUnitFullyCompleted(researchUnit, completedUnitSet) ? 12 : 0;
    } else {
      const researchDone = isUnitFullyCompleted(researchUnit, completedUnitSet) ? 4 : 0;
      const electivesDone = isUnitFullyCompleted(electivesUnit, completedUnitSet) ? 8 : 0;
      earnedCredits = researchDone + electivesDone;
    }
  } else if (totalItems > 0 && completedItems === totalItems) {
    earnedCredits = course.credits;
  }

  return {
    completedUnits,
    totalUnits,
    completedPracticals,
    totalPracticals,
    completedItems,
    totalItems,
    percentage,
    earnedCredits,
    totalCredits: course.credits,
  };
}

export function computeSemesterStats(
  semester: SemesterGroup,
  completedUnitSet: Set<string>,
  completedPracticalSet: Set<string>,
  selectedMePath: MeTrackChoice
): ProgressStats {
  let completedUnits = 0;
  let totalUnits = 0;
  let completedPracticals = 0;
  let totalPracticals = 0;
  let earnedCredits = 0;
  let totalCredits = 0;

  for (const course of semester.courses) {
    const cs = computeCourseStats(course, completedUnitSet, completedPracticalSet, selectedMePath);
    completedUnits += cs.completedUnits;
    totalUnits += cs.totalUnits;
    completedPracticals += cs.completedPracticals;
    totalPracticals += cs.totalPracticals;
    earnedCredits += cs.earnedCredits;
    totalCredits += cs.totalCredits;
  }

  const completedItems = completedUnits + completedPracticals;
  const totalItems = totalUnits + totalPracticals;
  const percentage = totalItems === 0 ? 0 : Math.round((completedItems / totalItems) * 100);

  return {
    completedUnits,
    totalUnits,
    completedPracticals,
    totalPracticals,
    completedItems,
    totalItems,
    percentage,
    earnedCredits,
    totalCredits,
  };
}

export function computeOverallStats(
  semesters: SemesterGroup[],
  completedUnitIds: string[],
  completedPracticalIds: string[],
  selectedMePath: MeTrackChoice
): ProgressStats {
  const unitSet = new Set(completedUnitIds);
  const practicalSet = new Set(completedPracticalIds);

  let completedUnits = 0;
  let totalUnits = 0;
  let completedPracticals = 0;
  let totalPracticals = 0;
  let earnedCredits = 0;
  let totalCredits = 0;

  for (const sem of semesters) {
    const ss = computeSemesterStats(sem, unitSet, practicalSet, selectedMePath);
    completedUnits += ss.completedUnits;
    totalUnits += ss.totalUnits;
    completedPracticals += ss.completedPracticals;
    totalPracticals += ss.totalPracticals;
    earnedCredits += ss.earnedCredits;
    totalCredits += ss.totalCredits;
  }

  const completedItems = completedUnits + completedPracticals;
  const totalItems = totalUnits + totalPracticals;
  const percentage = totalItems === 0 ? 0 : Math.round((completedItems / totalItems) * 100);

  return {
    completedUnits,
    totalUnits,
    completedPracticals,
    totalPracticals,
    completedItems,
    totalItems,
    percentage,
    earnedCredits,
    totalCredits,
  };
}

export function filterSemesters(
  semesters: SemesterGroup[],
  options: {
    activeSemester: number | 'all';
    searchQuery: string;
    filterStatus: FilterStatus;
    completedUnitIds: string[];
    completedPracticalIds: string[];
    selectedMePath: MeTrackChoice;
  }
): SemesterGroup[] {
  const query = options.searchQuery.trim().toLowerCase();
  const unitSet = new Set(options.completedUnitIds);
  const practicalSet = new Set(options.completedPracticalIds);

  return semesters
    .filter((sem) => options.activeSemester === 'all' || sem.semester === options.activeSemester)
    .map((sem) => {
      const filteredCourses = sem.courses
        .map((course) => {
          const activeUnits = getActiveUnitsForCourse(course, options.selectedMePath);
          const courseMatchesMeta =
            query.length === 0 ||
            course.code.toLowerCase().includes(query) ||
            course.title.toLowerCase().includes(query) ||
            course.textbooks.some((t) => t.toLowerCase().includes(query));

          const matchingUnits =
            options.filterStatus === 'practicals'
              ? []
              : activeUnits
                  .map((unit) => {
                    const unitMetaMatches =
                      unit.title.toLowerCase().includes(query) ||
                      unit.deepStudyFocus.toLowerCase().includes(query) ||
                      unit.resources.some(
                        (r) =>
                          r.label.toLowerCase().includes(query) ||
                          r.type.toLowerCase().includes(query)
                      );

                    const filteredTopics = unit.topics
                      .map((topic) => {
                        const topicMatchesMeta =
                          query.length === 0 ||
                          courseMatchesMeta ||
                          unitMetaMatches ||
                          topic.label.toLowerCase().includes(query);

                        if (topic.subtopics.length === 0) {
                          const isDone = unitSet.has(topic.id);
                          if (options.filterStatus === 'completed' && !isDone) return null;
                          if (options.filterStatus === 'remaining' && isDone) return null;
                          if (!topicMatchesMeta) return null;
                          return topic;
                        }

                        const matchingSubtopics = topic.subtopics.filter((sub) => {
                          const isSubDone = unitSet.has(sub.id);
                          if (options.filterStatus === 'completed' && !isSubDone) return false;
                          if (options.filterStatus === 'remaining' && isSubDone) return false;
                          if (topicMatchesMeta) return true;
                          return sub.title.toLowerCase().includes(query);
                        });

                        if (matchingSubtopics.length === 0) return null;
                        return {
                          ...topic,
                          subtopics: matchingSubtopics,
                        };
                      })
                      .filter((t): t is TopicTodo => t !== null);

                    if (filteredTopics.length === 0) return null;
                    return {
                      ...unit,
                      topics: filteredTopics,
                    };
                  })
                  .filter((u): u is Course['units'][number] => u !== null);

          const matchingPracticals = course.practicals.filter((prac) => {
            const isDone = practicalSet.has(prac.id);
            if (options.filterStatus === 'completed' && !isDone) return false;
            if (options.filterStatus === 'remaining' && isDone) return false;

            if (query.length === 0 || courseMatchesMeta) return true;
            return prac.label.toLowerCase().includes(query);
          });

          if (matchingUnits.length === 0 && matchingPracticals.length === 0) {
            return null;
          }

          return {
            ...course,
            units: matchingUnits,
            practicals: matchingPracticals,
          };
        })
        .filter((c): c is Course => c !== null);

      return {
        ...sem,
        courses: filteredCourses,
      };
    })
    .filter((sem) => sem.courses.length > 0);
}

export interface FlattenedResource extends SyllabusResource {
  semester: number;
  courseCode: string;
  courseTitle: string;
  unitTitle: string;
}

export function flattenAllResources(semesters: SemesterGroup[]): FlattenedResource[] {
  const all: FlattenedResource[] = [];
  for (const sem of semesters) {
    for (const course of sem.courses) {
      for (const unit of course.units) {
        for (const r of unit.resources) {
          all.push({
            ...r,
            semester: sem.semester,
            courseCode: course.code,
            courseTitle: course.title,
            unitTitle: unit.title,
          });
        }
        for (const topic of unit.topics) {
          const cleanTopic = topic.label.replace(/^\d+\.\s*/, '');
          for (const tr of topic.resources) {
            all.push({
              ...tr,
              label: `${cleanTopic} — ${tr.label}`,
              semester: sem.semester,
              courseCode: course.code,
              courseTitle: course.title,
              unitTitle: unit.title,
            });
          }
        }
      }
    }
  }
  return all;
}
