import { useMemo, useState } from 'react';
import { OFFICIAL_SYLLABUS_LINKS, SYLLABUS_SEMESTERS } from './data/syllabusData';
import { useSyllabusSync } from './hooks/useSyllabusSync';
import { FilterStatus } from './types/syllabus';
import {
  computeOverallStats,
  computeSemesterStats,
  filterSemesters,
} from './utils/syllabusMetrics';
import { CourseCard } from './components/CourseCard';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FilterToolbar } from './components/FilterToolbar';
import { HeroBanner } from './components/HeroBanner';
import { ResourceDirectoryModal } from './components/ResourceDirectoryModal';
import { SyncAccountModal } from './components/SyncAccountModal';
import { TopNav } from './components/TopNav';

function SyllabusApp() {
  const {
    progress,
    notes,
    user,
    syncStatus,
    authError,
    lastSyncedAt,
    toggleUnit,
    setManyUnitItems,
    togglePractical,
    setMePath,
    saveUnitNote,
    resetProgress,
    importBackupJson,
    signInWithGoogle,
    signOutUser,
  } = useSyllabusSync();

  const [activeSemester, setActiveSemester] = useState<number | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [syncModalOpen, setSyncModalOpen] = useState(false);
  const [directoryOpen, setDirectoryOpen] = useState(false);

  const completedUnitSet = useMemo(
    () => new Set(progress.completedUnitIds),
    [progress.completedUnitIds]
  );
  const completedPracticalSet = useMemo(
    () => new Set(progress.completedPracticalIds),
    [progress.completedPracticalIds]
  );

  const overallStats = useMemo(
    () =>
      computeOverallStats(
        SYLLABUS_SEMESTERS,
        progress.completedUnitIds,
        progress.completedPracticalIds,
        progress.selectedMePath
      ),
    [progress.completedUnitIds, progress.completedPracticalIds, progress.selectedMePath]
  );

  const filteredSemesters = useMemo(
    () =>
      filterSemesters(SYLLABUS_SEMESTERS, {
        activeSemester,
        searchQuery,
        filterStatus,
        completedUnitIds: progress.completedUnitIds,
        completedPracticalIds: progress.completedPracticalIds,
        selectedMePath: progress.selectedMePath,
      }),
    [
      activeSemester,
      searchQuery,
      filterStatus,
      progress.completedUnitIds,
      progress.completedPracticalIds,
      progress.selectedMePath,
    ]
  );

  // Lookup map of full unfiltered courses so course completion percentages remain accurate when filtering
  const fullCourseMap = useMemo(() => {
    const map = new Map<string, (typeof SYLLABUS_SEMESTERS)[0]['courses'][0]>();
    for (const sem of SYLLABUS_SEMESTERS) {
      for (const c of sem.courses) {
        map.set(c.id, c);
      }
    }
    return map;
  }, []);

  const handleJumpToPracticals = () => {
    setFilterStatus('practicals');
    setActiveSemester('all');
    document.getElementById('curriculum')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleClearFilters = () => {
    setActiveSemester('all');
    setSearchQuery('');
    setFilterStatus('all');
  };

  return (
    <div className="min-h-screen bg-[#050706] text-[#F2F5F3] flex flex-col">
      <TopNav
        user={user}
        syncStatus={syncStatus}
        onOpenSyncModal={() => setSyncModalOpen(true)}
        onOpenResourceDirectory={() => setDirectoryOpen(true)}
        onJumpToPracticals={handleJumpToPracticals}
      />

      <main className="flex-1 pb-16">
        <HeroBanner
          stats={overallStats}
          user={user}
          syncStatus={syncStatus}
          lastSyncedAt={lastSyncedAt}
          onOpenSyncModal={() => setSyncModalOpen(true)}
          onOpenResourceDirectory={() => setDirectoryOpen(true)}
        />

        <FilterToolbar
          semesters={SYLLABUS_SEMESTERS}
          activeSemester={activeSemester}
          onSelectSemester={setActiveSemester}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          filterStatus={filterStatus}
          onFilterStatusChange={setFilterStatus}
          selectedMePath={progress.selectedMePath}
          onMePathChange={setMePath}
          completedUnitSet={completedUnitSet}
          completedPracticalSet={completedPracticalSet}
        />

        <section
          aria-label="Syllabus curriculum list"
          className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-8 space-y-12"
        >
          {filteredSemesters.length === 0 ? (
            <div className="bg-[#0D110E] border border-[#1E2822] rounded-lg p-10 text-center space-y-4">
              <h2 className="font-display text-xl font-bold text-[#F2F5F3]">
                No matching syllabus items found
              </h2>
              <p className="text-sm text-[#98A59C] max-w-md mx-auto">
                Adjust your search keywords, semester tab, or completion status filter to view
                matching courses and practicals.
              </p>
              <button
                type="button"
                onClick={handleClearFilters}
                className="px-4 py-2 text-sm font-semibold rounded-md bg-[#76B900] text-[#050706] hover:bg-[#8EE000] transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredSemesters.map((sem) => {
              const fullSem = SYLLABUS_SEMESTERS.find((s) => s.semester === sem.semester) || sem;
              const semStats = computeSemesterStats(
                fullSem,
                completedUnitSet,
                completedPracticalSet,
                progress.selectedMePath
              );

              return (
                <section
                  key={sem.semester}
                  aria-labelledby={`semester-heading-${sem.semester}`}
                  className="space-y-5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-[#1E2822]">
                    <div className="space-y-1">
                      <h2
                        id={`semester-heading-${sem.semester}`}
                        className="font-display text-2xl font-bold text-[#F2F5F3] tracking-tight"
                      >
                        {sem.label}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#98A59C]">{sem.focusSummary}</p>
                    </div>

                    <div className="flex items-center gap-3 text-xs font-mono-tabular text-[#98A59C] shrink-0">
                      <span>
                        {semStats.completedItems}/{semStats.totalItems} items
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#76B900] font-semibold">{semStats.percentage}%</span>
                    </div>
                  </div>

                  <div className="space-y-5">
                    {sem.courses.map((course) => (
                      <CourseCard
                        key={course.id}
                        course={course}
                        fullCourse={fullCourseMap.get(course.id) || course}
                        completedUnitSet={completedUnitSet}
                        completedPracticalSet={completedPracticalSet}
                        selectedMePath={progress.selectedMePath}
                        notes={notes}
                        onToggleUnit={toggleUnit}
                        onSetManyUnitItems={setManyUnitItems}
                        onTogglePractical={togglePractical}
                        onSaveNote={saveUnitNote}
                      />
                    ))}
                  </div>
                </section>
              );
            })
          )}
        </section>
      </main>

      <footer className="border-t border-[#1E2822] bg-[#070A08] py-6">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#98A59C]">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 text-center sm:text-left">
            <span>
              <strong className="font-display font-bold text-[#F2F5F3]">
                Biotech <span className="text-[#76B900]">GTX</span>
              </strong>{' '}
              · SNU B.Sc. Biotechnology Tracker
            </span>
            <span className="hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span>Copyright © 2026 @rustdna · Mohnish Senapati</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={OFFICIAL_SYLLABUS_LINKS[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#76B900] transition-colors"
            >
              SNU Portal
            </a>
            <button
              type="button"
              onClick={() => setDirectoryOpen(true)}
              className="hover:text-[#76B900] transition-colors cursor-pointer"
            >
              Resource Directory
            </button>
            <button
              type="button"
              onClick={() => setSyncModalOpen(true)}
              className="hover:text-[#76B900] transition-colors cursor-pointer"
            >
              Cloud Sync Settings
            </button>
          </div>
        </div>
      </footer>

      <SyncAccountModal
        isOpen={syncModalOpen}
        onClose={() => setSyncModalOpen(false)}
        user={user}
        syncStatus={syncStatus}
        authError={authError}
        lastSyncedAt={lastSyncedAt}
        progress={progress}
        notes={notes}
        onSignIn={signInWithGoogle}
        onSignOut={signOutUser}
        onImportBackup={importBackupJson}
        onResetProgress={resetProgress}
      />

      <ResourceDirectoryModal
        isOpen={directoryOpen}
        onClose={() => setDirectoryOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <SyllabusApp />
    </ErrorBoundary>
  );
}
