export type DayOfWeek = 'ISNIN' | 'SELASA' | 'RABU' | 'KHAMIS' | 'JUMAAT';

export interface Teacher {
  id: string;
  shortName: string;
  fullName: string;
}

export interface PeriodSlot {
  subject: string;
  teacherId: string; // shortName as ID
}

// Map: ClassName -> Array of PeriodSlots (index 0 is Period 1, etc)
export type DailySchedule = Record<string, (PeriodSlot | null)[]>;

// Map: Day -> DailySchedule
export type MasterSchedule = Record<DayOfWeek, DailySchedule>;

export interface TimeSlot {
  id: number;
  label: string;
  start: string;
  end: string;
}

export interface ReliefAssignment {
  day: DayOfWeek;
  className: string;
  periodIndex: number;
  originalTeacherId: string;
  subject: string;
  replacementTeacherId: string | null;
  manualName?: string;
}
