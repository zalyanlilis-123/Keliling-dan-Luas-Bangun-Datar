export type PageId =
  | 'H01'
  | 'H02'
  | 'H03'
  | 'H04'
  | 'H05'
  | 'H06'
  | 'H07'
  | 'H07B'
  | 'H08'
  | 'H09'
  | 'H10'
  | 'H11'
  | 'H12'
  | 'H13'
  | 'H14'
  | 'H15'
  | 'H16';

export type PageSection = 'pendahuluan' | 'materi' | 'kuis' | 'penutup';

export interface PageMeta {
  id: PageId;
  code: string;
  title: string;
  shortTitle: string;
  section: PageSection;
  sectionLabel: string;
  readAloudText: string;
}

export interface QuizAttempt {
  answer: string;
  isCorrect: boolean;
  attempts: number;
}

export interface QuizState {
  H11: QuizAttempt | null;
  H12: QuizAttempt | null;
  H13: QuizAttempt | null;
}

export interface H09DesignState {
  selectedCells: number[]; // indices 0..23 on a 6x4 grid
  partitionMode: 'none' | 'half' | 'quarter';
  explanation: string;
  studentName: string;
}

export interface ReflectionState {
  confidence: 'paham' | 'cukup' | 'perlu_bantuan' | '';
  note: string;
  oralShared: boolean;
}
