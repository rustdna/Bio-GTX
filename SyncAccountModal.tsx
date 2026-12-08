import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { Cloud, Download, LogOut, RotateCcw, Upload, X } from 'lucide-react';
import { User } from 'firebase/auth';
import { SyncStatus } from '../hooks/useSyllabusSync';
import { UnitNoteRecord, UserProgressState } from '../types/syllabus';

interface SyncAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  syncStatus: SyncStatus;
  authError: string | null;
  lastSyncedAt: string | null;
  progress: UserProgressState;
  notes: Record<string, UnitNoteRecord>;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onImportBackup: (json: string) => { ok: boolean; error?: string };
  onResetProgress: () => void;
}

export function SyncAccountModal({
  isOpen,
  onClose,
  user,
  syncStatus,
  authError,
  lastSyncedAt,
  progress,
  notes,
  onSignIn,
  onSignOut,
  onImportBackup,
  onResetProgress,
}: SyncAccountModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleExport = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      program: 'SNU B.Sc. Biotechnology',
      progress,
      notes,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `snu-biotech-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setFeedback('Progress backup downloaded.');
  };

  const handleFileImport = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const result = onImportBackup(text);
      setFeedback(result.ok ? 'Backup restored successfully.' : result.error || 'Import failed.');
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="sync-modal-title"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="bg-[#0D110E] border border-[#2C3A31] rounded-lg max-w-lg w-full overflow-hidden">
        <div className="px-6 py-4 border-b border-[#1E2822] flex items-center justify-between gap-4">
          <h2 id="sync-modal-title" className="font-display text-lg font-bold text-[#F2F5F3]">
            Cross-Device Cloud Sync &amp; Backup
          </h2>
          <button
            type="button"
            aria-label="Close sync dialog"
            onClick={onClose}
            className="p-2 text-[#98A59C] hover:text-[#F2F5F3] rounded-md cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Firebase Auth Section */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[#F2F5F3]">
              Google Account Synchronization
            </h3>

            {user ? (
              <div className="p-4 bg-[#090C0A] border border-[#1E2822] rounded-md space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-0.5 min-w-0">
                    <p className="text-sm font-semibold text-[#F2F5F3] truncate">
                      {user.displayName || 'Connected Student'}
                    </p>
                    <p className="text-xs text-[#98A59C] truncate">{user.email}</p>
                    <p className="text-xs text-[#76B900]">
                      {syncStatus === 'syncing'
                        ? 'Synchronizing changes...'
                        : `Real-time Firestore sync active${lastSyncedAt ? ` · ${lastSyncedAt}` : ''}`}
                    </p>
                  </div>
                  <Cloud className="w-5 h-5 text-[#76B900] shrink-0" aria-hidden="true" />
                </div>

                <button
                  type="button"
                  onClick={() => void onSignOut()}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-md bg-[#131915] border border-[#2C3A31] text-[#F2F5F3] hover:border-[#76B900] transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <div className="p-4 bg-[#090C0A] border border-[#1E2822] rounded-md space-y-3">
                <p className="text-xs sm:text-sm text-[#98A59C] leading-relaxed">
                  Your checklist progress and study notes are currently saved in this browser. Sign
                  in with Google to securely sync and merge your progress across your phone,
                  tablet, and laptop.
                </p>
                <button
                  type="button"
                  onClick={() => void onSignIn()}
                  className="w-full py-2.5 px-4 text-sm font-semibold rounded-md bg-[#76B900] text-[#050706] hover:bg-[#8EE000] transition-colors cursor-pointer"
                >
                  Sign in with Google to Sync
                </button>
              </div>
            )}

            {authError && (
              <p className="text-xs text-rose-400" role="alert">
                {authError}
              </p>
            )}
          </div>

          {/* Portable JSON Backup */}
          <div className="pt-4 border-t border-[#1E2822] space-y-3">
            <h3 className="text-sm font-semibold text-[#F2F5F3]">Portable JSON Backup</h3>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-md bg-[#131915] border border-[#2C3A31] text-[#F2F5F3] hover:border-[#76B900] transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#76B900]" aria-hidden="true" />
                <span>Download Backup</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-md bg-[#131915] border border-[#2C3A31] text-[#F2F5F3] hover:border-[#76B900] transition-colors cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 text-[#76B900]" aria-hidden="true" />
                <span>Restore Backup</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                onChange={handleFileImport}
                className="hidden"
              />
            </div>

            {feedback && <p className="text-xs text-[#76B900]">{feedback}</p>}
          </div>

          {/* Reset Section */}
          <div className="pt-4 border-t border-[#1E2822] flex items-center justify-between gap-3">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#98A59C] hover:text-rose-400 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset All Checkboxes</span>
              </button>
            ) : (
              <div className="flex items-center gap-3 w-full justify-between">
                <span className="text-xs text-rose-400">Clear all checked units and practicals?</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-2.5 py-1 text-xs text-[#98A59C] hover:text-[#F2F5F3] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onResetProgress();
                      setConfirmReset(false);
                      setFeedback('Checklist progress cleared.');
                    }}
                    className="px-3 py-1 text-xs font-semibold rounded bg-rose-600 text-white hover:bg-rose-500 cursor-pointer"
                  >
                    Confirm Reset
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
