import { useState } from 'react';
import {
  BookOpen,
  BookText,
  ExternalLink,
  FileText,
  FlaskConical,
  NotebookPen,
  PlayCircle,
} from 'lucide-react';
import {
  ConfidenceLevel,
  Course,
  MeTrackChoice,
  ResourceType,
  SyllabusResource,
  UnitNoteRecord,
} from '../types/syllabus';
import {
  computeCourseStats,
  getTopicLeafIds,
  getUnitLeafIds,
} from '../utils/syllabusMetrics';

interface CourseCardProps {
  course: Course;
  fullCourse: Course;
  completedUnitSet: Set<string>;
  completedPracticalSet: Set<string>;
  selectedMePath: MeTrackChoice;
  notes: Record<string, UnitNoteRecord>;
  onToggleUnit: (itemId: string) => void;
  onSetManyUnitItems: (itemIds: string[], checked: boolean) => void;
  onTogglePractical: (practicalId: string) => void;
  onSaveNote: (unitId: string, note: string, confidence: ConfidenceLevel) => Promise<void>;
}

const CONFIDENCE_OPTIONS: { value: ConfidenceLevel; label: string }[] = [
  { value: 'unstarted', label: 'Not Started' },
  { value: 'reviewing', label: 'Reviewing' },
  { value: 'mastered', label: 'Mastered' },
];

const MEDIA_TYPES = new Set<ResourceType>(['Lecture', 'Course', 'Video', 'Animation']);

function ResourceIcon({ type }: { type: ResourceType }) {
  if (MEDIA_TYPES.has(type)) {
    return <PlayCircle className="w-3.5 h-3.5 text-[#76B900] shrink-0" aria-hidden="true" />;
  }
  if (type === 'PDF') {
    return <FileText className="w-3.5 h-3.5 text-[#C9D3CC] shrink-0" aria-hidden="true" />;
  }
  return <BookOpen className="w-3.5 h-3.5 text-[#98A59C] shrink-0" aria-hidden="true" />;
}

function InlineTopicLinks({ resources }: { resources: SyllabusResource[] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
      {resources.map((res) => (
        <a
          key={res.id}
          href={res.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 text-xs font-medium text-[#8EE000] hover:text-[#B8FF3B] transition-colors"
        >
          <ResourceIcon type={res.type} />
          <span className="font-mono-tabular text-[11px] text-[#98A59C]">{res.type}:</span>
          <span className="underline underline-offset-4 decoration-[#76B900]/45 group-hover:decoration-[#B8FF3B]">
            {res.label}
          </span>
          <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

export function CourseCard({
  course,
  fullCourse,
  completedUnitSet,
  completedPracticalSet,
  selectedMePath,
  notes,
  onToggleUnit,
  onSetManyUnitItems,
  onTogglePractical,
  onSaveNote,
}: CourseCardProps) {
  const [openNoteUnitId, setOpenNoteUnitId] = useState<string | null>(null);
  const [draftNote, setDraftNote] = useState('');
  const [draftConfidence, setDraftConfidence] = useState<ConfidenceLevel>('unstarted');
  const [savingNoteId, setSavingNoteId] = useState<string | null>(null);

  const stats = computeCourseStats(
    fullCourse,
    completedUnitSet,
    completedPracticalSet,
    selectedMePath
  );

  const handleOpenNoteEditor = (unitId: string) => {
    if (openNoteUnitId === unitId) {
      setOpenNoteUnitId(null);
      return;
    }
    const existing = notes[unitId];
    setDraftNote(existing?.note ?? '');
    setDraftConfidence(existing?.confidence ?? 'unstarted');
    setOpenNoteUnitId(unitId);
  };

  const handleCommitNote = async (unitId: string) => {
    setSavingNoteId(unitId);
    try {
      await onSaveNote(unitId, draftNote, draftConfidence);
      setOpenNoteUnitId(null);
    } finally {
      setSavingNoteId(null);
    }
  };

  return (
    <article className="bg-[#0D110E] border border-[#1E2822] rounded-lg overflow-hidden">
      {/* Course Header */}
      <div className="p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#98A59C]">
              <span className="font-mono-tabular font-semibold text-[#76B900]">{course.code}</span>
              <span aria-hidden="true">·</span>
              <span>{course.credits} Credits</span>
              <span aria-hidden="true">·</span>
              <span>{course.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">
                {stats.completedItems}/{stats.totalItems} checkpoints completed
              </span>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F2F5F3] tracking-tight">
              {course.title}
            </h3>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="text-right">
              <span className="font-mono-tabular text-lg font-bold text-[#76B900]">
                {stats.percentage}%
              </span>
              <p className="font-mono-tabular text-[11px] text-[#6E7C73]">
                {stats.earnedCredits}/{stats.totalCredits} Cr
              </p>
            </div>
          </div>
        </div>

        {/* Course Progress Rail */}
        <div className="h-1.5 w-full bg-[#18201B] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#76B900] transition-all duration-200"
            style={{ width: `${stats.percentage}%` }}
          />
        </div>

        {/* Recommended Textbooks — Always Prominent & Expanded */}
        {course.textbooks.length > 0 && (
          <div className="pt-1 space-y-1.5">
            <h4 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C9D3CC]">
              <BookText className="w-3.5 h-3.5 text-[#76B900]" aria-hidden="true" />
              <span>Recommended Textbooks ({course.textbooks.length})</span>
            </h4>
            <ul className="pl-5 space-y-1 text-xs text-[#98A59C] list-disc">
              {course.textbooks.map((book) => (
                <li key={book}>{book}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Units List — Everything Always Expanded */}
      {course.units.length > 0 && (
        <div className="divide-y divide-[#1A231E] border-t border-[#1A231E]">
          {course.units.map((unit) => {
            const fullUnit = fullCourse.units.find((u) => u.id === unit.id) || unit;
            const unitLeafIds = getUnitLeafIds(fullUnit);
            const completedLeafCount = unitLeafIds.filter((id) => completedUnitSet.has(id)).length;
            const allUnitLeavesDone =
              unitLeafIds.length > 0 && completedLeafCount === unitLeafIds.length;
            const someUnitLeavesDone = completedLeafCount > 0 && !allUnitLeavesDone;

            const savedNote = notes[unit.id];
            const isNoteOpen = openNoteUnitId === unit.id;
            const confidenceLabel =
              savedNote?.confidence === 'mastered'
                ? 'Mastered'
                : savedNote?.confidence === 'reviewing'
                  ? 'Reviewing'
                  : null;

            const orderedResources = [...unit.resources].sort((a, b) => {
              const aMedia = MEDIA_TYPES.has(a.type) ? 0 : 1;
              const bMedia = MEDIA_TYPES.has(b.type) ? 0 : 1;
              return aMedia - bMedia;
            });

            return (
              <div
                key={unit.id}
                className={`p-5 sm:p-6 transition-colors ${
                  allUnitLeavesDone ? 'bg-[#0F1611]' : 'bg-transparent'
                }`}
              >
                {/* Unit Header with Check-All Checkbox */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5 flex-1 min-w-0">
                    <input
                      id={`unit-all-${unit.id}`}
                      type="checkbox"
                      aria-label={`Mark all ${unitLeafIds.length} checkpoints in ${unit.title}`}
                      checked={allUnitLeavesDone}
                      ref={(el) => {
                        if (el) el.indeterminate = someUnitLeavesDone;
                      }}
                      onChange={() => onSetManyUnitItems(unitLeafIds, !allUnitLeavesDone)}
                      className="mt-1 h-4 w-4 rounded border-[#2C3A31] bg-[#050706] accent-[#76B900] cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#76B900]"
                    />

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <label
                          htmlFor={`unit-all-${unit.id}`}
                          className={`text-sm sm:text-base font-semibold leading-snug cursor-pointer ${
                            allUnitLeavesDone ? 'text-[#A9DC4E]' : 'text-[#F2F5F3]'
                          }`}
                        >
                          {unit.title}
                        </label>

                        <div className="flex items-center gap-3 shrink-0">
                          <span className="font-mono-tabular text-xs text-[#98A59C]">
                            {completedLeafCount}/{unitLeafIds.length} checkpoints
                          </span>
                          {confidenceLabel && (
                            <span
                              className={`text-xs font-medium ${
                                savedNote.confidence === 'mastered'
                                  ? 'text-[#76B900]'
                                  : 'text-[#D9A726]'
                              }`}
                            >
                              {confidenceLabel}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Note Button */}
                  <div className="flex items-center shrink-0">
                    <button
                      type="button"
                      aria-expanded={isNoteOpen}
                      aria-label={`Study notes for ${unit.title}`}
                      onClick={() => handleOpenNoteEditor(unit.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded border transition-colors cursor-pointer ${
                        isNoteOpen || savedNote?.note
                          ? 'border-[#76B900]/50 text-[#8EE000] bg-[#131D14]'
                          : 'border-[#1E2822] text-[#98A59C] hover:text-[#F2F5F3] hover:border-[#2C3A31]'
                      }`}
                    >
                      <NotebookPen className="w-3.5 h-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">
                        {savedNote?.note ? 'Edit Note' : 'Notes'}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Always-Visible Unit Content: Lectures & Core References + Numbered Topics + Subtopic Checkboxes */}
                <div className="mt-4 pl-7 space-y-5">
                  {orderedResources.length > 0 && (
                    <div className="space-y-2 pb-4 border-b border-[#18201B]">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#98A59C]">
                        Unit Lectures &amp; Core References
                      </h4>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
                        {orderedResources.map((resource) => (
                          <li key={resource.id} className="min-w-0">
                            <a
                              href={resource.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#8EE000] hover:text-[#B8FF3B] transition-colors max-w-full"
                            >
                              <ResourceIcon type={resource.type} />
                              <span className="font-mono-tabular text-[11px] text-[#98A59C] shrink-0">
                                {resource.type}:
                              </span>
                              <span className="underline underline-offset-4 decoration-[#76B900]/45 group-hover:decoration-[#B8FF3B] truncate">
                                {resource.label}
                              </span>
                              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Topic & Subtopic Checklists — Always Prominent & Never Collapsed */}
                  {unit.topics.length > 0 && (
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-[#C9D3CC]">
                          Topics, Subtopics &amp; Study Links
                        </h4>
                        <span className="font-mono-tabular text-[11px] text-[#6E7C73]">
                          {unit.topics.flatMap(getTopicLeafIds).filter((id) => completedUnitSet.has(id)).length}/
                          {unit.topics.flatMap(getTopicLeafIds).length} shown done
                        </span>
                      </div>

                      <ul className="divide-y divide-[#151C17]">
                        {unit.topics.map((topic) => {
                          const fullTopic = fullUnit.topics.find((t) => t.id === topic.id) || topic;
                          const topicLeafIds = getTopicLeafIds(fullTopic);
                          const topicCompletedCount = topicLeafIds.filter((id) =>
                            completedUnitSet.has(id)
                          ).length;
                          const allTopicDone =
                            topicLeafIds.length > 0 && topicCompletedCount === topicLeafIds.length;
                          const someTopicDone = topicCompletedCount > 0 && !allTopicDone;

                          return (
                            <li key={topic.id} className="py-3.5 first:pt-1 last:pb-0 space-y-2.5">
                              <div className="flex items-start gap-3">
                                <input
                                  id={`topic-${topic.id}`}
                                  type="checkbox"
                                  checked={allTopicDone}
                                  ref={(el) => {
                                    if (el) el.indeterminate = someTopicDone;
                                  }}
                                  onChange={() =>
                                    topicLeafIds.length === 1 && topic.subtopics.length === 0
                                      ? onToggleUnit(topic.id)
                                      : onSetManyUnitItems(topicLeafIds, !allTopicDone)
                                  }
                                  className="mt-0.5 h-4 w-4 rounded border-[#2C3A31] bg-[#050706] accent-[#76B900] cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#76B900]"
                                />
                                <div className="flex-1 min-w-0 space-y-2">
                                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                                    <label
                                      htmlFor={`topic-${topic.id}`}
                                      className={`text-xs sm:text-sm font-semibold leading-relaxed cursor-pointer ${
                                        allTopicDone
                                          ? 'text-[#8EE000] line-through decoration-[#76B900]/50'
                                          : 'text-[#F2F5F3] hover:text-[#B8FF3B]'
                                      }`}
                                    >
                                      {topic.label}
                                    </label>
                                    {topic.subtopics.length > 0 && (
                                      <span className="font-mono-tabular text-[11px] text-[#6E7C73] shrink-0">
                                        {topicCompletedCount}/{topicLeafIds.length} subtopics
                                      </span>
                                    )}
                                  </div>

                                  {/* Topic-level Lecture, Article, and PDF Links */}
                                  <InlineTopicLinks resources={topic.resources} />

                                  {/* Always-Expanded Subtopics — Every Subtopic Has Its Own Checkbox + Lecture/Article/PDF Links */}
                                  {topic.subtopics.length > 0 && (
                                    <ul className="mt-2 pt-2.5 pl-2 border-t border-[#18201B] space-y-2.5">
                                      {topic.subtopics.map((sub) => {
                                        const isSubDone = completedUnitSet.has(sub.id);
                                        return (
                                          <li key={sub.id} className="flex items-start gap-3">
                                            <input
                                              id={`sub-${sub.id}`}
                                              type="checkbox"
                                              checked={isSubDone}
                                              onChange={() => onToggleUnit(sub.id)}
                                              className="mt-0.5 h-4 w-4 rounded border-[#2C3A31] bg-[#050706] accent-[#76B900] cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#76B900]"
                                            />
                                            <div className="flex-1 min-w-0 space-y-1">
                                              <label
                                                htmlFor={`sub-${sub.id}`}
                                                className={`block text-xs font-medium leading-snug cursor-pointer ${
                                                  isSubDone
                                                    ? 'text-[#8EE000] line-through decoration-[#76B900]/50'
                                                    : 'text-[#C9D3CC] hover:text-[#F2F5F3]'
                                                }`}
                                              >
                                                {sub.title}
                                              </label>
                                              <InlineTopicLinks resources={sub.resources} />
                                            </div>
                                          </li>
                                        );
                                      })}
                                    </ul>
                                  )}
                                </div>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}

                  {/* Saved Note Preview */}
                  {!isNoteOpen && savedNote?.note && (
                    <p className="text-xs text-[#C9D3CC] pt-2 border-t border-[#18201B]">
                      <span className="font-semibold text-[#76B900]">Study Note: </span>
                      {savedNote.note}
                    </p>
                  )}

                  {/* Inline Note Editor */}
                  {isNoteOpen && (
                    <div className="pt-3 border-t border-[#1A231E] space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label
                          htmlFor={`note-input-${unit.id}`}
                          className="text-xs font-semibold text-[#F2F5F3]"
                        >
                          Personal Study Notes &amp; Exam Focus
                        </label>
                        <div className="flex items-center gap-1.5">
                          {CONFIDENCE_OPTIONS.map((opt) => (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => setDraftConfidence(opt.value)}
                              className={`px-2.5 py-1 text-xs rounded transition-colors cursor-pointer ${
                                draftConfidence === opt.value
                                  ? 'bg-[#76B900] text-[#050706] font-semibold'
                                  : 'bg-[#131915] text-[#98A59C] hover:text-[#F2F5F3]'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <textarea
                        id={`note-input-${unit.id}`}
                        rows={3}
                        maxLength={5000}
                        value={draftNote}
                        onChange={(e) => setDraftNote(e.target.value)}
                        placeholder="Write formulas, viva points, or mnemonics for this unit..."
                        className="w-full bg-[#050706] border border-[#2C3A31] focus:border-[#76B900] focus:outline-none rounded-md p-3 text-xs sm:text-sm text-[#F2F5F3] placeholder:text-[#6E7C73]"
                      />

                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono-tabular text-[11px] text-[#6E7C73]">
                          {draftNote.length}/5000 chars
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setOpenNoteUnitId(null)}
                            className="px-3 py-1.5 text-xs font-medium text-[#98A59C] hover:text-[#F2F5F3] cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            disabled={savingNoteId === unit.id}
                            onClick={() => void handleCommitNote(unit.id)}
                            className="px-3.5 py-1.5 text-xs font-semibold rounded bg-[#76B900] text-[#050706] hover:bg-[#8EE000] disabled:opacity-60 transition-colors cursor-pointer"
                          >
                            {savingNoteId === unit.id ? 'Saving...' : 'Save Note'}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Practicals Checklist */}
      {course.practicals.length > 0 && (
        <div className="border-t border-[#1A231E] bg-[#090D0A] p-5 sm:p-6 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h4 className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#F2F5F3]">
              <FlaskConical className="w-4 h-4 text-[#76B900]" aria-hidden="true" />
              <span>{course.practicalsTitle || `${course.code} Practicals Checklist`}</span>
            </h4>
            <span className="font-mono-tabular text-xs text-[#98A59C]">
              {stats.completedPracticals}/{stats.totalPracticals} labs done
            </span>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5">
            {course.practicals.map((prac) => {
              const isDone = completedPracticalSet.has(prac.id);
              return (
                <li key={prac.id} className="flex items-start gap-3">
                  <input
                    id={`prac-${prac.id}`}
                    type="checkbox"
                    checked={isDone}
                    onChange={() => onTogglePractical(prac.id)}
                    className="mt-0.5 h-4 w-4 rounded border-[#2C3A31] bg-[#050706] accent-[#76B900] cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#76B900]"
                  />
                  <label
                    htmlFor={`prac-${prac.id}`}
                    className={`text-xs sm:text-sm leading-snug cursor-pointer ${
                      isDone ? 'text-[#8EE000] line-through decoration-[#76B900]/50' : 'text-[#C9D3CC]'
                    }`}
                  >
                    {prac.label}
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </article>
  );
}
