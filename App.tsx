import React, { useState } from 'react';
import { DayOfWeek } from './types';
import { SCHEDULE } from './constants';
import TimetableTable from './components/TimetableTable';
import ReliefManager from './components/ReliefManager';
import TeacherList from './components/TeacherListModal';

const DAYS: DayOfWeek[] = ['ISNIN', 'SELASA', 'RABU', 'KHAMIS', 'JUMAAT'];

function App() {
  const [activeTab, setActiveTab] = useState<'timetable' | 'relief'>('relief');
  const [currentDay, setCurrentDay] = useState<DayOfWeek>('ISNIN');

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 font-sans pb-20">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center">
            <div>
                <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Sistem Relief SK Sungai Mador 2026</h1>
                <p className="text-blue-100 text-sm mt-1">Pengurusan Jadual & Guru Ganti Pintar</p>
            </div>
            
            <div className="mt-4 md:mt-0 flex gap-2">
                <button
                    onClick={() => setActiveTab('relief')}
                    className={`px-4 py-2 rounded-lg font-bold transition-all ${activeTab === 'relief' ? 'bg-white text-blue-900 shadow-lg' : 'bg-blue-800 text-blue-200 hover:bg-blue-600'}`}
                >
                    Sistem Relief
                </button>
                <button
                    onClick={() => setActiveTab('timetable')}
                    className={`px-4 py-2 rounded-lg font-bold transition-all ${activeTab === 'timetable' ? 'bg-white text-blue-900 shadow-lg' : 'bg-blue-800 text-blue-200 hover:bg-blue-600'}`}
                >
                    Jadual Induk
                </button>
            </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Day Selector */}
        <div className="flex flex-wrap gap-2 mb-6 justify-center md:justify-start">
            {DAYS.map(day => (
                <button
                    key={day}
                    onClick={() => setCurrentDay(day)}
                    className={`px-6 py-2 rounded-full font-bold text-sm shadow-sm transition-transform active:scale-95 ${
                        currentDay === day 
                        ? 'bg-orange-500 text-white ring-2 ring-orange-200 scale-105' 
                        : 'bg-white text-gray-600 hover:bg-gray-100'
                    }`}
                >
                    {day}
                </button>
            ))}
        </div>

        {/* Content Area */}
        {activeTab === 'timetable' ? (
            <div className="animate-fade-in">
                <div className="flex justify-between items-end mb-4">
                    <h2 className="text-2xl font-bold text-gray-800 border-l-4 border-blue-600 pl-3">
                        Jadual Induk: {currentDay}
                    </h2>
                </div>
                <TimetableTable day={currentDay} schedule={SCHEDULE[currentDay]} />
                <div className="mt-4 text-sm text-gray-500 italic">* Jadual dipaparkan berdasarkan data 2026 yang dimuat naik.</div>
            </div>
        ) : (
             <div className="animate-fade-in">
                <div className="mb-4">
                    <h2 className="text-2xl font-bold text-gray-800 border-l-4 border-red-500 pl-3">
                        Penjanaan Relief: {currentDay}
                    </h2>
                    <p className="text-gray-600 mt-2 text-sm">
                        Sistem akan menapis guru ganti berdasarkan: <br/>
                        1. Beban harian ≤ 5 waktu. <br/>
                        2. Tidak mengajar waktu sebelum & selepas (Gap protection). <br/>
                        3. Kekosongan jadual.
                    </p>
                </div>
                <ReliefManager currentDay={currentDay} />
            </div>
        )}

        {/* Teachers Reference Footer */}
        <TeacherList />

      </main>
    </div>
  );
}

export default App;
