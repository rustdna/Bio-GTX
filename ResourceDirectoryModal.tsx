import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Search, X } from 'lucide-react';
import { OFFICIAL_SYLLABUS_LINKS, SYLLABUS_SEMESTERS } from '../data/syllabusData';
import { ResourceType } from '../types/syllabus';
import { flattenAllResources } from '../utils/syllabusMetrics';

interface ResourceDirectoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TYPE_FILTERS: Array<'All' | ResourceType> = [
  'All',
  'Lecture',
  'Article',
  'PDF',
  'Book',
  'Course',
  'Animation',
  'Video',
];

export function ResourceDirectoryModal({ isOpen, onClose }: ResourceDirectoryModalProps) {
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'All' | ResourceType>('All');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const allResources = useMemo(() => flattenAllResources(SYLLABUS_SEMESTERS), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allResources.filter((r) => {
      if (typeFilter !== 'All' && r.type !== typeFilter) return false;
      if (!q) return true;
      return (
        r.label.toLowerCase().includes(q) ||
        r.courseCode.toLowerCase().includes(q) ||
        r.courseTitle.toLowerCase().includes(q) ||
        r.unitTitle.toLowerCase().includes(q)
      );
    });
  }, [allResources, query, typeFilter]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resource-directory-title"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="bg-[#0D110E] border border-[#2C3A31] rounded-lg max-w-4xl w-full max-h-[85vh] flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-[#1E2822] flex items-center justify-between gap-4">
          <div>
            <h2 id="resource-directory-title" className="font-display text-lg font-bold text-[#F2F5F3]">
              Complete Syllabus Link Directory
            </h2>
            <p className="text-xs text-[#98A59C]">
              {allResources.length + OFFICIAL_SYLLABUS_LINKS.length} verified study links across Semesters 1–8
            </p>
          </div>
          <button
            type="button"
            aria-label="Close resource directory"
            onClick={onClose}
            className="p-2 text-[#98A59C] hover:text-[#F2F5F3] rounded-md cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Official Links Header Bar */}
        <div className="px-6 py-3 bg-[#090C0A] border-b border-[#1E2822] flex flex-wrap items-center gap-4">
          {OFFICIAL_SYLLABUS_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8EE000] hover:text-[#B8FF3B] underline underline-offset-4"
            >
              <span>{link.label}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          ))}
        </div>

        {/* Search & Type Filter */}
        <div className="px-6 py-4 border-b border-[#1E2822] space-y-3">
          <div className="relative">
            <label htmlFor="directory-search" className="sr-only">
              Search resource links
            </label>
            <Search
              className="w-4 h-4 text-[#6E7C73] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="directory-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by course code (MC-7), channel (Shomu's, NPTEL, LibreTexts), or topic..."
              className="w-full bg-[#050706] border border-[#1E2822] focus:border-[#76B900] focus:outline-none rounded-md pl-9 pr-4 py-2 text-sm text-[#F2F5F3] placeholder:text-[#6E7C73]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {TYPE_FILTERS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                className={`px-3 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
                  typeFilter === t
                    ? 'bg-[#76B900] text-[#050706] font-semibold'
                    : 'bg-[#131915] text-[#98A59C] hover:text-[#F2F5F3]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Link Table */}
        <div className="flex-1 overflow-y-auto divide-y divide-[#1A231E]">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#98A59C]">
              No matching resources found. Try clearing your filter.
            </div>
          ) : (
            <>
              {filtered.slice(0, 100).map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 flex items-center justify-between gap-4 hover:bg-[#131915] transition-colors group"
                >
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-sm font-medium text-[#F2F5F3] group-hover:text-[#8EE000] transition-colors truncate">
                      {item.label}
                    </p>
                    <p className="text-xs text-[#98A59C] truncate">
                      Sem {item.semester} · {item.courseCode} ({item.courseTitle}) · {item.type}
                    </p>
                  </div>
                  <ExternalLink
                    className="w-4 h-4 text-[#6E7C73] group-hover:text-[#76B900] shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ))}
              {filtered.length > 100 && (
                <div className="px-6 py-4 text-center text-xs text-[#98A59C]">
                  Showing top 100 of {filtered.length} matching links — type a topic, course code,
                  or keyword above to narrow results.
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
