import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, HelpCircle, RotateCcw } from 'lucide-react';
import { QuizAttempt, QuizState } from '../types/mpi';
import { SvgPatterns } from './SvgPatterns';

interface QuizPageProps {
  pageId: 'H11' | 'H12' | 'H13';
  quizState: QuizState;
  onRecordAttempt: (page: 'H11' | 'H12' | 'H13', attempt: QuizAttempt) => void;
  onOpenHelp: () => void;
  onNavigateQuiz: (page: 'H11' | 'H12' | 'H13') => void;
  resetSignal: number;
}

export const QuizPages: React.FC<QuizPageProps> = ({
  pageId,
  quizState,
  onRecordAttempt,
  onOpenHelp,
  onNavigateQuiz,
  resetSignal,
}) => {
  const existing = quizState[pageId];
  const [selectedChoice, setSelectedChoice] = useState<string>(existing?.answer ?? '');
  const [shortInput, setShortInput] = useState<string>(existing?.answer ?? '');
  const [showFeedback, setShowFeedback] = useState<boolean>(Boolean(existing));

  const quizItems: { id: 'H11' | 'H12' | 'H13'; label: string }[] = [
    { id: 'H11', label: 'Soal 1 · Pilihan Tunggal' },
    { id: 'H12', label: 'Soal 2 · Benar / Salah' },
    { id: 'H13', label: 'Soal 3 · Isian Singkat' },
  ];

  const renderQuizRibbon = () => (
    <div className="mb-6 bg-white border border-slate-200 rounded-xl p-2 grid grid-cols-1 sm:grid-cols-3 gap-2 shadow-xs">
      {quizItems.map((item) => {
        const attempt = quizState[item.id];
        const isCurrent = pageId === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigateQuiz(item.id)}
            className={`px-3.5 py-2.5 rounded-lg text-left transition-colors flex items-center justify-between gap-2 cursor-pointer border ${
              isCurrent
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <div className="min-w-0">
              <div className={`font-mono text-[11px] ${isCurrent ? 'text-sky-300' : 'text-slate-500'}`}>
                {item.id}
              </div>
              <div className="text-xs sm:text-sm font-semibold truncate">{item.label}</div>
            </div>
            <span className="shrink-0 text-xs font-mono">
              {attempt === null ? (
                <span className={isCurrent ? 'text-slate-300' : 'text-slate-400'}>Belum</span>
              ) : attempt.isCorrect ? (
                <span className={isCurrent ? 'text-emerald-300 font-bold' : 'text-emerald-700 font-bold'}>
                  ✓ Benar
                </span>
              ) : (
                <span className={isCurrent ? 'text-amber-300 font-bold' : 'text-amber-700 font-bold'}>
                  ! Ulang
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );

  useEffect(() => {
    const curr = quizState[pageId];
    setSelectedChoice(curr?.answer ?? '');
    setShortInput(curr?.answer ?? '');
    setShowFeedback(Boolean(curr));
  }, [pageId, resetSignal, quizState]);

  const handleRetryLocal = () => {
    setSelectedChoice('');
    setShortInput('');
    setShowFeedback(false);
  };

  /* -------------------- H11: PILIHAN TUNGGAL -------------------- */
  if (pageId === 'H11') {
    const options = [
      { id: 'A', label: 'Keliling = 13 satuan, Luas = 40 petak satuan' },
      { id: 'B', label: 'Keliling = 26 satuan, Luas = 40 petak satuan' },
      { id: 'C', label: 'Keliling = 40 satuan, Luas = 26 petak satuan' },
      { id: 'D', label: 'Keliling = 26 satuan, Luas = 13 petak satuan' },
    ];
    const correctId = 'B';
    const isCorrect = selectedChoice === correctId;

    const submitH11 = (choiceId: string) => {
      setSelectedChoice(choiceId);
      setShowFeedback(true);
      onRecordAttempt('H11', {
        answer: choiceId,
        isCorrect: choiceId === correctId,
        attempts: (existing?.attempts ?? 0) + 1,
      });
    };

    return (
      <div>
        {renderQuizRibbon()}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Visual Diagram */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-3">
          <div className="text-xs font-mono text-slate-500">Ilustrasi Papan Mading (8 × 5 Petak)</div>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex justify-center overflow-x-auto">
            <svg width="290" height="205" viewBox="-25 -22 290 205" role="img" aria-label="Papan mading persegi panjang 8 kali 5 petak satuan">
              <SvgPatterns />
              {Array.from({ length: 5 }).map((_, r) =>
                Array.from({ length: 8 }).map((__, c) => (
                  <rect
                    key={`${r}-${c}`}
                    x={c * 28}
                    y={r * 28}
                    width={28}
                    height={28}
                    fill="url(#pat-diagonal-blue)"
                    stroke="#64748b"
                    strokeWidth={1}
                  />
                ))
              )}
              <rect x={0} y={0} width={224} height={140} fill="none" stroke="#0369a1" strokeWidth={3.5} />
              <text x={112} y={-7} textAnchor="middle" className="font-mono text-xs font-bold fill-slate-900">
                panjang = 8 satuan
              </text>
              <text x={112} y={162} textAnchor="middle" className="font-mono text-xs font-semibold fill-slate-700">
                8 satuan
              </text>
              <text x={232} y={74} textAnchor="start" className="font-mono text-xs font-bold fill-slate-900">
                5
              </text>
              <text x={-8} y={74} textAnchor="end" className="font-mono text-xs font-bold fill-slate-900">
                5
              </text>
            </svg>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Petunjuk: Keliling adalah jumlah seluruh sisi luar. Luas adalah banyaknya petak satuan sama besar di dalam bangun.
          </p>
        </div>

        {/* Question & Options */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 space-y-5">
          <div className="space-y-2">
            <div className="text-xs font-mono text-sky-800 font-semibold">Soal 1 · Pilihan Tunggal</div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
              Papan mading kelas 5 SDN Gunting II berbentuk persegi panjang dengan panjang 8 petak satuan dan lebar 5 petak satuan. Berapakah keliling dan luas papan mading tersebut?
            </h3>
          </div>

          <div className="space-y-2.5" role="radiogroup" aria-label="Pilihan jawaban soal 1">
            {options.map((opt) => {
              const active = selectedChoice === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => submitH11(opt.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors flex items-center gap-3 cursor-pointer ${
                    active
                      ? 'bg-sky-50 border-sky-700 text-slate-900 font-semibold'
                      : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg font-mono text-sm font-bold flex items-center justify-center shrink-0 border ${
                      active
                        ? 'bg-sky-700 text-white border-sky-700'
                        : 'bg-slate-100 text-slate-700 border-slate-300'
                    }`}
                  >
                    {opt.id}
                  </span>
                  <span className="text-sm sm:text-base">{opt.label}</span>
                </button>
              );
            })}
          </div>

          {showFeedback && (
            <div
              role="status"
              className={`p-4 rounded-xl border space-y-3 ${
                isCorrect
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : 'bg-amber-50 border-amber-300 text-amber-950'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-sm sm:text-base">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
                    <span>Jawaban Benar!</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-5 h-5 text-amber-700 shrink-0" aria-hidden="true" />
                    <span>Belum Tepat — Coba Periksa Lagi</span>
                  </>
                )}
              </div>
              <p className="text-sm leading-relaxed">
                {isCorrect
                  ? 'Tepat sekali! Keliling = 2 × (8 + 5) = 26 satuan, dan Luas = 8 × 5 = 40 petak satuan sama besar.'
                  : 'Ingat perbedaan keliling (jumlah keempat sisi: 8 + 5 + 8 + 5) dan luas (banyak seluruh petak: 8 × 5). Kamu bisa mencoba ulang atau membuka Bantuan di H07.'}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {!isCorrect && (
                  <button
                    type="button"
                    onClick={handleRetryLocal}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-amber-900 bg-white border border-amber-300 rounded-lg hover:bg-amber-100 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Coba Lagi</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onOpenHelp}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-sky-900 bg-white border border-sky-300 rounded-lg hover:bg-sky-50 cursor-pointer"
                >
                  <HelpCircle className="w-4 h-4" />
                  <span>Bantuan (Buka H07)</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      </div>
    );
  }

  /* -------------------- H12: BENAR ATAU SALAH -------------------- */
  if (pageId === 'H12') {
    const correctAnswer = 'SALAH';
    const isCorrect = selectedChoice === correctAnswer;

    const submitH12 = (choice: 'BENAR' | 'SALAH') => {
      setSelectedChoice(choice);
      setShowFeedback(true);
      onRecordAttempt('H12', {
        answer: choice,
        isCorrect: choice === correctAnswer,
        attempts: (existing?.attempts ?? 0) + 1,
      });
    };

    return (
      <div>
        {renderQuizRibbon()}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
          <div className="text-xs font-mono text-slate-500">Pembanding Dua Bangun (Sama-Sama 12 Petak)</div>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-4 flex flex-col items-center">
            <svg width="240" height="105" viewBox="-10 -15 240 105" role="img" aria-label="Bangun A 4 kali 3 petak">
              <SvgPatterns />
              {Array.from({ length: 3 }).map((_, r) =>
                Array.from({ length: 4 }).map((__, c) => (
                  <rect key={`a-${r}-${c}`} x={c * 24} y={r * 24} width={24} height={24} fill="url(#pat-diagonal-blue)" stroke="#475569" strokeWidth={1} />
                ))
              )}
              <rect x={0} y={0} width={96} height={72} fill="none" stroke="#0369a1" strokeWidth={3} />
              <text x={115} y={32} className="font-mono text-xs font-bold fill-slate-900">Bangun A (4×3)</text>
              <text x={115} y={50} className="font-mono text-xs fill-slate-700">Luas = 12 petak</text>
            </svg>

            <svg width="240" height="80" viewBox="-10 -10 240 80" role="img" aria-label="Bangun B 6 kali 2 petak">
              <SvgPatterns />
              {Array.from({ length: 2 }).map((_, r) =>
                Array.from({ length: 6 }).map((__, c) => (
                  <rect key={`b-${r}-${c}`} x={c * 24} y={r * 24} width={24} height={24} fill="url(#pat-dots-emerald)" stroke="#475569" strokeWidth={1} />
                ))
              )}
              <rect x={0} y={0} width={144} height={48} fill="none" stroke="#047857" strokeWidth={3} />
              <text x={156} y={20} className="font-mono text-xs font-bold fill-slate-900">Bangun B (6×2)</text>
              <text x={156} y={38} className="font-mono text-xs fill-slate-700">Luas = 12 petak</text>
            </svg>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 space-y-5">
          <div className="space-y-2">
            <div className="text-xs font-mono text-sky-800 font-semibold">Soal 2 · Benar atau Salah</div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
              “Dua bangun datar yang dibentuk dari jumlah petak satuan sama besar selalu memiliki luas yang sama, dan kelilingnya juga pasti selalu sama.”
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(['BENAR', 'SALAH'] as const).map((choice) => {
              const active = selectedChoice === choice;
              return (
                <button
                  key={choice}
                  type="button"
                  onClick={() => submitH12(choice)}
                  className={`p-4 min-h-[56px] rounded-xl border font-bold text-base transition-colors cursor-pointer ${
                    active
                      ? 'bg-sky-700 text-white border-sky-700'
                      : 'bg-white text-slate-900 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {choice === 'BENAR' ? 'Benar' : 'Salah'}
                </button>
              );
            })}
          </div>

          {showFeedback && (
            <div
              role="status"
              className={`p-4 rounded-xl border space-y-3 ${
                isCorrect
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : 'bg-amber-50 border-amber-300 text-amber-950'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-sm sm:text-base">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
                    <span>Benar — Pernyataan tersebut memang SALAH!</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-5 h-5 text-amber-700 shrink-0" aria-hidden="true" />
                    <span>Belum Tepat — Perhatikan Keliling Kedua Bangun</span>
                  </>
                )}
              </div>
              <p className="text-sm leading-relaxed">
                {isCorrect
                  ? 'Tepat! Bangun A (4×3) dan Bangun B (6×2) sama-sama berluas 12 petak satuan, tetapi keliling Bangun A adalah 14 satuan sedangkan keliling Bangun B adalah 16 satuan.'
                  : 'Coba hitung sisi terluar Bangun A (4+3+4+3 = 14) dan Bangun B (6+2+6+2 = 16). Luasnya sama, tetapi kelilingnya berbeda! Buka Bantuan H07 untuk meninjau kesetaraan bangun.'}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {!isCorrect && (
                  <button
                    type="button"
                    onClick={handleRetryLocal}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-amber-900 bg-white border border-amber-300 rounded-lg hover:bg-amber-100 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Coba Lagi</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onOpenHelp}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-sky-900 bg-white border border-sky-300 rounded-lg hover:bg-sky-50 cursor-pointer"
                >
                  <HelpCircle className="w-4 h-4" />
                  <span>Bantuan (Buka H07)</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      </div>
    );
  }

  /* -------------------- H13: ISIAN SINGKAT -------------------- */
  const normalizeNumeric = (val: string) => {
    const cleaned = val.toLowerCase().replace(/m2|m²|meter persegi|cm2|cm²/g, '').trim();
    return cleaned;
  };

  const isCorrectH13 = normalizeNumeric(shortInput) === '49';

  const submitH13 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shortInput.trim()) return;
    const ok = normalizeNumeric(shortInput) === '49';
    setShowFeedback(true);
    onRecordAttempt('H13', {
      answer: shortInput.trim(),
      isCorrect: ok,
      attempts: (existing?.attempts ?? 0) + 1,
    });
  };

  return (
    <div>
      {renderQuizRibbon()}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-3">
        <div className="text-xs font-mono text-slate-500">Ilustrasi Taman Persegi (sisi = 7 m)</div>
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex justify-center">
          <svg width="230" height="225" viewBox="-20 -20 230 225" role="img" aria-label="Taman persegi dengan panjang sisi 7 meter">
            <SvgPatterns />
            {Array.from({ length: 7 }).map((_, r) =>
              Array.from({ length: 7 }).map((__, c) => (
                <rect
                  key={`${r}-${c}`}
                  x={c * 24}
                  y={r * 24}
                  width={24}
                  height={24}
                  fill="url(#pat-dots-emerald)"
                  stroke="#64748b"
                  strokeWidth={0.9}
                />
              ))
            )}
            <rect x={0} y={0} width={168} height={168} fill="none" stroke="#047857" strokeWidth={3.5} />
            <text x={84} y={-6} textAnchor="middle" className="font-mono text-xs font-bold fill-slate-900">
              sisi = 7 m
            </text>
            <text x={176} y={88} textAnchor="start" className="font-mono text-xs font-bold fill-slate-900">
              7 m
            </text>
          </svg>
        </div>
      </div>

      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 space-y-5">
        <div className="space-y-2">
          <div className="text-xs font-mono text-sky-800 font-semibold">Soal 3 · Isian Singkat</div>
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
            Sebuah taman berbentuk persegi memiliki panjang sisi 7 meter. Berapakah luas taman tersebut (dalam m²)?
          </h3>
        </div>

        <form onSubmit={submitH13} className="space-y-3">
          <label htmlFor="h13-input" className="block text-sm font-medium text-slate-700">
            Tuliskan jawaban angka (contoh: 49)
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <input
              id="h13-input"
              type="text"
              inputMode="numeric"
              value={shortInput}
              onChange={(e) => {
                setShortInput(e.target.value);
                setShowFeedback(false);
              }}
              placeholder="Ketik angka..."
              className="w-44 px-4 py-3 text-lg font-mono font-bold bg-white border border-slate-300 rounded-lg tabular-nums"
            />
            <span className="font-mono text-base font-semibold text-slate-700">m²</span>
            <button
              type="submit"
              className="px-5 py-3 min-h-[48px] text-sm font-semibold text-white bg-sky-700 rounded-lg hover:bg-sky-800 transition-colors cursor-pointer"
            >
              Periksa Jawaban
            </button>
          </div>
        </form>

        {showFeedback && (
          <div
            role="status"
            className={`p-4 rounded-xl border space-y-3 ${
              isCorrectH13
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-amber-50 border-amber-300 text-amber-950'
            }`}
          >
            <div className="flex items-center gap-2 font-bold text-sm sm:text-base">
              {isCorrectH13 ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
                  <span>Jawaban Benar! Luas taman = 49 m²</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-5 h-5 text-amber-700 shrink-0" aria-hidden="true" />
                  <span>Belum Tepat — Periksa Rumus Luas Persegi</span>
                </>
              )}
            </div>
            <p className="text-sm leading-relaxed">
              {isCorrectH13
                ? 'Hebat! Luas persegi = sisi × sisi = 7 m × 7 m = 49 m².'
                : 'Ingat, luas persegi adalah banyaknya seluruh petak satuan di dalamnya (sisi × sisi), bukan kelilingnya (4 × sisi). Coba hitung kembali 7 × 7!'}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {!isCorrectH13 && (
                <button
                  type="button"
                  onClick={handleRetryLocal}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-amber-900 bg-white border border-amber-300 rounded-lg hover:bg-amber-100 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Coba Lagi</span>
                </button>
              )}
              <button
                type="button"
                onClick={onOpenHelp}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-sky-900 bg-white border border-sky-300 rounded-lg hover:bg-sky-50 cursor-pointer"
              >
                <HelpCircle className="w-4 h-4" />
                <span>Bantuan (Buka H07)</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
    </div>
  );
};
