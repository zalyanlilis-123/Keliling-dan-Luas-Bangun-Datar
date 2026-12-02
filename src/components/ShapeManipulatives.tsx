import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Square,
  Triangle,
} from 'lucide-react';
import { H09DesignState } from '../types/mpi';
import { SvgPatterns } from './SvgPatterns';

const SCHOOL_GARDEN_IMG = '/src/assets/images/school_garden_grid_1796193780953.jpg';

/* -------------------------------------------------------------------------- */
/* H05: PEMANTIK — Taman A (4x3) vs Taman B (6x2) + Ilustrasi Sekolah         */
/* -------------------------------------------------------------------------- */
export const H05Pemantik: React.FC<{ resetKey: number }> = ({ resetKey }) => {
  const [inspectMode, setInspectMode] = useState<'none' | 'keliling' | 'luas'>('none');
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setInspectMode('none');
  }, [resetKey]);

  const cellSize = 36;

  const renderGarden = (
    title: string,
    cols: number,
    rows: number,
    patternId: string,
    strokeColor: string
  ) => {
    const w = cols * cellSize;
    const h = rows * cellSize;
    const perimeter = 2 * (cols + rows);
    const area = cols * rows;

    return (
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4 shadow-xs">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-lg font-bold text-slate-900">{title}</h3>
          <span className="font-mono text-xs text-slate-600 tabular-nums">
            {cols} × {rows} petak
          </span>
        </div>

        <div className="flex items-center justify-center py-4 bg-slate-50 rounded-xl border border-slate-200 min-h-[195px]">
          <svg
            width={w + 56}
            height={h + 56}
            viewBox={`-28 -28 ${w + 56} ${h + 56}`}
            role="img"
            aria-label={`${title} berukuran ${cols} kali ${rows} petak satuan`}
          >
            <SvgPatterns />
            {Array.from({ length: rows }).map((_, r) =>
              Array.from({ length: cols }).map((__, c) => (
                <rect
                  key={`${r}-${c}`}
                  x={c * cellSize}
                  y={r * cellSize}
                  width={cellSize}
                  height={cellSize}
                  fill={inspectMode === 'luas' ? `url(#${patternId})` : '#ffffff'}
                  stroke="#94a3b8"
                  strokeWidth={1.2}
                />
              ))
            )}

            {inspectMode === 'luas' &&
              Array.from({ length: rows }).map((_, r) =>
                Array.from({ length: cols }).map((__, c) => (
                  <text
                    key={`t-${r}-${c}`}
                    x={c * cellSize + cellSize / 2}
                    y={r * cellSize + cellSize / 2 + 4}
                    textAnchor="middle"
                    className="font-mono text-[11px] font-bold fill-slate-900"
                  >
                    {r * cols + c + 1}
                  </text>
                ))
              )}

            {/* Outer perimeter highlight */}
            <rect
              x={0}
              y={0}
              width={w}
              height={h}
              fill="none"
              stroke={inspectMode === 'keliling' ? strokeColor : '#334155'}
              strokeWidth={inspectMode === 'keliling' ? 5 : 2.2}
              strokeDasharray={inspectMode === 'keliling' ? '8 4' : undefined}
            />

            {/* Perimeter tick dots at corners & segments when inspecting perimeter */}
            {inspectMode === 'keliling' &&
              Array.from({ length: cols + 1 }).map((_, i) => (
                <React.Fragment key={`tick-x-${i}`}>
                  <circle cx={i * cellSize} cy={0} r={3.2} fill={strokeColor} />
                  <circle cx={i * cellSize} cy={h} r={3.2} fill={strokeColor} />
                </React.Fragment>
              ))}

            <text
              x={w / 2}
              y={-10}
              textAnchor="middle"
              className="font-mono text-xs font-bold fill-slate-800"
            >
              {cols} satuan
            </text>
            <text
              x={w + 10}
              y={h / 2 + 4}
              textAnchor="start"
              className="font-mono text-xs font-bold fill-slate-800"
            >
              {rows}
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100">
          <div className="p-3 rounded-lg bg-sky-50 border border-sky-200">
            <div className="text-xs text-sky-900">Panjang Pagar (Keliling)</div>
            <div className="font-mono text-lg font-bold text-sky-950 tabular-nums mt-0.5">
              {inspectMode === 'keliling' ? `${perimeter} satuan` : '—'}
            </div>
          </div>
          <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
            <div className="text-xs text-emerald-900">Banyak Ubin (Luas)</div>
            <div className="font-mono text-lg font-bold text-emerald-950 tabular-nums mt-0.5">
              {inspectMode === 'luas' ? `${area} petak` : '—'}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Context Card with Generated School Courtyard Illustration */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-5 relative bg-slate-100 min-h-[190px]">
          {!imgFailed ? (
            <img
              src={SCHOOL_GARDEN_IMG}
              alt="Ilustrasi halaman sekolah dengan dua petak taman berpagar kayu dan ubin persegi sama besar"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover lg:h-full"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-6 text-slate-500 text-sm">
              Ilustrasi Taman Sekolah Berpetak
            </div>
          )}
        </div>
        <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="font-mono text-xs font-bold text-sky-800">Situasi Kontekstual Sekolah</div>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              SDN Gunting II Sukorejo membuat dua petak taman kelas menggunakan ubin persegi satuan yang{' '}
              <strong className="text-slate-900">sama ukurannya</strong>. Mengapa jumlah ubin keduanya sama, tetapi panjang pagar di tepinya berbeda?
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setInspectMode('keliling')}
              className={`px-4 py-2.5 min-h-[44px] text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                inspectMode === 'keliling'
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
              }`}
            >
              Hitung Keliling (Tepi)
            </button>
            <button
              type="button"
              onClick={() => setInspectMode('luas')}
              className={`px-4 py-2.5 min-h-[44px] text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                inspectMode === 'luas'
                  ? 'bg-emerald-700 text-white border-emerald-700'
                  : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
              }`}
            >
              Hitung Luas (Isi Petak)
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {renderGarden('Taman A', 4, 3, 'pat-diagonal-blue', '#0369a1')}
        {renderGarden('Taman B', 6, 2, 'pat-dots-emerald', '#047857')}
      </div>

      {inspectMode !== 'none' && (
        <div
          role="status"
          className="bg-slate-900 text-slate-50 rounded-xl p-5 flex items-start gap-3"
        >
          <Eye className="w-5 h-5 text-sky-300 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-sm sm:text-base leading-relaxed">
            {inspectMode === 'keliling' ? (
              <>
                <strong>Pengamatan Keliling:</strong> Taman A memiliki keliling{' '}
                <span className="font-mono font-bold">4 + 3 + 4 + 3 = 14</span> satuan, sedangkan Taman B memiliki keliling{' '}
                <span className="font-mono font-bold">6 + 2 + 6 + 2 = 16</span> satuan. Bentuk yang lebih memanjang memiliki sisi tepi luar lebih panjang.
              </>
            ) : (
              <>
                <strong>Pengamatan Luas:</strong> Kedua taman tepat tertutup oleh{' '}
                <span className="font-mono font-bold">12</span> petak satuan sama besar (
                <span className="font-mono">4 × 3 = 12</span> dan <span className="font-mono">6 × 2 = 12</span>). Karena ukuran petak satuannya sama, luas kedua taman bernilai sama.
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* H06: MAKNA KELILING, LUAS & ANIMASI PELACAK TEPI                           */
/* -------------------------------------------------------------------------- */
export const H06MaknaKonsep: React.FC<{ resetKey: number }> = ({ resetKey }) => {
  const [shape, setShape] = useState<'persegi' | 'persegipanjang' | 'segitiga'>('persegipanjang');
  const [length, setLength] = useState<number>(6);
  const [width, setWidth] = useState<number>(4);
  const [showOverlayHalf, setShowOverlayHalf] = useState<boolean>(false);
  const [walkEdge, setWalkEdge] = useState<number | null>(null);

  useEffect(() => {
    setShape('persegipanjang');
    setLength(6);
    setWidth(4);
    setShowOverlayHalf(false);
    setWalkEdge(null);
  }, [resetKey]);

  const effectiveWidth = shape === 'persegi' ? length : width;
  const cell = 38;
  const svgW = length * cell;
  const svgH = effectiveWidth * cell;

  // Perimeter tracer animation across vertices (0 -> 1 -> 2 -> 3/0)
  useEffect(() => {
    if (walkEdge === null) return;
    const maxStep = shape === 'segitiga' ? 3 : 4;
    const timer = window.setTimeout(() => {
      if (walkEdge >= maxStep) {
        setWalkEdge(null);
      } else {
        setWalkEdge(walkEdge + 1);
      }
    }, 900);
    return () => window.clearTimeout(timer);
  }, [walkEdge, shape]);

  const hypotenuse = Math.sqrt(length * length + effectiveWidth * effectiveWidth);
  const perimeter =
    shape === 'persegi'
      ? 4 * length
      : shape === 'persegipanjang'
      ? 2 * (length + effectiveWidth)
      : Number((length + effectiveWidth + hypotenuse).toFixed(1));

  const area =
    shape === 'segitiga' ? (length * effectiveWidth) / 2 : length * effectiveWidth;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Drafting Board Interactive Stage */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col gap-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            Papan Petak Satuan Sama Besar (1 cm × 1 cm)
          </h3>
          <button
            type="button"
            onClick={() => setWalkEdge(1)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-sky-900 bg-sky-50 border border-sky-300 rounded-lg hover:bg-sky-100 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{walkEdge !== null ? `Menelusuri Sisi ${walkEdge}...` : 'Telusuri Keliling'}</span>
          </button>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex items-center justify-center min-h-[310px] overflow-x-auto">
          <svg
            width={svgW + 96}
            height={svgH + 84}
            viewBox={`-44 -36 ${svgW + 96} ${svgH + 84}`}
            role="img"
            aria-label={`Model ${shape} dengan ukuran ${length} cm kali ${effectiveWidth} cm`}
          >
            <SvgPatterns />

            {/* Ruler tick numbers along top edge */}
            {Array.from({ length: length + 1 }).map((_, c) => (
              <g key={`rx-${c}`}>
                <line x1={c * cell} y1={-6} x2={c * cell} y2={0} stroke="#64748b" strokeWidth={1.2} />
                <text x={c * cell} y={-10} textAnchor="middle" className="font-mono text-[10px] fill-slate-500">
                  {c}
                </text>
              </g>
            ))}

            {/* Ruler tick numbers along left edge */}
            {Array.from({ length: effectiveWidth + 1 }).map((_, r) => (
              <g key={`ry-${r}`}>
                <line x1={-6} y1={r * cell} x2={0} y2={r * cell} stroke="#64748b" strokeWidth={1.2} />
                <text x={-10} y={r * cell + 3} textAnchor="end" className="font-mono text-[10px] fill-slate-500">
                  {r}
                </text>
              </g>
            ))}

            {/* Background unit grid */}
            {Array.from({ length: effectiveWidth }).map((_, r) =>
              Array.from({ length: length }).map((__, c) => (
                <rect
                  key={`bg-${r}-${c}`}
                  x={c * cell}
                  y={r * cell}
                  width={cell}
                  height={cell}
                  fill={
                    shape === 'segitiga'
                      ? showOverlayHalf
                        ? 'url(#pat-empty-slate)'
                        : '#ffffff'
                      : 'url(#pat-diagonal-blue)'
                  }
                  stroke="#94a3b8"
                  strokeWidth={1}
                />
              ))
            )}

            {/* Triangle fill & half-rectangle context */}
            {shape === 'segitiga' && (
              <>
                {showOverlayHalf && (
                  <polygon
                    points={`0,0 ${svgW},0 ${svgW},${svgH}`}
                    fill="url(#pat-dots-emerald)"
                    stroke="#047857"
                    strokeWidth={2}
                    strokeDasharray="6 4"
                  />
                )}
                <polygon
                  points={`0,0 0,${svgH} ${svgW},${svgH}`}
                  fill="url(#pat-diagonal-blue)"
                  stroke="#0369a1"
                  strokeWidth={3.5}
                />
                {walkEdge === 1 && (
                  <line x1={0} y1={0} x2={0} y2={svgH} stroke="#d97706" strokeWidth={6} strokeLinecap="round" />
                )}
                {walkEdge === 2 && (
                  <line x1={0} y1={svgH} x2={svgW} y2={svgH} stroke="#d97706" strokeWidth={6} strokeLinecap="round" />
                )}
                {walkEdge === 3 && (
                  <line x1={svgW} y1={svgH} x2={0} y2={0} stroke="#d97706" strokeWidth={6} strokeLinecap="round" />
                )}
                <text
                  x={svgW * 0.32}
                  y={svgH * 0.72}
                  textAnchor="middle"
                  className="font-mono text-xs font-bold fill-slate-900"
                >
                  ½ bagian
                </text>
                {showOverlayHalf && (
                  <text
                    x={svgW * 0.72}
                    y={svgH * 0.35}
                    textAnchor="middle"
                    className="font-mono text-xs font-bold fill-emerald-900"
                  >
                    ½ pasangan
                  </text>
                )}
              </>
            )}

            {/* Outer rectangle/square perimeter highlight + active edge walk */}
            {shape !== 'segitiga' && (
              <>
                <rect
                  x={0}
                  y={0}
                  width={svgW}
                  height={svgH}
                  fill="none"
                  stroke="#0369a1"
                  strokeWidth={3.5}
                />
                {walkEdge === 1 && (
                  <line x1={0} y1={0} x2={svgW} y2={0} stroke="#d97706" strokeWidth={6} strokeLinecap="round" />
                )}
                {walkEdge === 2 && (
                  <line x1={svgW} y1={0} x2={svgW} y2={svgH} stroke="#d97706" strokeWidth={6} strokeLinecap="round" />
                )}
                {walkEdge === 3 && (
                  <line x1={svgW} y1={svgH} x2={0} y2={svgH} stroke="#d97706" strokeWidth={6} strokeLinecap="round" />
                )}
                {walkEdge === 4 && (
                  <line x1={0} y1={svgH} x2={0} y2={0} stroke="#d97706" strokeWidth={6} strokeLinecap="round" />
                )}
              </>
            )}

            {/* Dimension labels */}
            <text
              x={svgW / 2}
              y={svgH + 24}
              textAnchor="middle"
              className="font-mono text-xs font-bold fill-slate-900"
            >
              {shape === 'segitiga' ? `alas = ${length} cm` : `panjang = ${length} cm`}
            </text>
            <text
              x={svgW + 10}
              y={svgH / 2 + 4}
              textAnchor="start"
              className="font-mono text-xs font-bold fill-slate-900"
            >
              {effectiveWidth} cm
            </text>
            {shape === 'segitiga' && (
              <text
                x={svgW / 2 + 12}
                y={svgH / 2 - 8}
                textAnchor="start"
                className="font-mono text-xs font-semibold fill-sky-800"
              >
                miring ≈ {hypotenuse.toFixed(1)} cm
              </text>
            )}
          </svg>
        </div>

        {/* Live Calculation Readout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-sky-50 border border-sky-200">
            <div className="text-xs font-semibold text-sky-900">Keliling (Jumlah Sisi Luar)</div>
            <div className="font-mono text-2xl font-bold text-sky-950 tabular-nums mt-1">
              {perimeter} cm
            </div>
            <div className="font-mono text-xs text-sky-800 mt-1 tabular-nums">
              {shape === 'persegi' && `4 × ${length} = ${perimeter} cm`}
              {shape === 'persegipanjang' &&
                `2 × (${length} + ${effectiveWidth}) = ${perimeter} cm`}
              {shape === 'segitiga' &&
                `${length} + ${effectiveWidth} + ${hypotenuse.toFixed(1)} = ${perimeter} cm`}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
            <div className="text-xs font-semibold text-emerald-900">
              Luas (Jumlah Petak Satuan)
            </div>
            <div className="font-mono text-2xl font-bold text-emerald-950 tabular-nums mt-1">
              {area} cm²
            </div>
            <div className="font-mono text-xs text-emerald-800 mt-1 tabular-nums">
              {shape === 'persegi' && `${length} × ${length} = ${area} cm²`}
              {shape === 'persegipanjang' && `${length} × ${effectiveWidth} = ${area} cm²`}
              {shape === 'segitiga' && `½ × (${length} × ${effectiveWidth}) = ${area} cm²`}
            </div>
          </div>
        </div>
      </div>

      {/* Right: Control & Concept Deck */}
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5 shadow-xs">
        <div>
          <h3 className="text-base font-bold text-slate-900 mb-3">1. Pilih Bangun Datar</h3>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => {
                setShape('persegi');
                setWalkEdge(null);
              }}
              className={`px-3 py-2.5 min-h-[44px] text-xs sm:text-sm font-semibold rounded-lg border flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                shape === 'persegi'
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Square className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Persegi</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setShape('persegipanjang');
                setWalkEdge(null);
              }}
              className={`px-3 py-2.5 min-h-[44px] text-xs sm:text-sm font-semibold rounded-lg border flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                shape === 'persegipanjang'
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              <span>Persegi Pjg</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setShape('segitiga');
                setWalkEdge(null);
              }}
              className={`px-3 py-2.5 min-h-[44px] text-xs sm:text-sm font-semibold rounded-lg border flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                shape === 'segitiga'
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Triangle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Segitiga</span>
            </button>
          </div>
        </div>

        <div className="space-y-4 pt-3 border-t border-slate-100">
          <h3 className="text-base font-bold text-slate-900">2. Atur Ukuran Sisi</h3>

          <div>
            <div className="flex items-center justify-between text-sm mb-1.5">
              <label htmlFor="h06-length" className="font-medium text-slate-700">
                {shape === 'persegi'
                  ? 'Panjang Sisi'
                  : shape === 'segitiga'
                  ? 'Panjang Alas'
                  : 'Panjang'}
              </label>
              <span className="font-mono font-bold text-slate-900 tabular-nums">{length} cm</span>
            </div>
            <input
              id="h06-length"
              type="range"
              min={2}
              max={8}
              step={1}
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="w-full accent-sky-700 cursor-pointer"
            />
          </div>

          {shape !== 'persegi' && (
            <div>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <label htmlFor="h06-width" className="font-medium text-slate-700">
                  {shape === 'segitiga' ? 'Tinggi' : 'Lebar'}
                </label>
                <span className="font-mono font-bold text-slate-900 tabular-nums">{width} cm</span>
              </div>
              <input
                id="h06-width"
                type="range"
                min={2}
                max={6}
                step={1}
                value={width}
                onChange={(e) => setWidth(Number(e.target.value))}
                className="w-full accent-sky-700 cursor-pointer"
              />
            </div>
          )}

          {shape === 'segitiga' && (
            <label className="flex items-center gap-3 p-3.5 rounded-lg bg-slate-50 border border-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={showOverlayHalf}
                onChange={(e) => setShowOverlayHalf(e.target.checked)}
                className="w-4 h-4 accent-emerald-700"
              />
              <span className="text-sm font-medium text-slate-800">
                Tampilkan pasangan ½ bagian untuk membuktikan 2 segitiga sama besar = 1 persegi panjang
              </span>
            </label>
          )}
        </div>

        <div className="p-4 rounded-xl bg-slate-900 text-slate-100 text-sm leading-relaxed space-y-2">
          <p>
            <strong className="text-sky-300">Keliling</strong> diukur sepanjang garis tepi luar bangun datar (tekan <em>Telusuri Keliling</em> untuk melihat lintasan sisinya).
          </p>
          <p>
            <strong className="text-emerald-300">Luas</strong> diukur dari banyaknya petak satuan sama besar yang berarsir di dalam bangun datar.
          </p>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* H07: KESETARAAN — Keseluruhan Sama Ukuran & Model Batang/Pita              */
/* -------------------------------------------------------------------------- */
export const H07Kesetaraan: React.FC<{ resetKey: number }> = ({ resetKey }) => {
  const [tab, setTab] = useState<'bangun' | 'pita'>('bangun');
  const [selectedPair, setSelectedPair] = useState<'half' | 'twothird'>('half');

  useEffect(() => {
    setTab('bangun');
    setSelectedPair('half');
  }, [resetKey]);

  const stripSpecs =
    selectedPair === 'half'
      ? [
          { label: '1/2', num: 1, den: 2, pattern: 'pat-diagonal-blue', stroke: '#0369a1', desc: '1 dari 2 bagian sama besar' },
          { label: '2/4', num: 2, den: 4, pattern: 'pat-dots-emerald', stroke: '#047857', desc: '2 dari 4 bagian sama besar' },
          { label: '3/6', num: 3, den: 6, pattern: 'pat-horiz-indigo', stroke: '#4338ca', desc: '3 dari 6 bagian sama besar' },
          { label: '1/4 (pembanding)', num: 1, den: 4, pattern: 'pat-cross-amber', stroke: '#b45309', desc: '1 dari 4 bagian (lebih kecil dari 1/2)' },
        ]
      : [
          { label: '2/3', num: 2, den: 3, pattern: 'pat-diagonal-blue', stroke: '#0369a1', desc: '2 dari 3 bagian sama besar' },
          { label: '4/6', num: 4, den: 6, pattern: 'pat-dots-emerald', stroke: '#047857', desc: '4 dari 6 bagian sama besar' },
          { label: '1/2 (pembanding)', num: 1, den: 2, pattern: 'pat-cross-amber', stroke: '#b45309', desc: '1 dari 2 bagian (lebih kecil dari 2/3)' },
        ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-xs">
        <div className="text-sm text-slate-700 max-w-xl">
          Prinsip Kesetaraan: <strong>Selalu gunakan keseluruhan yang sama ukurannya</strong> dan pembagian yang{' '}
          <strong>sama besar</strong> ketika membandingkan dua model.
        </div>
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0">
          <button
            type="button"
            onClick={() => setTab('bangun')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              tab === 'bangun'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Bangun Berpetak (16 Satuan)
          </button>
          <button
            type="button"
            onClick={() => setTab('pita')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              tab === 'pita'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Model Pita / Batang Sama Panjang
          </button>
        </div>
      </div>

      {tab === 'bangun' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4 shadow-xs">
            <div className="flex items-baseline justify-between">
              <h3 className="text-base font-bold text-slate-900">Persegi 4 × 4</h3>
              <span className="font-mono text-xs text-slate-600 tabular-nums">
                Luas = 16 petak · Keliling = 16 satuan
              </span>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex items-center justify-center min-h-[210px]">
              <svg width="210" height="175" viewBox="-20 -15 210 175" role="img" aria-label="Persegi 4 kali 4 berluas 16 petak satuan">
                <SvgPatterns />
                {Array.from({ length: 4 }).map((_, r) =>
                  Array.from({ length: 4 }).map((__, c) => (
                    <rect
                      key={`a-${r}-${c}`}
                      x={c * 34}
                      y={r * 34}
                      width={34}
                      height={34}
                      fill={r < 2 ? 'url(#pat-diagonal-blue)' : 'url(#pat-empty-slate)'}
                      stroke="#475569"
                      strokeWidth={1.2}
                    />
                  ))
                )}
                <rect x={0} y={0} width={136} height={136} fill="none" stroke="#0369a1" strokeWidth={3} />
                <text x={68} y={154} textAnchor="middle" className="font-mono text-xs font-bold fill-slate-800">
                  4 × 4 = 16 petak (8 diarsir = 1/2)
                </text>
              </svg>
            </div>
            <p className="text-sm text-slate-700">
              Separuh persegi 4 × 4 berisi <strong className="font-mono">8 petak satuan</strong> (1/2 dari 16).
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4 shadow-xs">
            <div className="flex items-baseline justify-between">
              <h3 className="text-base font-bold text-slate-900">Persegi Panjang 8 × 2</h3>
              <span className="font-mono text-xs text-slate-600 tabular-nums">
                Luas = 16 petak · Keliling = 20 satuan
              </span>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex items-center justify-center min-h-[210px] overflow-x-auto">
              <svg width="280" height="130" viewBox="-12 -15 280 130" role="img" aria-label="Persegi panjang 8 kali 2 berluas 16 petak satuan">
                <SvgPatterns />
                {Array.from({ length: 2 }).map((_, r) =>
                  Array.from({ length: 8 }).map((__, c) => (
                    <rect
                      key={`b-${r}-${c}`}
                      x={c * 32}
                      y={r * 32}
                      width={32}
                      height={32}
                      fill={c < 4 ? 'url(#pat-dots-emerald)' : 'url(#pat-empty-slate)'}
                      stroke="#475569"
                      strokeWidth={1.2}
                    />
                  ))
                )}
                <rect x={0} y={0} width={256} height={64} fill="none" stroke="#047857" strokeWidth={3} />
                <text x={128} y={88} textAnchor="middle" className="font-mono text-xs font-bold fill-slate-800">
                  8 × 2 = 16 petak (8 diarsir = 2/4)
                </text>
              </svg>
            </div>
            <p className="text-sm text-slate-700">
              Meskipun bentuk dan kelilingnya berbeda (<span className="font-mono">16</span> vs{' '}
              <span className="font-mono">20</span>), luas keseluruhan tetap <strong className="font-mono">16 petak</strong> dan bagian diarsir sama-sama <strong className="font-mono">8 petak</strong>.
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Perbandingan Model Batang / Pita Berukuran Sama
              </h3>
              <p className="text-sm text-slate-600">
                Setiap pita memiliki panjang keseluruhan tepat sama (1 keseluruhan = 360 satuan layar).
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedPair('half')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border cursor-pointer ${
                  selectedPair === 'half'
                    ? 'bg-sky-700 text-white border-sky-700'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                Kelompok 1/2, 2/4, 3/6 & 1/4
              </button>
              <button
                type="button"
                onClick={() => setSelectedPair('twothird')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border cursor-pointer ${
                  selectedPair === 'twothird'
                    ? 'bg-sky-700 text-white border-sky-700'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                Kelompok 2/3, 4/6 & 1/2
              </button>
            </div>
          </div>

          <div className="space-y-3.5">
            {stripSpecs.map((item) => {
              const totalWidth = 360;
              const segW = totalWidth / item.den;
              return (
                <div
                  key={item.label}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center gap-4"
                >
                  <div className="w-40 shrink-0">
                    <div className="font-mono text-base font-bold text-slate-900">{item.label}</div>
                    <div className="text-xs text-slate-600">{item.desc}</div>
                  </div>
                  <div className="overflow-x-auto flex-1">
                    <svg
                      width={totalWidth + 16}
                      height={48}
                      viewBox={`-4 -4 ${totalWidth + 16} 48`}
                      role="img"
                      aria-label={`Pita ${item.label}: ${item.desc}`}
                    >
                      <SvgPatterns />
                      {Array.from({ length: item.den }).map((_, idx) => (
                        <rect
                          key={idx}
                          x={idx * segW}
                          y={2}
                          width={segW}
                          height={34}
                          fill={idx < item.num ? `url(#${item.pattern})` : '#ffffff'}
                          stroke={item.stroke}
                          strokeWidth={1.8}
                        />
                      ))}
                      <rect
                        x={0}
                        y={2}
                        width={totalWidth}
                        height={34}
                        fill="none"
                        stroke="#0f172a"
                        strokeWidth={2.5}
                      />
                    </svg>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* H07B: DEMONSTRASI INTERAKTIF + TAKARIR (Setelah H07 sesuai storyboard)     */
/* -------------------------------------------------------------------------- */
const DEMO_STEPS = [
  {
    step: 1,
    title: 'Langkah 1 · Siapkan Dua Kertas Berukuran Sama',
    caption:
      'Guru menyiapkan dua lembar kertas persegi panjang berukuran sama persis: panjang 8 petak dan lebar 2 petak (luas = 16 petak satuan).',
    divisionA: 1,
    shadedA: 1,
    divisionB: 1,
    shadedB: 1,
  },
  {
    step: 2,
    title: 'Langkah 2 · Kertas Pertama Dilipat Menjadi 2 Bagian Sama Besar (1/2)',
    caption:
      'Kertas A dibagi tepat di tengah menjadi 2 bagian sama besar. Satu bagian yang diarsir miring bernilai 1/2 dari keseluruhan (8 petak satuan).',
    divisionA: 2,
    shadedA: 1,
    divisionB: 1,
    shadedB: 1,
  },
  {
    step: 3,
    title: 'Langkah 3 · Kertas Kedua Dilipat Menjadi 4 Bagian Sama Besar (2/4 & 1/4)',
    caption:
      'Kertas B yang ukurannya sama dibagi menjadi 4 bagian sama besar. Satu bagian bernilai 1/4 (4 petak satuan), dan dua bagian bernilai 2/4 (8 petak satuan).',
    divisionA: 2,
    shadedA: 1,
    divisionB: 4,
    shadedB: 2,
  },
  {
    step: 4,
    title: 'Langkah 4 · Bandingkan Panjang dan Luas Arsiran',
    caption:
      'Perhatikan garis batasnya: luas daerah 1/2 pada Kertas A sama persis dengan 2/4 pada Kertas B karena berasal dari kertas keseluruhan yang sama ukurannya!',
    divisionA: 2,
    shadedA: 1,
    divisionB: 4,
    shadedB: 2,
  },
];

export const H07BDemonstrasi: React.FC<{ resetKey: number }> = ({ resetKey }) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setStepIndex(0);
    setIsPlaying(false);
  }, [resetKey]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= DEMO_STEPS.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const current = DEMO_STEPS[stepIndex];
  const cell = 34;
  const cols = 8;
  const rows = 2;
  const w = cols * cell;
  const h = rows * cell;

  const renderPaper = (
    label: string,
    division: number,
    shaded: number,
    pattern: string,
    stroke: string
  ) => {
    const partW = w / division;
    return (
      <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
        <div className="flex items-center justify-between text-xs sm:text-sm">
          <span className="font-bold text-slate-900">{label}</span>
          <span className="font-mono text-slate-700 font-semibold tabular-nums">
            {division === 1 ? '1 utuh (16 petak)' : `${shaded}/${division} (${(16 / division) * shaded} petak)`}
          </span>
        </div>
        <div className="overflow-x-auto">
          <svg width={w + 16} height={h + 16} viewBox={`-8 -8 ${w + 16} ${h + 16}`}>
            <SvgPatterns />
            {Array.from({ length: rows }).map((_, r) =>
              Array.from({ length: cols }).map((__, c) => {
                const partIdx = Math.floor((c * cell) / partW);
                const isShaded = division > 1 && partIdx < shaded;
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={c * cell}
                    y={r * cell}
                    width={cell}
                    height={cell}
                    fill={isShaded ? `url(#${pattern})` : '#ffffff'}
                    stroke="#cbd5e1"
                    strokeWidth={1}
                  />
                );
              })
            )}
            {Array.from({ length: division - 1 }).map((_, idx) => (
              <line
                key={`cut-${idx}`}
                x1={(idx + 1) * partW}
                y1={-4}
                x2={(idx + 1) * partW}
                y2={h + 4}
                stroke={stroke}
                strokeWidth={2.5}
                strokeDasharray="5 3"
              />
            ))}
            <rect x={0} y={0} width={w} height={h} fill="none" stroke="#0f172a" strokeWidth={2.5} />
          </svg>
        </div>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">{current.title}</h3>
          <span className="font-mono text-xs text-slate-600 tabular-nums shrink-0">
            Langkah {current.step} / {DEMO_STEPS.length}
          </span>
        </div>

        <div className="space-y-4">
          {renderPaper('Kertas A (Dibagi 2 Bagian)', current.divisionA, current.shadedA, 'pat-diagonal-blue', '#0369a1')}
          {renderPaper('Kertas B (Dibagi 4 Bagian)', current.divisionB, current.shadedB, 'pat-dots-emerald', '#047857')}
        </div>

        <div className="p-4 rounded-xl bg-slate-900 text-slate-50 text-sm sm:text-base leading-relaxed">
          <div className="text-xs font-mono text-sky-300 mb-1">Takarir Demonstrasi</div>
          {current.caption}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-sky-700 rounded-lg hover:bg-sky-800 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? 'Jeda' : 'Putar Otomatis'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIndex((prev) => (prev + 1) % DEMO_STEPS.length);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-medium text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
          >
            <SkipForward className="w-4 h-4" />
            <span>Langkah Berikutnya</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIndex(0);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Ulangi</span>
          </button>
        </div>
      </div>

      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-3 shadow-xs">
        <h3 className="text-base font-bold text-slate-900">Transkrip Lengkap Demonstrasi</h3>
        <div className="space-y-2.5">
          {DEMO_STEPS.map((item, idx) => (
            <button
              key={item.step}
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setStepIndex(idx);
              }}
              className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                idx === stepIndex
                  ? 'bg-sky-50 border-sky-400 text-slate-900'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <div className="text-xs font-mono font-semibold text-sky-800 mb-1">
                {item.title}
              </div>
              <p className="text-sm leading-relaxed">{item.caption}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* H08: BUKAN CONTOH — Kesalahan Umum yang Harus Dihindari                    */
/* -------------------------------------------------------------------------- */
export const H08BukanContoh: React.FC<{ resetKey: number }> = ({ resetKey }) => {
  const [selectedCase, setSelectedCase] = useState<number>(0);
  const [showFix, setShowFix] = useState<boolean>(false);

  useEffect(() => {
    setSelectedCase(0);
    setShowFix(false);
  }, [resetKey]);

  const cases = [
    {
      title: 'Kasus 1: Ukuran Petak Satuan Tidak Sama Besar',
      wrongText:
        'Murid menghitung luas persegi panjang sebagai 4 petak, padahal ukuran petaknya ada yang lebar dan ada yang sempit.',
      fixText:
        'Pembagian harus menggunakan petak satuan yang SAMA BESAR. Pada keseluruhan yang sama, luas sebenarnya adalah 6 petak satuan sama besar.',
    },
    {
      title: 'Kasus 2: Garis Dalam Ikut Dihitung Sebagai Keliling',
      wrongText:
        'Dua persegi 2×2 digabung menjadi 4×2. Murid menjumlahkan garis tengah di dalam bangun sehingga kelilingnya dianggap 16, bukan 12.',
      fixText:
        'Keliling hanya menghitung panjang SISI TERLUAR bangun gabungan: 4 + 2 + 4 + 2 = 12 satuan. Garis batas di dalam tidak dihitung.',
    },
    {
      title: 'Kasus 3: Membandingkan Bagian dari Keseluruhan Berbeda Ukuran',
      wrongText:
        'Kertas A berukuran kecil (4 petak) diarsir 1/2 (2 petak). Kertas B berukuran besar (8 petak) diarsir 1/2 (4 petak). Lalu disimpulkan luas arsirannya sama.',
      fixText:
        'Walaupun sama-sama bertuliskan 1/2, luas daerahnya berbeda karena ukuran keseluruhannya tidak sama. Gunakan keseluruhan yang sama besar saat membandingkan!',
    },
  ];

  const current = cases[selectedCase];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {cases.map((c, idx) => (
          <button
            key={c.title}
            type="button"
            onClick={() => {
              setSelectedCase(idx);
              setShowFix(false);
            }}
            className={`p-4 text-left rounded-xl border transition-colors cursor-pointer ${
              selectedCase === idx
                ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <div className="text-xs font-mono opacity-80 mb-1">Bukan Contoh #{idx + 1}</div>
            <div className="text-sm font-bold leading-snug">{c.title.replace(/^Kasus \d+: /, '')}</div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-red-800">
              <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Model Keliru (Bukan Contoh)</span>
            </span>
            {showFix && (
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-800">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Model Perbaikan Benar</span>
              </span>
            )}
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col items-center justify-center gap-6 min-h-[225px]">
            {selectedCase === 0 && (
              <div className="flex flex-wrap items-center justify-center gap-8">
                <svg width="160" height="100" viewBox="0 0 160 100" role="img" aria-label="Bukan contoh petak tidak sama besar">
                  <SvgPatterns />
                  <rect x={10} y={10} width={75} height={35} fill="url(#pat-error-red)" stroke="#b91c1c" strokeWidth={2} />
                  <rect x={85} y={10} width={25} height={35} fill="url(#pat-error-red)" stroke="#b91c1c" strokeWidth={2} />
                  <rect x={10} y={45} width={45} height={35} fill="url(#pat-error-red)" stroke="#b91c1c" strokeWidth={2} />
                  <rect x={55} y={45} width={55} height={35} fill="url(#pat-error-red)" stroke="#b91c1c" strokeWidth={2} />
                  <text x={60} y={96} textAnchor="middle" className="font-mono text-[11px] font-bold fill-red-800">
                    Keliru: petak tidak sama besar
                  </text>
                </svg>
                {showFix && (
                  <svg width="160" height="100" viewBox="0 0 160 100" role="img" aria-label="Perbaikan petak sama besar 3 kali 2">
                    <SvgPatterns />
                    {[0, 1].map((r) =>
                      [0, 1, 2].map((c) => (
                        <rect
                          key={`${r}-${c}`}
                          x={15 + c * 35}
                          y={10 + r * 35}
                          width={35}
                          height={35}
                          fill="url(#pat-dots-emerald)"
                          stroke="#047857"
                          strokeWidth={2}
                        />
                      ))
                    )}
                    <text x={67} y={96} textAnchor="middle" className="font-mono text-[11px] font-bold fill-emerald-900">
                      Benar: 6 petak sama besar
                    </text>
                  </svg>
                )}
              </div>
            )}

            {selectedCase === 1 && (
              <div className="flex flex-wrap items-center justify-center gap-8">
                <svg width="180" height="110" viewBox="0 0 180 110" role="img" aria-label="Bukan contoh garis dalam ikut dihitung keliling">
                  <SvgPatterns />
                  <rect x={20} y={16} width={65} height={65} fill="url(#pat-error-red)" stroke="#b91c1c" strokeWidth={3} />
                  <rect x={85} y={16} width={65} height={65} fill="url(#pat-error-red)" stroke="#b91c1c" strokeWidth={3} />
                  <line x1={85} y1={16} x2={85} y2={81} stroke="#7f1d1d" strokeWidth={4} strokeDasharray="4 3" />
                  <text x={85} y={100} textAnchor="middle" className="font-mono text-[11px] font-bold fill-red-800">
                    Keliru: garis dalam ikut dihitung
                  </text>
                </svg>
                {showFix && (
                  <svg width="180" height="110" viewBox="0 0 180 110" role="img" aria-label="Perbaikan hanya tepi luar dihitung">
                    <SvgPatterns />
                    <rect x={20} y={16} width={130} height={65} fill="url(#pat-dots-emerald)" stroke="#047857" strokeWidth={4} />
                    <line x1={85} y1={16} x2={85} y2={81} stroke="#94a3b8" strokeWidth={1} strokeDasharray="3 3" />
                    <text x={85} y={100} textAnchor="middle" className="font-mono text-[11px] font-bold fill-emerald-900">
                      Benar: hanya tepi luar (12 satuan)
                    </text>
                  </svg>
                )}
              </div>
            )}

            {selectedCase === 2 && (
              <div className="flex flex-wrap items-center justify-center gap-8">
                <svg width="240" height="115" viewBox="0 0 240 115" role="img" aria-label="Bukan contoh membandingkan keseluruhan berbeda ukuran">
                  <SvgPatterns />
                  <rect x={10} y={24} width={35} height={40} fill="url(#pat-error-red)" stroke="#b91c1c" strokeWidth={2} />
                  <rect x={45} y={24} width={35} height={40} fill="#ffffff" stroke="#b91c1c" strokeWidth={2} />
                  <text x={45} y={82} textAnchor="middle" className="font-mono text-[11px] fill-red-800">
                    1/2 kertas kecil
                  </text>
                  <rect x={110} y={14} width={60} height={60} fill="url(#pat-error-red)" stroke="#b91c1c" strokeWidth={2} />
                  <rect x={170} y={14} width={60} height={60} fill="#ffffff" stroke="#b91c1c" strokeWidth={2} />
                  <text x={170} y={92} textAnchor="middle" className="font-mono text-[11px] fill-red-800">
                    1/2 kertas besar
                  </text>
                </svg>
                {showFix && (
                  <svg width="240" height="90" viewBox="0 0 240 90" role="img" aria-label="Perbaikan menggunakan ukuran keseluruhan sama">
                    <SvgPatterns />
                    <rect x={20} y={12} width={100} height={45} fill="url(#pat-dots-emerald)" stroke="#047857" strokeWidth={2} />
                    <rect x={120} y={12} width={100} height={45} fill="#ffffff" stroke="#047857" strokeWidth={2} />
                    <text x={120} y={76} textAnchor="middle" className="font-mono text-[11px] font-bold fill-emerald-900">
                      Benar: bandingkan pada kertas yang sama ukuran
                    </text>
                  </svg>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4 shadow-xs">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900">{current.title}</h3>
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm sm:text-base text-red-950 leading-relaxed">
              <strong className="block mb-1">Mengapa ini Bukan Contoh?</strong>
              {current.wrongText}
            </div>

            {showFix && (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm sm:text-base text-emerald-950 leading-relaxed">
                <strong className="block mb-1">Cara yang Benar:</strong>
                {current.fixText}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowFix((s) => !s)}
            className="w-full py-3 px-4 min-h-[44px] text-sm font-semibold text-white bg-sky-700 rounded-lg hover:bg-sky-800 transition-colors cursor-pointer"
          >
            {showFix ? 'Sembunyikan Perbaikan' : 'Lihat Perbaikan yang Benar'}
          </button>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* H09: PENERAPAN — Rancang Papan Kebun Kelas Sama Besar & Penjelasan         */
/* -------------------------------------------------------------------------- */
export const H09Penerapan: React.FC<{
  design: H09DesignState;
  onChange: (next: H09DesignState) => void;
}> = ({ design, onChange }) => {
  const cols = 6;
  const rows = 4;
  const totalCells = cols * rows;

  const selectedSet = useMemo(() => new Set(design.selectedCells), [design.selectedCells]);

  const metrics = useMemo(() => {
    const area = design.selectedCells.length;
    let perimeter = 0;
    selectedSet.forEach((idx) => {
      const r = Math.floor(idx / cols);
      const c = idx % cols;
      if (r === 0 || !selectedSet.has((r - 1) * cols + c)) perimeter++;
      if (r === rows - 1 || !selectedSet.has((r + 1) * cols + c)) perimeter++;
      if (c === 0 || !selectedSet.has(r * cols + (c - 1))) perimeter++;
      if (c === cols - 1 || !selectedSet.has(r * cols + (c + 1))) perimeter++;
    });
    return { area, perimeter };
  }, [design.selectedCells, selectedSet]);

  const toggleCell = (idx: number) => {
    const next = selectedSet.has(idx)
      ? design.selectedCells.filter((i) => i !== idx)
      : [...design.selectedCells, idx];
    onChange({ ...design, selectedCells: next, partitionMode: 'none' });
  };

  const applyPreset = (mode: 'half' | 'quarter') => {
    if (mode === 'half') {
      const cells: number[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < 3; c++) {
          cells.push(r * cols + c);
        }
      }
      onChange({ ...design, selectedCells: cells, partitionMode: 'half' });
    } else {
      const cells: number[] = [];
      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 3; c++) {
          cells.push(r * cols + c);
        }
      }
      onChange({ ...design, selectedCells: cells, partitionMode: 'quarter' });
    }
  };

  const fractionText = useMemo(() => {
    if (metrics.area === 0) return '0 / 24';
    if (metrics.area === 12) return '12 / 24 (= 1/2 keseluruhan)';
    if (metrics.area === 6) return '6 / 24 (= 1/4 keseluruhan)';
    if (metrics.area === 18) return '18 / 24 (= 3/4 keseluruhan)';
    if (metrics.area === 24) return '24 / 24 (= 1 keseluruhan)';
    return `${metrics.area} / 24`;
  }, [metrics.area]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            Papan Proyek 6 × 4 (24 Petak Satuan Sama Besar)
          </h3>
          <span className="font-mono text-xs text-slate-600">Klik petak untuk memilih / batal</span>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => applyPreset('half')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border cursor-pointer ${
              design.partitionMode === 'half'
                ? 'bg-sky-700 text-white border-sky-700'
                : 'bg-slate-50 text-slate-800 border-slate-300 hover:bg-slate-100'
            }`}
          >
            Bagi Sama Besar: 1/2 Papan (12 Petak)
          </button>
          <button
            type="button"
            onClick={() => applyPreset('quarter')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border cursor-pointer ${
              design.partitionMode === 'quarter'
                ? 'bg-emerald-700 text-white border-emerald-700'
                : 'bg-slate-50 text-slate-800 border-slate-300 hover:bg-slate-100'
            }`}
          >
            Bagi Sama Besar: 1/4 Papan (6 Petak)
          </button>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex justify-center overflow-x-auto">
          <div
            className="grid grid-cols-6 gap-1 bg-slate-300 p-1.5 rounded-lg border-2 border-slate-900"
            role="grid"
            aria-label="Papan proyek 6 kali 4 petak satuan"
          >
            {Array.from({ length: totalCells }).map((_, idx) => {
              const active = selectedSet.has(idx);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleCell(idx)}
                  aria-pressed={active}
                  aria-label={`Petak ${idx + 1} ${active ? 'terpilih' : 'kosong'}`}
                  className={`w-11 h-11 sm:w-12 sm:h-12 rounded-sm font-mono text-xs font-bold transition-colors cursor-pointer flex items-center justify-center border ${
                    active
                      ? 'bg-sky-100 text-sky-950 border-sky-700 bg-[repeating-linear-gradient(45deg,#e0f2fe,#e0f2fe_6px,#bae6fd_6px,#bae6fd_10px)]'
                      : 'bg-white text-slate-400 border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {active ? '✓' : idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
            <div className="text-xs text-emerald-900">Luas Daerah Terpilih</div>
            <div className="font-mono text-lg font-bold text-emerald-950 tabular-nums">
              {metrics.area} petak
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200">
            <div className="text-xs text-sky-900">Keliling Bangun Terpilih</div>
            <div className="font-mono text-lg font-bold text-sky-950 tabular-nums">
              {metrics.perimeter} satuan
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-100 border border-slate-200">
            <div className="text-xs text-slate-700">Bagian dari Keseluruhan</div>
            <div className="font-mono text-sm font-bold text-slate-900 tabular-nums mt-0.5">
              {fractionText}
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4 shadow-xs">
        <h3 className="text-base font-bold text-slate-900">
          Penjelasan Murid (Tertulis / Lisan)
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          Rancanglah bagian taman atau mading pada papan 24 petak di samping, lalu jelaskan cara kamu menentukan keliling, luas, dan mengapa bagian yang diwakili bernilai sama besar.
        </p>

        <div>
          <label htmlFor="h09-name" className="block text-xs font-semibold text-slate-700 mb-1">
            Nama Murid / Kelompok
          </label>
          <input
            id="h09-name"
            type="text"
            value={design.studentName}
            onChange={(e) => onChange({ ...design, studentName: e.target.value })}
            placeholder="Contoh: Kelompok 1 — Kelas 5"
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
          />
        </div>

        <div>
          <label htmlFor="h09-reason" className="block text-xs font-semibold text-slate-700 mb-1">
            Alasan & Penjelasan Jawaban
          </label>
          <textarea
            id="h09-reason"
            rows={4}
            value={design.explanation}
            onChange={(e) => onChange({ ...design, explanation: e.target.value })}
            placeholder="Tuliskan alasanmu di sini (atau sampaikan secara lisan di kelas)..."
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg leading-relaxed"
          />
        </div>

        <div className="p-4 rounded-xl bg-slate-900 text-slate-100 space-y-1.5 text-xs">
          <div className="font-bold text-sky-300">Kriteria Pengamatan Guru:</div>
          <div>1. Menggunakan keseluruhan berukuran sama (papan 24 petak).</div>
          <div>2. Membagi menjadi bagian-bagian yang sama besar.</div>
          <div>3. Menjelaskan hubungan keliling, luas, dan nilai bagiannya.</div>
        </div>
      </div>
    </div>
  );
};
