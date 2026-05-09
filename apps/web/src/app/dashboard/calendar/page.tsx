"use client";

import { useState } from "react";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export default function ContentCalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const daysInMonth = getDaysInMonth(currentDate.getFullYear(), currentDate.getMonth());
  const firstDay = getFirstDayOfMonth(currentDate.getFullYear(), currentDate.getMonth());

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: firstDay }, (_, i) => i);

  return (
    <div className="p-8 space-y-8 max-w-6xl">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold tracking-tight">Content Calendar</h2>
          <p className="text-zinc-500">Plan and visualize your automated social media schedule.</p>
        </div>
        
        <div className="flex items-center gap-4 bg-zinc-950 p-2 rounded-2xl border border-white/5">
          <button 
            onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() - 1)))}
            className="p-2 hover:bg-white/5 rounded-xl transition-all"
          >
            ⬅️
          </button>
          <span className="font-bold min-w-[120px] text-center">
            {MONTHS[currentDate.getMonth()]} {currentDate.getFullYear()}
          </span>
          <button 
            onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() + 1)))}
            className="p-2 hover:bg-white/5 rounded-xl transition-all"
          >
            ➡️
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-px bg-white/5 rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-purple-900/10">
        {DAYS.map(day => (
          <div key={day} className="bg-zinc-950 p-4 text-center text-xs font-bold text-zinc-500 uppercase tracking-widest border-b border-white/5">
            {day}
          </div>
        ))}
        
        {blanks.map(i => (
          <div key={`blank-${i}`} className="bg-black/50 aspect-square p-4" />
        ))}

        {days.map(day => (
          <div key={day} className="bg-zinc-950 aspect-square p-4 border border-white/5 hover:bg-white/5 transition-all group relative">
            <span className="text-sm font-medium text-zinc-500 group-hover:text-white transition-colors">{day}</span>
            
            {/* Mock Scheduled Content */}
            {day === 12 && (
              <div className="mt-2 p-1.5 rounded-lg bg-purple-600/20 border border-purple-500/30">
                <p className="text-[10px] font-bold text-purple-400 truncate">🎬 AI TikTok</p>
              </div>
            )}
            {day === 15 && (
              <div className="mt-2 p-1.5 rounded-lg bg-blue-600/20 border border-blue-500/30">
                <p className="text-[10px] font-bold text-blue-400 truncate">📸 IG Reel</p>
              </div>
            )}
            {day === 20 && (
              <div className="mt-2 p-1.5 rounded-lg bg-pink-600/20 border border-pink-500/30">
                <p className="text-[10px] font-bold text-pink-400 truncate">🐦 X Thread</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-zinc-950 border border-white/5 space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-purple-500" />
            <h4 className="font-bold text-sm">Upcoming Generations</h4>
          </div>
          <p className="text-2xl font-bold italic text-zinc-700 text-center py-4">3 Scheduled</p>
        </div>
        <div className="p-6 rounded-3xl bg-zinc-950 border border-white/5 space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <h4 className="font-bold text-sm">Active Campaigns</h4>
          </div>
          <p className="text-2xl font-bold italic text-zinc-700 text-center py-4">1 Running</p>
        </div>
        <button className="p-6 rounded-3xl bg-purple-600 hover:bg-purple-700 text-white font-bold transition-all flex flex-col items-center justify-center gap-2">
          <span className="text-2xl">➕</span>
          <span>Schedule New Post</span>
        </button>
      </div>
    </div>
  );
}
