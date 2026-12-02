import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { PageId } from '../types/mpi';
import { PAGES_META } from '../data/storyboard';

interface TopBarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  isSpeaking: boolean;
  onToggleSpeak: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentPage,
  onNavigate,
  isSpeaking,
  onToggleSpeak,
}) => {
  const activeSection = PAGES_META[currentPage].section;

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200 no-print">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('H01')}
          className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 text-left hover:text-sky-700 transition-colors cursor-pointer"
        >
          MPI Bangun Datar
        </button>

        {/* Zone 2: Concise single-line text navigation links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => onNavigate('H02')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer ${
              currentPage === 'H02'
                ? 'text-slate-900 border-sky-700 font-semibold'
                : 'border-transparent hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Menu (H02)
          </button>
          <button
            type="button"
            onClick={() => onNavigate('H05')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer ${
              activeSection === 'materi'
                ? 'text-slate-900 border-sky-700 font-semibold'
                : 'border-transparent hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Materi
          </button>
          <button
            type="button"
            onClick={() => onNavigate('H11')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer ${
              activeSection === 'kuis'
                ? 'text-slate-900 border-sky-700 font-semibold'
                : 'border-transparent hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Kuis
          </button>
          <button
            type="button"
            onClick={() => onNavigate('H14')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer ${
              activeSection === 'penutup'
                ? 'text-slate-900 border-sky-700 font-semibold'
                : 'border-transparent hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Refleksi
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleSpeak}
            aria-pressed={isSpeaking}
            className={`inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isSpeaking
                ? 'bg-amber-700 text-white hover:bg-amber-800'
                : 'bg-sky-700 text-white hover:bg-sky-800'
            }`}
          >
            {isSpeaking ? (
              <>
                <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Hentikan Suara</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Bacakan Teks</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
