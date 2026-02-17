
export interface Task {
  id: string;
  title: string;
  completed: boolean;
  category: 'daily' | 'monthly';
}

export interface JournalEntry {
  date: string;
  mood: string;
  goodThing: string;
  improvement: string;
  gratitude: string;
  note: string;
}

export interface QuranLog {
  day: number;
  juz: number;
  surah: string;
  lastVerse: string;
  reflection: string;
  completed: boolean;
}

export interface PrayerData {
  name: string;
  time: string;
  completed: boolean;
  isSunnah: boolean;
}

export interface AppState {
  tasks: Task[];
  journal: JournalEntry[];
  quranLogs: QuranLog[];
  prayers: PrayerData[];
  habits: {
    brain: {
      noNegativeTalk: boolean;
      read10Min: boolean;
      noOverthinking: boolean;
    };
    body: {
      water8Glasses: number;
      shower2x: boolean;
      skincare: boolean;
      enoughSleep: boolean;
    };
  };
}
