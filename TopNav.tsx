import { Cloud, CloudOff, RefreshCw } from 'lucide-react';
import { User } from 'firebase/auth';
import { OFFICIAL_SYLLABUS_LINKS } from '../data/syllabusData';
import { SyncStatus } from '../hooks/useSyllabusSync';

interface TopNavProps {
  user: User | null;
  syncStatus: SyncStatus;
  onOpenSyncModal: () => void;
  onOpenResourceDirectory: () => void;
  onJumpToPracticals: () => void;
}

export function TopNav({
  user,
  syncStatus,
  onOpenSyncModal,
  onOpenResourceDirectory,
  onJumpToPracticals,
}: TopNavProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#050706]/95 backdrop-blur-sm border-b border-[#1E2822]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line wordmark */}
        <a
          href="#top"
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#F2F5F3] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#76B900] rounded"
        >
          Biotech <span className="text-[#76B900]">GTX</span>
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#98A59C]"
        >
          <a
            href="#curriculum"
            className="hover:text-[#F2F5F3] hover:underline underline-offset-8 decoration-[#76B900] transition-colors whitespace-nowrap shrink-0"
          >
            Curriculum
          </a>
          <button
            type="button"
            onClick={onJumpToPracticals}
            className="hover:text-[#F2F5F3] hover:underline underline-offset-8 decoration-[#76B900] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Practicals
          </button>
          <button
            type="button"
            onClick={onOpenResourceDirectory}
            className="hover:text-[#F2F5F3] hover:underline underline-offset-8 decoration-[#76B900] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Resource Index
          </button>
          <a
            href={OFFICIAL_SYLLABUS_LINKS[1].url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F2F5F3] hover:underline underline-offset-8 decoration-[#76B900] transition-colors whitespace-nowrap shrink-0"
          >
            Official PDF
          </a>
        </nav>

        {/* Zone 3: 1 primary action button */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenSyncModal}
            aria-label={user ? `Cloud sync account: ${user.email || 'Connected'}` : 'Sign in for cloud sync'}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-md bg-[#76B900] text-[#050706] hover:bg-[#8EE000] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8EE000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050706]"
          >
            {syncStatus === 'syncing' ? (
              <RefreshCw className="w-4 h-4 animate-spin" aria-hidden="true" />
            ) : user ? (
              <Cloud className="w-4 h-4" aria-hidden="true" />
            ) : (
              <CloudOff className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{user ? 'Cloud Synced' : 'Sync Devices'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
