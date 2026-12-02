import React, { useCallback, useEffect, useState } from 'react';
import { Monitor, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import {
  H09DesignState,
  PageId,
  QuizAttempt,
  QuizState,
  ReflectionState,
} from './types/mpi';
import { MPI_IDENTITY, PAGES_META, PAGE_SEQUENCE } from './data/storyboard';
import { TopBar } from './components/TopBar';
import { BottomNav } from './components/BottomNav';
import {
  H05Pemantik,
  H06MaknaKonsep,
  H07BDemonstrasi,
  H07Kesetaraan,
  H08BukanContoh,
  H09Penerapan,
} from './components/ShapeManipulatives';
import { QuizPages } from './components/QuizPages';
import {
  H01Cover,
  H02Menu,
  H03Panduan,
  H04Tujuan,
  H10Rangkuman,
  H14Refleksi,
  H15Referensi,
  H16Selesai,
} from './components/MetaPages';

const INITIAL_H09: H09DesignState = {
  selectedCells: [0, 1, 2, 6, 7, 8, 12, 13, 14, 18, 19, 20],
  partitionMode: 'half',
  explanation: '',
  studentName: '',
};

const INITIAL_QUIZ: QuizState = {
  H11: null,
  H12: null,
  H13: null,
};

const INITIAL_REFLECTION: ReflectionState = {
  confidence: '',
  note: '',
  oralShared: false,
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('H01');
  const [visitedPages, setVisitedPages] = useState<Set<PageId>>(() => new Set(['H01']));
  const [quizState, setQuizState] = useState<QuizState>(INITIAL_QUIZ);
  const [lastQuizPage, setLastQuizPage] = useState<'H11' | 'H12' | 'H13' | null>(null);
  const [h09Design, setH09Design] = useState<H09DesignState>(INITIAL_H09);
  const [reflection, setReflection] = useState<ReflectionState>(INITIAL_REFLECTION);
  const [projectorMode, setProjectorMode] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [resetKey, setResetKey] = useState<number>(0);

  const stopSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  useEffect(() => {
    return () => stopSpeech();
  }, [stopSpeech]);

  const navigateTo = useCallback(
    (page: PageId) => {
      stopSpeech();
      setCurrentPage(page);
      setVisitedPages((prev) => {
        const next = new Set(prev);
        next.add(page);
        return next;
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [stopSpeech]
  );

  const handleToggleSpeak = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(PAGES_META[currentPage].readAloudText);
    utterance.lang = 'id-ID';
    utterance.rate = 0.96;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }, [currentPage, isSpeaking, stopSpeech]);

  const handleRetryActivePage = useCallback(() => {
    if (currentPage === 'H09') {
      setH09Design((prev) => ({ ...INITIAL_H09, studentName: prev.studentName }));
    } else if (currentPage === 'H11' || currentPage === 'H12' || currentPage === 'H13') {
      setQuizState((prev) => ({ ...prev, [currentPage]: null }));
    }
    setResetKey((k) => k + 1);
  }, [currentPage]);

  const handleRecordQuiz = (page: 'H11' | 'H12' | 'H13', attempt: QuizAttempt) => {
    setQuizState((prev) => ({ ...prev, [page]: attempt }));
  };

  const handleOpenQuizHelp = (fromQuiz: 'H11' | 'H12' | 'H13') => {
    setLastQuizPage(fromQuiz);
    navigateTo('H07');
  };

  const handleRestartAll = () => {
    stopSpeech();
    setQuizState(INITIAL_QUIZ);
    setLastQuizPage(null);
    setH09Design(INITIAL_H09);
    setReflection(INITIAL_REFLECTION);
    setVisitedPages(new Set(['H01']));
    setResetKey((k) => k + 1);
    navigateTo('H01');
  };

  const pageMeta = PAGES_META[currentPage];
  const pageIdx = PAGE_SEQUENCE.indexOf(currentPage);
  const progressPct = Math.round(((pageIdx + 1) / PAGE_SEQUENCE.length) * 100);
  const showRetry = ['H05', 'H06', 'H07', 'H07B', 'H08', 'H09', 'H11', 'H12', 'H13'].includes(
    currentPage
  );

  return (
    <div
      className={`min-h-screen flex flex-col bg-drafting-grid text-slate-900 ${
        projectorMode ? 'text-[17px] sm:text-[18px]' : ''
      }`}
    >
      <TopBar
        currentPage={currentPage}
        onNavigate={navigateTo}
        isSpeaking={isSpeaking}
        onToggleSpeak={handleToggleSpeak}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {currentPage !== 'H01' && (
          <div className="mb-6 space-y-3 bg-white/90 backdrop-blur-xs border border-slate-200 rounded-xl p-4 sm:p-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600">
                <span className="font-mono font-bold text-sky-800">{pageMeta.code}</span>
                <span aria-hidden="true">·</span>
                <span>{pageMeta.sectionLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  Halaman {pageIdx + 1} dari {PAGE_SEQUENCE.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setProjectorMode((p) => !p)}
                aria-pressed={projectorMode}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors no-print cursor-pointer ${
                  projectorMode
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{projectorMode ? 'Mode Proyeksi: Aktif' : 'Mode Proyeksi Kelas'}</span>
              </button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                {pageMeta.title}
              </h1>
              {currentPage === 'H07' && lastQuizPage && (
                <button
                  type="button"
                  onClick={() => navigateTo(lastQuizPage)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-emerald-900 bg-emerald-50 border border-emerald-300 rounded-lg hover:bg-emerald-100 shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Kembali ke Soal {lastQuizPage}</span>
                </button>
              )}
            </div>

            <div
              className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden no-print"
              role="progressbar"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Kemajuan halaman pembelajaran"
            >
              <div
                className="h-full bg-sky-700 transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        >
          {currentPage === 'H01' && (
            <H01Cover
              onStart={() => navigateTo('H02')}
              onDirectMaterials={() => navigateTo('H05')}
            />
          )}
          {currentPage === 'H02' && (
            <H02Menu
              visitedPages={visitedPages}
              lastQuizPage={lastQuizPage}
              onNavigate={navigateTo}
            />
          )}
          {currentPage === 'H03' && <H03Panduan />}
          {currentPage === 'H04' && <H04Tujuan />}
          {currentPage === 'H05' && <H05Pemantik resetKey={resetKey} />}
          {currentPage === 'H06' && <H06MaknaKonsep resetKey={resetKey} />}
          {currentPage === 'H07' && <H07Kesetaraan resetKey={resetKey} />}
          {currentPage === 'H07B' && <H07BDemonstrasi resetKey={resetKey} />}
          {currentPage === 'H08' && <H08BukanContoh resetKey={resetKey} />}
          {currentPage === 'H09' && (
            <H09Penerapan design={h09Design} onChange={setH09Design} />
          )}
          {currentPage === 'H10' && <H10Rangkuman />}
          {(currentPage === 'H11' || currentPage === 'H12' || currentPage === 'H13') && (
            <QuizPages
              pageId={currentPage}
              quizState={quizState}
              onRecordAttempt={handleRecordQuiz}
              onOpenHelp={() => handleOpenQuizHelp(currentPage)}
              onNavigateQuiz={(p) => navigateTo(p)}
              resetSignal={resetKey}
            />
          )}
          {currentPage === 'H14' && (
            <H14Refleksi reflection={reflection} onChange={setReflection} />
          )}
          {currentPage === 'H15' && <H15Referensi />}
          {currentPage === 'H16' && (
            <H16Selesai
              quizState={quizState}
              design={h09Design}
              reflection={reflection}
              visitedPages={visitedPages}
              onRestartAll={handleRestartAll}
              onNavigate={navigateTo}
            />
          )}
        </motion.div>

        <BottomNav
          currentPage={currentPage}
          onNavigate={navigateTo}
          onRetryPage={handleRetryActivePage}
          showRetry={showRetry}
        />
      </main>

      <footer className="border-t border-slate-200 bg-white py-4 px-4 sm:px-6 text-xs text-slate-500 no-print">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>
            {MPI_IDENTITY.judul} · {MPI_IDENTITY.faseKelas}
          </span>
          <span>
            {MPI_IDENTITY.penulis} · {MPI_IDENTITY.instansi}
          </span>
        </div>
      </footer>
    </div>
  );
}
