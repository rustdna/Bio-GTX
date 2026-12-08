import { useState } from 'react';
import { BookOpen, ExternalLink } from 'lucide-react';
import { User } from 'firebase/auth';
import { OFFICIAL_SYLLABUS_LINKS } from '../data/syllabusData';
import heroHelixImg from '../assets/images/biotech_helix_dark_nvidia_1796653513044.jpg';
import { SyncStatus } from '../hooks/useSyllabusSync';
import { ProgressStats } from '../types/syllabus';

interface HeroBannerProps {
  stats: ProgressStats;
  user: User | null;
  syncStatus: SyncStatus;
  lastSyncedAt: string | null;
  onOpenSyncModal: () => void;
  onOpenResourceDirectory: () => void;
}

export function HeroBanner({
  stats,
  user,
  syncStatus,
  lastSyncedAt,
  onOpenSyncModal,
  onOpenResourceDirectory,
}: HeroBannerProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const syncSummary = user
    ? syncStatus === 'syncing'
      ? `Syncing progress for ${user.email ?? 'your account'}...`
      : `Cross-device sync active (${user.email ?? 'Google Account'})${lastSyncedAt ? ` · Last synced ${lastSyncedAt}` : ''}`
    : 'Saved locally in this browser · Sign in to sync progress across devices';

  return (
    <section id="top" className="pt-8 pb-6 border-b border-[#1E2822]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-6">
        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-[#0D110E] border border-[#1E2822] rounded-lg p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="text-xs sm:text-sm font-medium text-[#98A59C]">
                <span className="font-display font-bold text-[#F2F5F3]">
                  Biotech <span className="text-[#76B900]">GTX</span>
                </span>{' '}
                · Sister Nivedita University · B.Sc. Biotechnology · Semesters 1–8
              </p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#F2F5F3] leading-[1.12]">
                Biotechnology Curriculum &amp; Lab Mastery Matrix
              </h1>

              <p className="text-sm sm:text-base text-[#98A59C] leading-relaxed max-w-2xl">
                Track every core module, lab practical, textbook, and study note across all eight
                semesters. Every lecture, OpenStax chapter, LibreTexts guide, and IGNOU PDF opens
                directly in one click.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={OFFICIAL_SYLLABUS_LINKS[1].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-md bg-[#76B900] text-[#050706] hover:bg-[#8EE000] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Official Syllabus PDF</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={OFFICIAL_SYLLABUS_LINKS[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium rounded-md bg-[#131915] border border-[#2C3A31] text-[#F2F5F3] hover:border-[#76B900] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>SNU University Portal</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#76B900]" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenResourceDirectory}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium rounded-md bg-[#131915] border border-[#2C3A31] text-[#F2F5F3] hover:border-[#76B900] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 text-[#76B900]" aria-hidden="true" />
                  <span>Browse All Links</span>
                </button>
              </div>

              <div className="pt-3 border-t border-[#1A231E] flex flex-wrap items-center justify-between gap-2 text-xs text-[#98A59C]">
                <span>{syncSummary}</span>
                {!user && (
                  <button
                    type="button"
                    onClick={onOpenSyncModal}
                    className="font-semibold text-[#76B900] hover:text-[#8EE000] underline underline-offset-4 cursor-pointer"
                  >
                    Connect Google Account
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right visual panel */}
          <div className="lg:col-span-5 relative rounded-lg overflow-hidden border border-[#1E2822] bg-[#070A08] min-h-[220px]">
            {!imageFailed ? (
              <img
                src={heroHelixImg}
                alt="Green bioluminescent DNA double helix and protein structure visualization"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="w-full h-full lg:h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-6 bg-gradient-to-br from-[#0B120C] via-[#060907] to-[#0D1A08]">
                <span className="font-display text-sm font-semibold text-[#76B900]">
                  Molecular &amp; Cellular Systems
                </span>
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#050706] via-[#050706]/80 to-transparent flex items-end justify-between gap-4">
              <div>
                <p className="text-xs text-[#98A59C]">Curriculum Progress</p>
                <p className="font-mono-tabular text-lg font-semibold text-[#F2F5F3]">
                  {stats.completedItems} / {stats.totalItems} checkpoints
                </p>
              </div>
              <span className="font-mono-tabular text-2xl font-bold text-[#76B900]">
                {stats.percentage}%
              </span>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#0D110E] border border-[#1E2822] rounded-lg p-4 space-y-2">
            <p className="text-xs font-medium text-[#98A59C]">Overall Mastery</p>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#76B900]">
                {stats.percentage}%
              </span>
              <span className="font-mono-tabular text-xs text-[#98A59C]">
                {stats.completedItems}/{stats.totalItems}
              </span>
            </div>
            <div className="h-1.5 w-full bg-[#18201B] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#76B900] transition-all duration-200"
                style={{ width: `${stats.percentage}%` }}
              />
            </div>
          </div>

          <div className="bg-[#0D110E] border border-[#1E2822] rounded-lg p-4 space-y-2">
            <p className="text-xs font-medium text-[#98A59C]">Syllabus Checkpoints</p>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#F2F5F3]">
                {stats.completedUnits}
              </span>
              <span className="font-mono-tabular text-xs text-[#98A59C]">
                of {stats.totalUnits} items
              </span>
            </div>
            <div className="h-1.5 w-full bg-[#18201B] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#76B900] transition-all duration-200"
                style={{
                  width: `${
                    stats.totalUnits === 0
                      ? 0
                      : Math.round((stats.completedUnits / stats.totalUnits) * 100)
                  }%`,
                }}
              />
            </div>
          </div>

          <div className="bg-[#0D110E] border border-[#1E2822] rounded-lg p-4 space-y-2">
            <p className="text-xs font-medium text-[#98A59C]">Lab Practicals</p>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#F2F5F3]">
                {stats.completedPracticals}
              </span>
              <span className="font-mono-tabular text-xs text-[#98A59C]">
                of {stats.totalPracticals} labs
              </span>
            </div>
            <div className="h-1.5 w-full bg-[#18201B] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#76B900] transition-all duration-200"
                style={{
                  width: `${
                    stats.totalPracticals === 0
                      ? 0
                      : Math.round((stats.completedPracticals / stats.totalPracticals) * 100)
                  }%`,
                }}
              />
            </div>
          </div>

          <div className="bg-[#0D110E] border border-[#1E2822] rounded-lg p-4 space-y-2">
            <p className="text-xs font-medium text-[#98A59C]">Credits Completed</p>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#F2F5F3]">
                {stats.earnedCredits}
              </span>
              <span className="font-mono-tabular text-xs text-[#98A59C]">
                of {stats.totalCredits} Cr
              </span>
            </div>
            <div className="h-1.5 w-full bg-[#18201B] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#76B900] transition-all duration-200"
                style={{
                  width: `${
                    stats.totalCredits === 0
                      ? 0
                      : Math.round((stats.earnedCredits / stats.totalCredits) * 100)
                  }%`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
