import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileText,
  Layers,
  PlayCircle,
  Printer,
  RotateCcw,
  Target,
  Volume2,
} from 'lucide-react';
import {
  H09DesignState,
  PageId,
  QuizState,
  ReflectionState,
} from '../types/mpi';
import { MPI_IDENTITY, PAGES_META, PAGE_SEQUENCE } from '../data/storyboard';
import { SvgPatterns } from './SvgPatterns';

const HERO_ATELIER_IMG = '/src/assets/images/hero_math_atelier_1796193780989.jpg';

/* -------------------------------------------------------------------------- */
/* H01: COVER — Editorial Atelier Split                                       */
/* -------------------------------------------------------------------------- */
export const H01Cover: React.FC<{
  onStart: () => void;
  onDirectMaterials?: () => void;
}> = ({ onStart, onDirectMaterials }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="space-y-6">
      <section className="bg-slate-900 text-white rounded-2xl overflow-hidden shadow-sm border border-slate-800 grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Hero Editorial Column */}
        <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-sky-300 font-medium">
              <span>{MPI_IDENTITY.mapel}</span>
              <span aria-hidden="true">·</span>
              <span>{MPI_IDENTITY.faseKelas}</span>
              <span aria-hidden="true">·</span>
              <span>Multimedia Pembelajaran Interaktif</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-white leading-[1.08]">
              {MPI_IDENTITY.judul}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              {MPI_IDENTITY.subjudul}
            </p>
          </div>

          <div className="space-y-6">
            <div className="pt-5 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-xs text-slate-400">Penyusun</div>
                <div className="font-bold text-white mt-0.5">{MPI_IDENTITY.penulis}</div>
              </div>
              <div>
                <div className="text-xs text-slate-400">Instansi</div>
                <div className="font-bold text-white mt-0.5">{MPI_IDENTITY.instansi}</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onStart}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 min-h-[48px] text-base font-bold text-slate-950 bg-sky-400 rounded-xl hover:bg-sky-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Mulai Belajar (H02)</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>

              {onDirectMaterials && (
                <button
                  type="button"
                  onClick={onDirectMaterials}
                  className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[48px] text-sm font-semibold text-white bg-slate-800 border border-slate-700 rounded-xl hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <PlayCircle className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                  <span>Langsung ke Pemantik (H05)</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Full-Height Studio Illustration Column */}
        <div className="lg:col-span-5 relative bg-slate-800 min-h-[280px] lg:min-h-[440px]">
          {!imgFailed ? (
            <img
              src={HERO_ATELIER_IMG}
              alt="Alat peraga bangun datar persegi, persegi panjang, segitiga, dan penggaris kayu di atas kertas berpetak"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover lg:h-full"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-slate-800 to-slate-900 text-center gap-3">
              <Layers className="w-12 h-12 text-sky-400" aria-hidden="true" />
              <div className="text-sm font-bold text-white">Studio Bangun Datar Kelas 5</div>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent pointer-events-none" />
          <div className="absolute bottom-4 left-4 right-4 text-xs text-slate-100 font-medium">
            Eksplorasi petak satuan sama besar, pembagian kertas lipat, serta latihan kontekstual kelas 5.
          </div>
        </div>
      </section>

      {/* Bottom 3-column Conceptual Preview Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-center gap-4">
          <svg width="56" height="56" viewBox="0 0 56 56" className="shrink-0" aria-hidden="true">
            <SvgPatterns />
            <rect x="6" y="6" width="44" height="44" fill="url(#pat-diagonal-blue)" stroke="#0369a1" strokeWidth="3" />
          </svg>
          <div>
            <div className="font-display font-bold text-slate-900">01. Persegi</div>
            <div className="font-mono text-xs text-slate-600 mt-0.5">K = 4 × s · L = s × s</div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-center gap-4">
          <svg width="64" height="56" viewBox="0 0 64 56" className="shrink-0" aria-hidden="true">
            <SvgPatterns />
            <rect x="4" y="12" width="56" height="32" fill="url(#pat-dots-emerald)" stroke="#047857" strokeWidth="3" />
          </svg>
          <div>
            <div className="font-display font-bold text-slate-900">02. Persegi Panjang</div>
            <div className="font-mono text-xs text-slate-600 mt-0.5">K = 2 × (p + l) · L = p × l</div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-center gap-4">
          <svg width="56" height="56" viewBox="0 0 56 56" className="shrink-0" aria-hidden="true">
            <SvgPatterns />
            <polygon points="8,48 8,8 48,48" fill="url(#pat-horiz-indigo)" stroke="#4338ca" strokeWidth="3" />
          </svg>
          <div>
            <div className="font-display font-bold text-slate-900">03. Segitiga</div>
            <div className="font-mono text-xs text-slate-600 mt-0.5">K = a + b + c · L = ½ × a × t</div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* H02: MENU UTAMA — Peta Perjalanan Belajar                                  */
/* -------------------------------------------------------------------------- */
export const H02Menu: React.FC<{
  visitedPages: Set<PageId>;
  lastQuizPage: 'H11' | 'H12' | 'H13' | null;
  onNavigate: (page: PageId) => void;
}> = ({ visitedPages, lastQuizPage, onNavigate }) => {
  const groups: { label: string; subtitle: string; pages: PageId[] }[] = [
    {
      label: '01. Pendahuluan',
      subtitle: 'Identitas, panduan navigasi, dan tujuan belajar',
      pages: ['H01', 'H03', 'H04'],
    },
    {
      label: '02. Materi Inti dan Rangkuman',
      subtitle: 'Eksplorasi keliling, luas, kesetaraan, dan penerapan',
      pages: ['H05', 'H06', 'H07', 'H07B', 'H08', 'H09', 'H10'],
    },
    {
      label: '03. Kuis Pemahaman',
      subtitle: 'Tiga soal cek pemahaman dengan umpan balik langsung',
      pages: ['H11', 'H12', 'H13'],
    },
    {
      label: '04. Penutup dan Refleksi',
      subtitle: 'Refleksi murid, rubrik guru, sumber, dan cetak ringkasan',
      pages: ['H14', 'H15', 'H16'],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 text-white rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-mono text-sky-300">Peta Belajar Terstruktur</div>
          <p className="text-sm sm:text-base text-slate-200">
            Ikuti jalur utama dari <span className="font-mono font-bold text-white">H01</span> hingga{' '}
            <span className="font-mono font-bold text-white">H16</span> atau buka bagian tertentu secara langsung.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          {lastQuizPage && (
            <button
              type="button"
              onClick={() => onNavigate(lastQuizPage)}
              className="px-4 py-2.5 min-h-[44px] text-sm font-bold text-slate-950 bg-emerald-400 rounded-lg hover:bg-emerald-300 transition-colors whitespace-nowrap cursor-pointer"
            >
              Kembali ke Kuis ({lastQuizPage})
            </button>
          )}
          <button
            type="button"
            onClick={() => onNavigate('H03')}
            className="px-4 py-2.5 min-h-[44px] text-sm font-bold text-slate-950 bg-sky-400 rounded-lg hover:bg-sky-300 transition-colors whitespace-nowrap cursor-pointer"
          >
            Mulai Jalur Utama (H03)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {groups.map((group) => {
          const doneCount = group.pages.filter((p) => visitedPages.has(p)).length;
          return (
            <div key={group.label} className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4 shadow-xs">
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{group.label}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{group.subtitle}</p>
                </div>
                <span className="font-mono text-xs font-bold text-sky-800 tabular-nums shrink-0">
                  {doneCount}/{group.pages.length} dibuka
                </span>
              </div>

              <div className="space-y-2">
                {group.pages.map((pid) => {
                  const meta = PAGES_META[pid];
                  const visited = visitedPages.has(pid);
                  return (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => onNavigate(pid)}
                      className="w-full text-left px-3.5 py-3 rounded-lg border border-slate-200 hover:border-sky-500 hover:bg-sky-50/70 transition-colors flex items-center justify-between gap-3 cursor-pointer group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`font-mono text-xs font-bold w-11 py-1 text-center rounded-md shrink-0 ${
                            visited
                              ? 'bg-emerald-100 text-emerald-900'
                              : 'bg-slate-100 text-slate-700 group-hover:bg-sky-100 group-hover:text-sky-900'
                          }`}
                        >
                          {meta.code}
                        </span>
                        <span className="text-sm font-semibold text-slate-900 truncate">
                          {meta.title}
                        </span>
                      </div>
                      <span className="text-xs font-medium text-slate-500 shrink-0 flex items-center gap-1">
                        {visited ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                            <span className="text-emerald-800">Dibuka</span>
                          </>
                        ) : (
                          <span>Buka</span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* H03: PANDUAN                                                               */
/* -------------------------------------------------------------------------- */
export const H03Panduan: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5 shadow-xs">
        <div className="flex items-center gap-2.5 text-slate-900 pb-3 border-b border-slate-100">
          <Compass className="w-5 h-5 text-sky-700" aria-hidden="true" />
          <h3 className="text-lg font-bold">Petunjuk Tombol Navigasi</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="font-mono text-xs font-bold text-sky-800 mb-1">01 · Menu (H02)</div>
            <p className="text-slate-700 leading-relaxed">Membuka daftar lengkap semua halaman materi, demonstrasi, kuis, dan refleksi.</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="font-mono text-xs font-bold text-sky-800 mb-1">02 · Kembali & Lanjut</div>
            <p className="text-slate-700 leading-relaxed">Berpindah mundur atau maju mengikuti urutan alur pembelajaran.</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="font-mono text-xs font-bold text-amber-800 mb-1">03 · Coba Lagi</div>
            <p className="text-slate-700 leading-relaxed">Mengulang simulasi atau soal pada halaman yang sedang aktif tanpa keluar halaman.</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="font-mono text-xs font-bold text-emerald-800 mb-1">04 · Bantuan Kuis (H07)</div>
            <p className="text-slate-700 leading-relaxed">Membuka halaman Kesetaraan H07 saat butuh petunjuk, lalu kembali ke kuis lewat Menu.</p>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
        <div className="flex items-center gap-2.5 text-slate-900 pb-3 border-b border-slate-100">
          <Volume2 className="w-5 h-5 text-emerald-700" aria-hidden="true" />
          <h3 className="text-lg font-bold">Aksesibilitas & Alat Peraga</h3>
        </div>
        <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <strong className="text-slate-900 block mb-1">Narasi Sesuai Teks Layar</strong>
            Tombol <em>Bacakan Teks</em> membacakan isi teks yang tampil pada layar secara persis tanpa menambah informasi yang hanya dapat didengar.
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <strong className="text-slate-900 block mb-1">Visual Tidak Mengandalkan Warna Saja</strong>
            Setiap bangun memakai arsiran garis, pola titik, batas tegas, dan angka satuan yang jelas.
          </div>
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950">
            <strong className="block mb-1">Alat Peraga Nyata untuk Guru</strong>
            {MPI_IDENTITY.catatanAlatPeraga}
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* H04: TUJUAN PEMBELAJARAN                                                   */
/* -------------------------------------------------------------------------- */
export const H04Tujuan: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3 shadow-xs">
        <div className="flex items-center gap-2 text-sky-800 font-bold text-sm">
          <BookOpen className="w-4 h-4" aria-hidden="true" />
          <span>Capaian Pembelajaran Rujukan (Fase C)</span>
        </div>
        <p className="text-base sm:text-lg text-slate-800 leading-relaxed">{MPI_IDENTITY.cpRujukan}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MPI_IDENTITY.tujuanPembelajaran.map((tujuan, idx) => (
          <div key={idx} className="bg-white border border-slate-200 rounded-xl p-6 space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                <Target className="w-4 h-4" aria-hidden="true" />
                <span>Tujuan Pembelajaran {idx + 1}</span>
              </div>
              <span className="font-mono text-xs font-bold text-slate-400">0{idx + 1}</span>
            </div>
            <p className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">{tujuan}</p>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 text-slate-50 rounded-xl p-6 space-y-2">
        <div className="text-sm font-bold text-sky-300">Alur Belajar Hari Ini</div>
        <div className="text-sm text-slate-200 leading-relaxed font-mono">
          H05 Pemantik → H06 Makna Konsep → H07 Kesetaraan → H07B Demonstrasi → H08 Bukan Contoh → H09 Penerapan → H10 Rangkuman → H11–H13 Kuis → H14 Refleksi → H16 Selesai
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* H10: RANGKUMAN — Visual Diagram + Formula Cards                            */
/* -------------------------------------------------------------------------- */
export const H10Rangkuman: React.FC = () => {
  const cards = [
    {
      name: 'Persegi',
      perimeter: 'K = 4 × sisi',
      area: 'L = sisi × sisi',
      note: 'Keempat sisinya sama panjang dan keempat sudutnya siku-siku.',
      svg: (
        <svg width="110" height="90" viewBox="-10 -8 110 90" aria-hidden="true">
          <SvgPatterns />
          <rect x="18" y="8" width="56" height="56" fill="url(#pat-diagonal-blue)" stroke="#0369a1" strokeWidth="3" />
          <text x="46" y="78" textAnchor="middle" className="font-mono text-[11px] font-bold fill-slate-700">sisi (s)</text>
        </svg>
      ),
    },
    {
      name: 'Persegi Panjang',
      perimeter: 'K = 2 × (p + l)',
      area: 'L = p × l',
      note: 'Dua pasang sisi yang berhadapan sama panjang dan sejajar.',
      svg: (
        <svg width="130" height="90" viewBox="-8 -8 130 90" aria-hidden="true">
          <SvgPatterns />
          <rect x="10" y="14" width="90" height="44" fill="url(#pat-dots-emerald)" stroke="#047857" strokeWidth="3" />
          <text x="55" y="74" textAnchor="middle" className="font-mono text-[11px] font-bold fill-slate-700">panjang (p)</text>
          <text x="108" y="40" textAnchor="start" className="font-mono text-[11px] font-bold fill-slate-700">l</text>
        </svg>
      ),
    },
    {
      name: 'Segitiga',
      perimeter: 'K = a + b + c',
      area: 'L = ½ × alas × tinggi',
      note: 'Luasnya setengah dari luas persegi panjang dengan alas dan tinggi yang sama.',
      svg: (
        <svg width="120" height="90" viewBox="-8 -8 120 90" aria-hidden="true">
          <SvgPatterns />
          <polygon points="16,64 16,10 94,64" fill="url(#pat-horiz-indigo)" stroke="#4338ca" strokeWidth="3" />
          <text x="55" y="78" textAnchor="middle" className="font-mono text-[11px] font-bold fill-slate-700">alas (a)</text>
          <text x="10" y="40" textAnchor="end" className="font-mono text-[11px] font-bold fill-slate-700">t</text>
        </svg>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((c) => (
          <div key={c.name} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xl font-bold text-slate-900">{c.name}</h3>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg py-3 flex justify-center">
              {c.svg}
            </div>
            <div className="space-y-2">
              <div className="p-3 rounded-lg bg-sky-50 border border-sky-200">
                <div className="text-xs text-sky-900">Keliling (Tepi Luar)</div>
                <div className="font-mono text-base font-bold text-sky-950 mt-0.5">{c.perimeter}</div>
              </div>
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
                <div className="text-xs text-emerald-900">Luas (Isi Permukaan)</div>
                <div className="font-mono text-base font-bold text-emerald-950 mt-0.5">{c.area}</div>
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{c.note}</p>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 text-slate-50 rounded-xl p-6 flex items-start gap-3">
        <Layers className="w-5 h-5 text-sky-300 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-sm sm:text-base leading-relaxed">
          <strong className="text-white">Aturan Penting Pembandingan Model:</strong> Selalu gunakan{' '}
          <strong>keseluruhan yang sama ukurannya</strong> dan pembagian petak atau pita yang{' '}
          <strong>sama besar</strong> sebelum menyimpulkan luas atau kesetaraannya.
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* H14: REFLEKSI                                                              */
/* -------------------------------------------------------------------------- */
export const H14Refleksi: React.FC<{
  reflection: ReflectionState;
  onChange: (next: ReflectionState) => void;
}> = ({ reflection, onChange }) => {
  const levels: { id: ReflectionState['confidence']; label: string; desc: string }[] = [
    {
      id: 'paham',
      label: 'Sudah Paham & Siap Menjelaskan',
      desc: 'Saya bisa membedakan keliling dan luas serta menjelaskan pembagian sama besar.',
    },
    {
      id: 'cukup',
      label: 'Cukup Paham, Masih Perlu Latihan',
      desc: 'Saya bisa menghitung, tetapi perlu teliti lagi pada soal cerita atau pembandingan.',
    },
    {
      id: 'perlu_bantuan',
      label: 'Perlu Bimbingan Guru',
      desc: 'Saya ingin mengulang penjelasan bersama alat peraga karton/petak.',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5 shadow-xs">
        <h3 className="text-lg font-bold text-slate-900">1. Bagaimana Pemahamanmu Hari Ini?</h3>
        <div className="space-y-2.5">
          {levels.map((lvl) => {
            const active = reflection.confidence === lvl.id;
            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => onChange({ ...reflection, confidence: lvl.id })}
                className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                  active
                    ? 'bg-sky-50 border-sky-700 text-slate-900'
                    : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                }`}
              >
                <div className="font-bold text-sm sm:text-base">{lvl.label}</div>
                <div className="text-xs sm:text-sm text-slate-600 mt-1">{lvl.desc}</div>
              </button>
            );
          })}
        </div>

        <div className="space-y-2 pt-2">
          <label htmlFor="h14-note" className="block text-sm font-bold text-slate-900">
            2. Jelaskan dengan bahasamu sendiri: Apa perbedaan keliling dan luas, serta syarat agar dua bagian dikatakan sama besar?
          </label>
          <textarea
            id="h14-note"
            rows={4}
            value={reflection.note}
            onChange={(e) => onChange({ ...reflection, note: e.target.value })}
            placeholder="Tuliskan refleksimu di sini (atau sampaikan secara lisan di depan kelas)..."
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg leading-relaxed"
          />
        </div>

        <label className="flex items-center gap-3 p-3.5 rounded-lg bg-slate-50 border border-slate-200 cursor-pointer">
          <input
            type="checkbox"
            checked={reflection.oralShared}
            onChange={(e) => onChange({ ...reflection, oralShared: e.target.checked })}
            className="w-4 h-4 accent-emerald-700"
          />
          <span className="text-sm font-medium text-slate-800">
            Saya telah menyampaikan penjelasan secara lisan kepada guru / teman sekelas.
          </span>
        </label>
      </div>

      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
        <div className="flex items-center gap-2 text-slate-900 pb-3 border-b border-slate-100">
          <ClipboardCheck className="w-5 h-5 text-emerald-700" aria-hidden="true" />
          <h3 className="text-lg font-bold">Bukti Belajar & Kriteria Guru</h3>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed">
          Guru ({MPI_IDENTITY.penulis}) mengamati model pada <strong>H09</strong> dan penjelasan pada{' '}
          <strong>H14</strong> dengan kriteria respons memadai berikut:
        </p>
        <ul className="space-y-2.5 text-sm text-slate-800">
          <li className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
            1. Murid memakai keseluruhan yang sama ukuran saat membandingkan model.
          </li>
          <li className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
            2. Murid membagi bangun atau pita menjadi bagian-bagian sama besar.
          </li>
          <li className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
            3. Murid menjelaskan bahwa bagian yang diwakili bernilai sama serta membedakan tepi (keliling) dan isi (luas).
          </li>
        </ul>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* H15: REFERENSI                                                             */
/* -------------------------------------------------------------------------- */
export const H15Referensi: React.FC = () => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5 shadow-xs">
      <div className="flex items-center gap-2 text-slate-900 pb-3 border-b border-slate-100">
        <FileText className="w-5 h-5 text-sky-700" aria-hidden="true" />
        <h3 className="text-lg font-bold">Referensi Materi & Sumber Produksi</h3>
      </div>
      <ol className="list-decimal list-inside space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
        <li>
          Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi RI.{' '}
          <em>Capaian Pembelajaran Mata Pelajaran Matematika Fase C (Kelas V–VI SD)</em>. Jakarta: Badan Standar, Kurikulum, dan Asesmen Pendidikan.
        </li>
        <li>
          Hobri, dkk. <em>Matematika untuk SD/MI Kelas V (Kurikulum Merdeka)</em>. Jakarta: Pusat Perbukuan Kemendikbudristek.
        </li>
        <li>
          Panduan Alat Peraga Taktil Matematika SD: Kertas berpetak satuan sama besar, pita pecahan/luas berukuran sama, serta karton timbul untuk mendukung keberagaman kebutuhan belajar murid.
        </li>
      </ol>
      <div className="pt-4 border-t border-slate-200 text-sm text-slate-600 flex flex-wrap gap-x-6 gap-y-2">
        <span>
          Pengembang: <strong className="text-slate-900">{MPI_IDENTITY.penulis}</strong>
        </span>
        <span>
          Instansi: <strong className="text-slate-900">{MPI_IDENTITY.instansi}</strong>
        </span>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* H16: SELESAI & SERTIFIKAT CETAK                                            */
/* -------------------------------------------------------------------------- */
export const H16Selesai: React.FC<{
  quizState: QuizState;
  design: H09DesignState;
  reflection: ReflectionState;
  visitedPages: Set<PageId>;
  onRestartAll: () => void;
  onNavigate: (page: PageId) => void;
}> = ({ quizState, design, reflection, visitedPages, onRestartAll, onNavigate }) => {
  const quizKeys: ('H11' | 'H12' | 'H13')[] = ['H11', 'H12', 'H13'];
  const correctCount = quizKeys.filter((k) => quizState[k]?.isCorrect).length;
  const answeredCount = quizKeys.filter((k) => quizState[k] !== null).length;

  return (
    <div className="space-y-6">
      {/* Certificate Framed Summary Banner */}
      <div className="bg-white border-2 border-slate-900 rounded-2xl p-2 shadow-xs">
        <div className="border border-slate-300 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-6 border-b border-slate-200">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-emerald-800 font-bold text-sm">
                <Award className="w-5 h-5" aria-hidden="true" />
                <span>Lembar Ringkasan Capaian Belajar</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {design.studentName.trim() || 'Peserta Didik Kelas 5 SD'}
              </h3>
              <p className="text-sm sm:text-base text-slate-600">
                {MPI_IDENTITY.judul} · {MPI_IDENTITY.instansi}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 no-print">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-sky-700 rounded-lg hover:bg-sky-800 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Cetak / Simpan Ringkasan</span>
              </button>
              <button
                type="button"
                onClick={onRestartAll}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Ulangi dari H01</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
              <div className="text-xs text-slate-500">Halaman Dipelajari</div>
              <div className="font-mono text-2xl font-bold text-slate-900 tabular-nums mt-1">
                {visitedPages.size} / {PAGE_SEQUENCE.length}
              </div>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5">
              <div className="text-xs text-emerald-900">Skor Kuis Awal (H11–H13)</div>
              <div className="font-mono text-2xl font-bold text-emerald-950 tabular-nums mt-1">
                {correctCount} / 3 benar
              </div>
              <div className="text-xs text-emerald-800 mt-1">
                {answeredCount === 3 ? 'Semua soal telah dikerjakan' : `${answeredCount} soal dikerjakan`}
              </div>
            </div>
            <div className="bg-sky-50 border border-sky-200 rounded-xl p-5">
              <div className="text-xs text-sky-900">Proyek Papan H09</div>
              <div className="font-mono text-2xl font-bold text-sky-950 tabular-nums mt-1">
                {design.selectedCells.length} / 24 petak
              </div>
              <div className="text-xs text-sky-800 mt-1">
                {design.partitionMode === 'half'
                  ? 'Pembagian 1/2 papan'
                  : design.partitionMode === 'quarter'
                  ? 'Pembagian 1/4 papan'
                  : 'Susunan mandiri murid'}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-base font-bold text-slate-900">Catatan Alasan H09</h4>
                <button
                  type="button"
                  onClick={() => onNavigate('H09')}
                  className="text-xs font-semibold text-sky-700 hover:underline no-print cursor-pointer"
                >
                  Ubah di H09
                </button>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed min-h-[56px]">
                {design.explanation.trim()
                  ? design.explanation
                  : 'Belum ada alasan tertulis (dapat disampaikan secara lisan dan diamati langsung oleh guru).'}
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-base font-bold text-slate-900">Refleksi Murid H14</h4>
                <button
                  type="button"
                  onClick={() => onNavigate('H14')}
                  className="text-xs font-semibold text-sky-700 hover:underline no-print cursor-pointer"
                >
                  Ubah di H14
                </button>
              </div>
              <div className="text-sm text-slate-700 leading-relaxed space-y-1.5">
                <div>
                  <strong>Status Pemahaman:</strong>{' '}
                  {reflection.confidence === 'paham'
                    ? 'Sudah Paham & Siap Menjelaskan'
                    : reflection.confidence === 'cukup'
                    ? 'Cukup Paham, Masih Perlu Latihan'
                    : reflection.confidence === 'perlu_bantuan'
                    ? 'Perlu Bimbingan Guru'
                    : 'Belum dipilih'}
                </div>
                <div>
                  <strong>Penjelasan:</strong> {reflection.note.trim() || 'Belum diisi.'}
                </div>
                {reflection.oralShared && (
                  <div className="inline-flex items-center gap-1.5 text-emerald-800 font-semibold text-xs pt-1">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Sudah disampaikan secara lisan di kelas.</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
            <span>Guru Kelas 5 · {MPI_IDENTITY.instansi}</span>
            <span className="font-bold text-slate-900">{MPI_IDENTITY.penulis}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
