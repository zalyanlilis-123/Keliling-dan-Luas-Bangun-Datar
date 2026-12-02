import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, LayoutGrid, RotateCcw } from 'lucide-react';
import { PageId } from '../types/mpi';
import { PAGE_SEQUENCE } from '../data/storyboard';

interface BottomNavProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onRetryPage?: () => void;
  showRetry?: boolean;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentPage,
  onNavigate,
  onRetryPage,
  showRetry = false,
}) => {
  if (currentPage === 'H01') return null;

  const idx = PAGE_SEQUENCE.indexOf(currentPage);
  const prevPage = idx > 0 ? PAGE_SEQUENCE[idx - 1] : null;
  const nextPage = idx < PAGE_SEQUENCE.length - 1 ? PAGE_SEQUENCE[idx + 1] : null;

  return (
    <nav
      aria-label="Navigasi Halaman"
      className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 no-print"
    >
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={() => onNavigate('H02')}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <LayoutGrid className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Menu (H02)</span>
        </button>

        {prevPage && (
          <button
            type="button"
            onClick={() => onNavigate(prevPage)}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Kembali ({prevPage})</span>
          </button>
        )}

        {showRetry && onRetryPage && (
          <button
            type="button"
            onClick={onRetryPage}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-medium text-amber-800 bg-amber-50 border border-amber-300 rounded-lg hover:bg-amber-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Coba Lagi</span>
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        {currentPage !== 'H16' && (
          <button
            type="button"
            onClick={() => onNavigate('H16')}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-medium text-emerald-800 bg-emerald-50 border border-emerald-300 rounded-lg hover:bg-emerald-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Selesai (H16)</span>
          </button>
        )}

        {nextPage && (
          <button
            type="button"
            onClick={() => onNavigate(nextPage)}
            className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-sky-700 rounded-lg hover:bg-sky-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Lanjut ({nextPage})</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        )}
      </div>
    </nav>
  );
};
