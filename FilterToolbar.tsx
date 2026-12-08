import { Search, X } from 'lucide-react';
import { FilterStatus, MeTrackChoice, SemesterGroup } from '../types/syllabus';
import { computeSemesterStats } from '../utils/syllabusMetrics';

interface FilterToolbarProps {
  semesters: SemesterGroup[];
  activeSemester: number | 'all';
  onSelectSemester: (sem: number | 'all') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  filterStatus: FilterStatus;
  onFilterStatusChange: (status: FilterStatus) => void;
  selectedMePath: MeTrackChoice;
  onMePathChange: (path: MeTrackChoice) => void;
  completedUnitSet: Set<string>;
  completedPracticalSet: Set<string>;
}

const STATUS_OPTIONS: { value: FilterStatus; label: string }[] = [
  { value: 'all', label: 'All Items' },
  { value: 'remaining', label: 'Remaining' },
  { value: 'completed', label: 'Completed' },
  { value: 'practicals', label: 'Practicals Only' },
];

export function FilterToolbar({
  semesters,
  activeSemester,
  onSelectSemester,
  searchQuery,
  onSearchChange,
  filterStatus,
  onFilterStatusChange,
  selectedMePath,
  onMePathChange,
  completedUnitSet,
  completedPracticalSet,
}: FilterToolbarProps) {
  return (
    <div id="curriculum" className="bg-[#080B09] border-b border-[#1E2822] py-5">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-4">
        {/* Semester Selector Strip */}
        <div
          role="tablist"
          aria-label="Filter by semester"
          className="flex items-center gap-1.5 overflow-x-auto pb-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeSemester === 'all'}
            onClick={() => onSelectSemester('all')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeSemester === 'all'
                ? 'bg-[#76B900] text-[#050706]'
                : 'bg-[#0D110E] text-[#98A59C] border border-[#1E2822] hover:text-[#F2F5F3] hover:border-[#2C3A31]'
            }`}
          >
            All Semesters
          </button>

          {semesters.map((sem) => {
            const stats = computeSemesterStats(
              sem,
              completedUnitSet,
              completedPracticalSet,
              selectedMePath
            );
            const isActive = activeSemester === sem.semester;
            return (
              <button
                key={sem.semester}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectSemester(sem.semester)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? 'bg-[#76B900] text-[#050706] font-semibold'
                    : 'bg-[#0D110E] text-[#98A59C] border border-[#1E2822] hover:text-[#F2F5F3] hover:border-[#2C3A31]'
                }`}
              >
                <span>Sem {sem.semester}</span>
                <span
                  className={`font-mono-tabular text-[11px] ${
                    isActive ? 'text-[#050706]/80' : 'text-[#6E7C73]'
                  }`}
                >
                  {stats.completedItems}/{stats.totalItems}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search + Status Filter + Elective Path Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-xl">
            <label htmlFor="syllabus-search" className="sr-only">
              Search syllabus units, topics, textbooks, or practicals
            </label>
            <Search
              className="w-4 h-4 text-[#6E7C73] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="syllabus-search"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search lectures, topics, enzymes, CRISPR, practicals, or textbooks..."
              className="w-full bg-[#0D110E] border border-[#1E2822] focus:border-[#76B900] focus:outline-none rounded-md pl-10 pr-9 py-2 text-sm text-[#F2F5F3] placeholder:text-[#6E7C73] transition-colors"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                aria-label="Clear search query"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#98A59C] hover:text-[#F2F5F3] p-1 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Segmented status filter */}
            <div
              role="group"
              aria-label="Filter items by status"
              className="inline-flex items-center p-1 bg-[#0D110E] border border-[#1E2822] rounded-md"
            >
              {STATUS_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onFilterStatusChange(opt.value)}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filterStatus === opt.value
                      ? 'bg-[#1D2821] text-[#76B900] font-semibold'
                      : 'text-[#98A59C] hover:text-[#F2F5F3]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Major Elective track switch when Sem 8 or All is visible */}
            {(activeSemester === 'all' || activeSemester === 8) && (
              <div className="flex items-center gap-2">
                <label
                  htmlFor="me-track-select"
                  className="text-xs font-medium text-[#98A59C] whitespace-nowrap"
                >
                  Sem 8 ME Track:
                </label>
                <select
                  id="me-track-select"
                  value={selectedMePath}
                  onChange={(e) => onMePathChange(e.target.value as MeTrackChoice)}
                  className="bg-[#0D110E] border border-[#1E2822] focus:border-[#76B900] focus:outline-none rounded-md px-3 py-1.5 text-xs font-medium text-[#F2F5F3] cursor-pointer"
                >
                  <option value="research_plus_electives">Research (4 Cr) + 2 Electives (8 Cr)</option>
                  <option value="me_project">ME Research Project (12 Cr)</option>
                </select>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
