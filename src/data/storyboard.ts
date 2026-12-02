import { PageId, PageMeta } from '../types/mpi';

export const MPI_IDENTITY = {
  judul: 'Keliling dan Luas Bangun Datar',
  subjudul: 'Memahami Tepi, Luas Permukaan, dan Bagian Sama Besar dengan Model Satuan Nyata',
  penulis: 'Lilis Eka Indrayani, S.Pd.',
  instansi: 'SDN Gunting II Sukorejo',
  mapel: 'Matematika',
  faseKelas: 'Fase C · Kelas 5 Sekolah Dasar',
  cpRujukan:
    'Capaian Pembelajaran Matematika Fase C (Elemen Pengukuran): Peserta didik dapat menentukan keliling dan luas berbagai bentuk bangun datar (segitiga, segiempat, dan segibanyak) serta gabungannya, dan menyelesaikan masalah yang berkaitan dalam kehidupan sehari-hari.',
  tujuanPembelajaran: [
    'Peserta didik mampu menentukan keliling dan luas bangun datar.',
    'Peserta didik mampu menyelesaikan masalah kontekstual yang berkaitan dengan keliling dan luas bangun datar.',
  ],
  catatanAlatPeraga:
    'Guru menyiapkan alat peraga nyata yang dapat diraba, seperti kertas berpetak, potongan karton persegi satuan, atau busa dengan batas pembagian timbul berukuran sama besar sesuai kebutuhan individual murid.',
};

export const PAGE_SEQUENCE: PageId[] = [
  'H01',
  'H02',
  'H03',
  'H04',
  'H05',
  'H06',
  'H07',
  'H07B',
  'H08',
  'H09',
  'H10',
  'H11',
  'H12',
  'H13',
  'H14',
  'H15',
  'H16',
];

export const PAGES_META: Record<PageId, PageMeta> = {
  H01: {
    id: 'H01',
    code: 'H01',
    title: 'Keliling dan Luas Bangun Datar',
    shortTitle: 'Sampul',
    section: 'pendahuluan',
    sectionLabel: 'Pendahuluan',
    readAloudText:
      'Keliling dan Luas Bangun Datar. Matematika Kelas 5 Sekolah Dasar. Disusun oleh Lilis Eka Indrayani, S.Pd., SDN Gunting II Sukorejo. Tekan Mulai Belajar untuk masuk ke Menu Utama.',
  },
  H02: {
    id: 'H02',
    code: 'H02',
    title: 'Menu Utama Pembelajaran',
    shortTitle: 'Menu',
    section: 'pendahuluan',
    sectionLabel: 'Menu',
    readAloudText:
      'Menu Utama Pembelajaran. Pilih halaman yang ingin dipelajari: Pendahuluan berisi Panduan dan Tujuan, Materi Inti dari Pemantik sampai Rangkuman, Kuis Latihan tiga soal, serta Penutup berisi Refleksi, Referensi, dan Selesai.',
  },
  H03: {
    id: 'H03',
    code: 'H03',
    title: 'Panduan Penggunaan dan Aksesibilitas',
    shortTitle: 'Panduan',
    section: 'pendahuluan',
    sectionLabel: 'Pendahuluan',
    readAloudText:
      'Panduan Penggunaan. Gunakan tombol Menu untuk ke H02, Kembali ke halaman sebelumnya, Lanjut ke halaman berikutnya, Coba Lagi untuk mengulang aktivitas pada halaman aktif, dan Selesai untuk menuju H16. Tombol Bacakan Teks membacakan teks layar secara persis tanpa menambah informasi tersembunyi. Semua model bangun datar menggunakan arsiran, garis tegas, dan label angka sehingga tidak mengandalkan warna saja. Guru juga menyiapkan alat peraga karton atau busa timbul yang dapat diraba.',
  },
  H04: {
    id: 'H04',
    code: 'H04',
    title: 'Capaian dan Tujuan Pembelajaran',
    shortTitle: 'Tujuan',
    section: 'pendahuluan',
    sectionLabel: 'Pendahuluan',
    readAloudText:
      'Capaian dan Tujuan Pembelajaran. Satu: Peserta didik mampu menentukan keliling dan luas bangun datar. Dua: Peserta didik mampu menyelesaikan masalah kontekstual yang berkaitan dengan keliling dan luas bangun datar.',
  },
  H05: {
    id: 'H05',
    code: 'H05',
    title: 'Pemantik: Mengapa Pagar dan Ubin Bisa Berbeda?',
    shortTitle: 'Pemantik',
    section: 'materi',
    sectionLabel: 'Materi Inti',
    readAloudText:
      'Pemantik. Sekolah memiliki dua petak taman yang dibentuk dari petak satuan berukuran sama. Taman A berukuran 4 petak kali 3 petak, sedangkan Taman B berukuran 6 petak kali 2 petak. Kedua taman membutuhkan jumlah ubin yang sama yaitu 12 petak satuan, tetapi panjang pagar di tepinya berbeda. Klik tombol Hitung Keliling dan Hitung Luas untuk membandingkannya.',
  },
  H06: {
    id: 'H06',
    code: 'H06',
    title: 'Makna Keliling, Luas, dan Pembagian Sama Besar',
    shortTitle: 'Makna Konsep',
    section: 'materi',
    sectionLabel: 'Materi Inti',
    readAloudText:
      'Makna Keliling dan Luas Bangun Datar. Keliling adalah jumlah panjang seluruh sisi terluar suatu bangun datar. Luas adalah banyaknya persegi satuan sama besar yang menutupi permukaan bangun tanpa celah. Pada segitiga, luasnya merupakan setengah dari luas persegi panjang dengan alas dan tinggi yang sama. Ubah ukuran sisi di panel kontrol untuk melihat perubahan keliling dan luas.',
  },
  H07: {
    id: 'H07',
    code: 'H07',
    title: 'Kesetaraan: Keseluruhan Sama Ukuran dan Bagian Sama Besar',
    shortTitle: 'Kesetaraan',
    section: 'materi',
    sectionLabel: 'Materi Inti',
    readAloudText:
      'Kesetaraan Model Bangun Datar dan Pita Satuan. Ketika membandingkan dua model bangun datar atau pita satuan, gunakan keseluruhan yang sama ukurannya dengan pembagian sama besar. Bangun 4 kali 4 dan bangun 8 kali 2 sama-sama memiliki luas 16 petak satuan. Demikian pula pada pita atau batang berukuran sama: 1 per 2 setara dengan 2 per 4 dan 3 per 6, sedangkan 2 per 3 setara dengan 4 per 6 karena bagian yang diwakili bernilai sama.',
  },
  H07B: {
    id: 'H07B',
    code: 'H07B',
    title: 'Demonstrasi Lipat Kertas dan Petak Satuan',
    shortTitle: 'Demonstrasi',
    section: 'materi',
    sectionLabel: 'Materi Inti',
    readAloudText:
      'Demonstrasi membagi dua kertas berukuran sama menjadi dua dan empat bagian sama besar. Kertas pertama dibagi 2 bagian sama besar menghasilkan 1 per 2. Kertas kedua yang berukuran sama dibagi 4 bagian sama besar menghasilkan 2 per 4 yang luas daerahnya sama persis dengan 1 per 2, serta bagian 1 per 4 sebagai seperempat luas keseluruhan.',
  },
  H08: {
    id: 'H08',
    code: 'H08',
    title: 'Bukan Contoh: Kesalahan yang Harus Dihindari',
    shortTitle: 'Bukan Contoh',
    section: 'materi',
    sectionLabel: 'Materi Inti',
    readAloudText:
      'Bukan Contoh. Perhatikan tiga kekeliruan umum dalam menentukan keliling dan luas. Pertama, menggunakan petak satuan yang ukurannya tidak sama besar. Kedua, ikut menghitung garis pembatas di dalam bangun saat mengukur keliling. Ketiga, membandingkan bagian dua kertas yang ukuran keseluruhannya berbeda.',
  },
  H09: {
    id: 'H09',
    code: 'H09',
    title: 'Penerapan: Rancang Papan Kebun Kelas Sama Besar',
    shortTitle: 'Penerapan',
    section: 'materi',
    sectionLabel: 'Materi Inti',
    readAloudText:
      'Penerapan Kontekstual. Gunakan papan berukuran sama 6 kali 4 yaitu 24 petak satuan. Pilih petak atau gunakan pola pembagian sama besar menjadi setengah atau seperempat bagian. Amati perubahan keliling dan luas, lalu tuliskan atau sampaikan secara lisan alasan mengapa bagian yang kamu buat bernilai sama.',
  },
  H10: {
    id: 'H10',
    code: 'H10',
    title: 'Rangkuman Keliling dan Luas Bangun Datar',
    shortTitle: 'Rangkuman',
    section: 'materi',
    sectionLabel: 'Materi Inti',
    readAloudText:
      'Rangkuman. Keliling persegi sama dengan 4 kali sisi. Luas persegi sama dengan sisi kali sisi. Keliling persegi panjang sama dengan 2 kali panjang tambah lebar. Luas persegi panjang sama dengan panjang kali lebar. Keliling segitiga adalah jumlah ketiga sisinya. Luas segitiga adalah setengah kali alas kali tinggi. Selalu gunakan satuan dan keseluruhan yang sama ukuran saat membandingkan model.',
  },
  H11: {
    id: 'H11',
    code: 'H11',
    title: 'Kuis 1 — Pilihan Tunggal',
    shortTitle: 'Kuis 1',
    section: 'kuis',
    sectionLabel: 'Kuis Pemahaman',
    readAloudText:
      'Kuis 1 Pilihan Tunggal. Papan mading kelas 5 SDN Gunting II berbentuk persegi panjang dengan panjang 8 petak satuan dan lebar 5 petak satuan. Berapakah keliling dan luas papan mading tersebut? Pilih satu jawaban yang paling tepat.',
  },
  H12: {
    id: 'H12',
    code: 'H12',
    title: 'Kuis 2 — Benar atau Salah',
    shortTitle: 'Kuis 2',
    section: 'kuis',
    sectionLabel: 'Kuis Pemahaman',
    readAloudText:
      'Kuis 2 Benar atau Salah. Perhatikan pernyataan berikut: Dua bangun datar yang dibentuk dari jumlah petak satuan sama besar selalu memiliki luas yang sama, dan kelilingnya juga pasti selalu sama. Tentukan apakah pernyataan ini Benar atau Salah.',
  },
  H13: {
    id: 'H13',
    code: 'H13',
    title: 'Kuis 3 — Isian Singkat',
    shortTitle: 'Kuis 3',
    section: 'kuis',
    sectionLabel: 'Kuis Pemahaman',
    readAloudText:
      'Kuis 3 Isian Singkat. Sebuah taman berbentuk persegi memiliki panjang sisi 7 meter. Berapakah luas taman tersebut dalam meter persegi? Ketik jawaban angkanya pada kotak isian.',
  },
  H14: {
    id: 'H14',
    code: 'H14',
    title: 'Refleksi Belajar dan Catatan Observasi',
    shortTitle: 'Refleksi',
    section: 'penutup',
    sectionLabel: 'Penutup',
    readAloudText:
      'Refleksi Belajar. Pilih tingkat pemahamanmu hari ini dan jelaskan dengan bahasamu sendiri bagaimana cara menentukan keliling, luas, dan memastikan dua bagian model bernilai sama besar.',
  },
  H15: {
    id: 'H15',
    code: 'H15',
    title: 'Referensi dan Sumber Produksi',
    shortTitle: 'Referensi',
    section: 'penutup',
    sectionLabel: 'Penutup',
    readAloudText:
      'Referensi dan Sumber Produksi. Sumber materi mengacu pada Capaian Pembelajaran Matematika Fase C Kurikulum Merdeka, Buku Siswa Matematika Kelas 5 SD, serta panduan alat peraga bangun datar dan pita pecahan sama besar.',
  },
  H16: {
    id: 'H16',
    code: 'H16',
    title: 'Selesai — Ringkasan Capaian Belajar',
    shortTitle: 'Selesai',
    section: 'penutup',
    sectionLabel: 'Penutup',
    readAloudText:
      'Pembelajaran Selesai. Terima kasih telah mengikuti pembelajaran Keliling dan Luas Bangun Datar bersama Ibu Lilis Eka Indrayani, S.Pd., SDN Gunting II Sukorejo. Kamu dapat mencetak ringkasan belajar atau mengulang materi melalui Menu.',
  },
};
