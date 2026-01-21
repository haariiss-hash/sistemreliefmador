import { MasterSchedule, Teacher, TimeSlot } from './types';

export const TEACHERS: Teacher[] = [
  { id: 'Nara', shortName: 'Nara', fullName: 'Pn. Nara Anak Linting' },
  { id: 'Teo', shortName: 'Teo', fullName: 'En. Teo Hock Bing' },
  { id: 'Chia', shortName: 'Chia', fullName: 'Pn. Chia Meu Hung' },
  { id: 'Moh', shortName: 'Moh', fullName: 'Pn. Moh Mee Ngiik' },
  { id: 'Syahmi', shortName: 'Syahmi', fullName: 'En. Abang Muhammad Syahmi' },
  { id: 'Rabiah', shortName: 'Rabiah', fullName: 'Pn. Rabiah Bt Abdullah' },
  { id: 'Inggu', shortName: 'Inggu', fullName: 'En. Inggu Anak Wong' },
  { id: 'Ismail', shortName: 'Ismail', fullName: 'En. Ismail Bin Rambli' },
  { id: 'Haris', shortName: 'Haris', fullName: 'En. Mohamad Haris Bin Ishak' },
  { id: 'Mohamad', shortName: 'Mohamad', fullName: 'En. Mohamad Bin Suhaili' },
  { id: 'Nur Alya', shortName: 'Nur Alya', fullName: 'Pn. Nur Alya Elmiliana' },
  { id: 'Norhaida', shortName: 'Norhaida', fullName: 'Pn. Norhaida Bt Mohamad' },
  { id: 'Dahlia', shortName: 'Dahlia', fullName: 'Pn. Dahlia Anak Rimong' },
  { id: 'Fathi', shortName: 'Fathi', fullName: 'En. Fathi Bin Tar' },
];

export const PERIODS: TimeSlot[] = [
  { id: 1, label: '1', start: '07:20', end: '07:50' },
  { id: 2, label: '2', start: '07:50', end: '08:20' },
  { id: 3, label: '3', start: '08:20', end: '08:50' },
  { id: 4, label: '4', start: '08:50', end: '09:20' },
  { id: 5, label: '5', start: '09:20', end: '09:50' },
  { id: 6, label: '6', start: '10:10', end: '10:40' },
  { id: 7, label: '7', start: '10:40', end: '11:10' },
  { id: 8, label: '8', start: '11:10', end: '11:40' },
  { id: 9, label: '9', start: '11:40', end: '12:10' },
  { id: 10, label: '10', start: '12:10', end: '12:40' },
  { id: 11, label: '11', start: '12:40', end: '13:10' },
  { id: 12, label: '12', start: '13:10', end: '13:40' },
];

export const CLASSES = ['Tahun 1', 'Tahun 2', 'Tahun 3', 'Tahun 4', 'Tahun 5', 'Tahun 6'];

// Helper to create slot
const s = (subject: string, teacherId: string) => ({ subject, teacherId });

export const SCHEDULE: MasterSchedule = {
  ISNIN: {
    'Tahun 1': [
      s('BI', 'Teo'), s('BI', 'Teo'), s('BIB', 'Dahlia'), s('BIB', 'Dahlia'), s('PMZ', 'Chia'),
      s('BM', 'Nara'), s('BM', 'Nara'), s('BM', 'Nara'), s('MATH', 'Moh'), s('MATH', 'Moh'), null
    ],
    'Tahun 2': [
      s('BM', 'Chia'), s('BM', 'Chia'), s('BM', 'Chia'), s('MATH', 'Nara'), s('MATH', 'Nara'),
      s('SCN', 'Moh'), s('BI', 'Syahmi'), s('BI', 'Syahmi'), s('PMO', 'Rabiah'), s('PMO', 'Rabiah'), null
    ],
    'Tahun 3': [
      s('PMO', 'Moh'), s('PMO', 'Moh'), s('BI', 'Haris'), s('BI', 'Haris'), s('BIB', 'Nur Alya'),
      s('MATH', 'Mohamad'), s('MATH', 'Mohamad'), s('BM', 'Inggu'), s('BM', 'Inggu'), s('BM', 'Inggu'), null
    ],
    'Tahun 4': [
      s('BIB', 'Inggu'), s('BI', 'Syahmi'), s('BI', 'Syahmi'), s('BM', 'Rabiah'), s('BM', 'Rabiah'),
      s('PK', 'Nur Alya'), s('PMO', 'Fathi'), s('MATH', 'Ismail'), s('MATH', 'Ismail'), s('SCN', 'Chia'), s('SCN', 'Chia')
    ],
    'Tahun 5': [
      s('PK', 'Ismail'), s('BM', 'Nur Alya'), s('BM', 'Nur Alya'), s('SCN', 'Inggu'), s('SCN', 'Inggu'),
      s('PMO', 'Dahlia'), s('PMO', 'Dahlia'), s('BI', 'Teo'), s('BI', 'Teo'), s('MATH', 'Mohamad'), s('MATH', 'Mohamad')
    ],
    'Tahun 6': [
      s('BIB', 'Nara'), s('SCN', 'Norhaida'), s('SCN', 'Norhaida'), s('MATH', 'Ismail'), s('MATH', 'Ismail'),
      s('PMO', 'Norhaida'), s('PMO', 'Norhaida'), s('BI', 'Haris'), s('BI', 'Haris'), s('BM', 'Dahlia'), s('BM', 'Dahlia')
    ]
  },
  SELASA: {
    'Tahun 1': [
      s('PJ', 'Mohamad'), s('BM', 'Nara'), s('BM', 'Nara'), s('PMO', 'Moh'), s('PMO', 'Moh'),
      s('MATH', 'Moh'), s('MATH', 'Moh'), s('BI', 'Teo'), s('BI', 'Teo'), s('SCN', 'Chia'), s('SCN', 'Chia')
    ],
    'Tahun 2': [
      s('BI', 'Syahmi'), s('BI', 'Syahmi'), s('BM', 'Chia'), s('BM', 'Chia'), s('PJ', 'Rabiah'),
      s('MATH', 'Nara'), s('MATH', 'Nara'), s('PMZ', 'Syahmi'), s('BIB', 'Nara'), s('PMO', 'Rabiah'), s('PMO', 'Rabiah')
    ],
    'Tahun 3': [
      s('BM', 'Inggu'), s('BM', 'Inggu'), s('PJ', 'Ismail'), s('BIB', 'Nur Alya'), s('BIB', 'Nur Alya'),
      s('MATH', 'Mohamad'), s('MATH', 'Mohamad'), s('BI', 'Haris'), s('BI', 'Haris'), s('PMO', 'Moh'), s('PMO', 'Moh')
    ],
    'Tahun 4': [
      s('PJ', 'Nur Alya'), s('BM', 'Rabiah'), s('BM', 'Rabiah'), s('BIB', 'Inggu'), s('BIB', 'Inggu'),
      s('PSV', 'Chia'), s('PSV', 'Chia'), s('PMO', 'Fathi'), s('PMO', 'Fathi'), s('BI', 'Syahmi'), s('BI', 'Syahmi')
    ],
    'Tahun 5': [
      s('PJ', 'Ismail'), s('BI', 'Teo'), s('BI', 'Teo'), s('RBT', 'Haris'), s('RBT', 'Haris'),
      s('BIB', 'Inggu'), s('BIB', 'Inggu'), s('BM', 'Nur Alya'), s('BM', 'Nur Alya'), s('PMO', 'Dahlia'), s('PMO', 'Dahlia')
    ],
    'Tahun 6': [
      s('BI', 'Haris'), s('BI', 'Haris'), s('BM', 'Dahlia'), s('BM', 'Dahlia'), s('PJ', 'Ismail'),
      s('SCN', 'Norhaida'), s('SCN', 'Norhaida'), s('MATH', 'Ismail'), s('MATH', 'Ismail'), s('PMO', 'Norhaida'), s('PMO', 'Norhaida')
    ]
  },
  RABU: {
    // Note: Period 1 is Assembly. Data array starts from Period 2 implicitly in UI logic, 
    // but here we align indices. Index 0 = Period 1 (Assembly).
    'Tahun 1': [
      s('PERHIMPUNAN', 'NA'), s('BM', 'Nara'), s('BM', 'Nara'), s('BM', 'Nara'), s('SCN', 'Chia'),
      s('BIB', 'Dahlia'), s('BI', 'Teo'), s('BI', 'Teo'), s('PMO', 'Moh'), s('PMO', 'Moh'), null
    ],
    'Tahun 2': [
      s('PERHIMPUNAN', 'NA'), s('PMO', 'Rabiah'), s('PMO', 'Rabiah'), s('BI', 'Syahmi'), s('BI', 'Syahmi'),
      s('MATH', 'Nara'), s('MATH', 'Nara'), s('PK', 'Rabiah'), s('BM', 'Chia'), s('BM', 'Chia'), null
    ],
    'Tahun 3': [
      s('PERHIMPUNAN', 'NA'), s('SCN', 'Norhaida'), s('SCN', 'Norhaida'), s('PMO', 'Moh'), s('PMO', 'Moh'),
      s('BM', 'Inggu'), s('BM', 'Inggu'), s('BM', 'Inggu'), s('BI', 'Haris'), s('BI', 'Haris'), null
    ],
    'Tahun 4': [
      s('PERHIMPUNAN', 'NA'), s('SCN', 'Chia'), s('SCN', 'Chia'), s('MATH', 'Ismail'), s('MATH', 'Ismail'),
      s('BI', 'Syahmi'), s('BI', 'Syahmi'), s('PMO', 'Fathi'), s('PMO', 'Fathi'), s('BM', 'Rabiah'), s('BM', 'Rabiah')
    ],
    'Tahun 5': [
      s('PERHIMPUNAN', 'NA'), s('BI', 'Teo'), s('BI', 'Teo'), s('SCN', 'Inggu'), s('SCN', 'Inggu'),
      s('BM', 'Nur Alya'), s('BM', 'Nur Alya'), s('PMO', 'Dahlia'), s('PMO', 'Dahlia'), s('MATH', 'Mohamad'), s('MATH', 'Mohamad')
    ],
    'Tahun 6': [
      s('PERHIMPUNAN', 'NA'), s('BI', 'Haris'), s('BI', 'Haris'), s('BM', 'Dahlia'), s('BM', 'Dahlia'),
      s('MATH', 'Ismail'), s('MATH', 'Ismail'), s('PMO', 'Norhaida'), s('PMO', 'Norhaida'), s('SEJ', 'Teo'), s('SEJ', 'Teo')
    ]
  },
  KHAMIS: {
    'Tahun 1': [
      s('PK', 'Mohamad'), s('BM', 'Nara'), s('BM', 'Nara'), s('BI', 'Teo'), s('BI', 'Teo'),
      s('PMO', 'Moh'), s('PMO', 'Moh'), s('PSV', 'Chia'), s('PSV', 'Chia'), s('MATH', 'Moh'), s('MATH', 'Moh'), null
    ],
    'Tahun 2': [
      s('SCN', 'Moh'), s('SCN', 'Moh'), s('BM', 'Chia'), s('BM', 'Chia'), s('BM', 'Chia'),
      s('BIB', 'Nara'), s('BIB', 'Nara'), s('PSV', 'Inggu'), s('PSV', 'Inggu'), s('BI', 'Syahmi'), s('BI', 'Syahmi'), null
    ],
    'Tahun 3': [
      s('BM', 'Inggu'), s('BM', 'Inggu'), s('PK', 'Ismail'), s('PSV', 'Norhaida'), s('PSV', 'Norhaida'),
      s('BI', 'Haris'), s('BI', 'Haris'), s('MATH', 'Mohamad'), s('MATH', 'Mohamad'), s('SCN', 'Norhaida'), s('PMZ', 'Chia'), null
    ],
    'Tahun 4': [
      s('PMO', 'Fathi'), s('BI', 'Syahmi'), s('BI', 'Syahmi'), s('BM', 'Rabiah'), s('BM', 'Rabiah'),
      s('SEJ', 'Teo'), s('SEJ', 'Teo'), s('MATH', 'Ismail'), s('MATH', 'Ismail'), s('RBT', 'Dahlia'), s('RBT', 'Dahlia'), s('PMZ', 'Ismail')
    ],
    'Tahun 5': [
      s('PMZ', 'Ismail'), s('BM', 'Nur Alya'), s('BM', 'Nur Alya'), s('MATH', 'Mohamad'), s('MATH', 'Mohamad'),
      s('BIB', 'Inggu'), s('SEJ', 'Dahlia'), s('SEJ', 'Dahlia'), s('PSV', 'Rabiah'), s('PSV', 'Rabiah'), s('BI', 'Teo'), s('BI', 'Teo')
    ],
    'Tahun 6': [
      s('BI', 'Haris'), s('BI', 'Haris'), s('BM', 'Dahlia'), s('BM', 'Dahlia'), s('PK', 'Ismail'),
      s('PSV', 'Rabiah'), s('PSV', 'Rabiah'), s('PMZ', 'Syahmi'), s('RBT', 'Haris'), s('RBT', 'Haris'), s('BIB', 'Nara'), s('BIB', 'Nara')
    ]
  },
  JUMAAT: {
    'Tahun 1': [
      s('BM', 'Nara'), s('BM', 'Nara'), s('PJ', 'Mohamad'), s('PMO', 'Moh'), s('PMO', 'Moh'), s('BI', 'Teo'), s('BI', 'Teo'), null, null, null, null, null
    ],
    'Tahun 2': [
      s('PJ', 'Rabiah'), s('BM', 'Chia'), s('BM', 'Chia'), s('PMO', 'Rabiah'), s('PMO', 'Rabiah'), s('BI', 'Syahmi'), s('BI', 'Syahmi'), null, null, null, null, null
    ],
    'Tahun 3': [
      s('PJ', 'Ismail'), s('BI', 'Haris'), s('BI', 'Haris'), s('BM', 'Inggu'), s('BM', 'Inggu'), s('PMO', 'Moh'), s('PMO', 'Moh'), null, null, null, null, null
    ],
    'Tahun 4': [
      s('BI', 'Syahmi'), s('BI', 'Syahmi'), s('PMO', 'Fathi'), s('PMO', 'Fathi'), s('PJ', 'Nur Alya'), s('BM', 'Rabiah'), s('BM', 'Rabiah'), null, null, null, null, null
    ],
    'Tahun 5': [
      s('PMO', 'Dahlia'), s('PMO', 'Dahlia'), s('BI', 'Teo'), s('BI', 'Teo'), s('PJ', 'Ismail'), s('BM', 'Nur Alya'), s('BM', 'Nur Alya'), null, null, null, null, null
    ],
    'Tahun 6': [
      s('PMO', 'Norhaida'), s('PMO', 'Norhaida'), s('PJ', 'Ismail'), s('BM', 'Dahlia'), s('BM', 'Dahlia'), s('BI', 'Haris'), s('BI', 'Haris'), null, null, null, null, null
    ]
  }
};
