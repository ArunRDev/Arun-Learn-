export interface DayTask {
  dayNum: number;
  title: string;
  category: 'grammar' | 'vocabulary' | 'interview' | 'drill';
  taskDescription: string;
  youtubeUrl: string;
  tamilHint?: string;
  isCompleted?: boolean;
}

export interface MockQuestion {
  id: string;
  question: string;
  category: 'HR Round' | 'Behavioral' | 'Technical' | 'Cloud Basics' | 'UI/UX';
  hint: string;
  sampleAnswer: string;
}

export interface Phrase {
  english: string;
  tamilMeaning: string;
  usageContext: string;
}
