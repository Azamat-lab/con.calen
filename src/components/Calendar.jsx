import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";

export default function CalendarApp() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const startDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const weeks = [];

  let dayCounter = 1 - (startDay === 0 ? 6 : startDay - 1);

  for (let week = 0; week < 6; week++) {
    const days = [];
    for (let day = 0; day < 7; day++) {
      if (dayCounter > 0 && dayCounter <= daysInMonth) {
        days.push(dayCounter);
      } else {
        days.push(null);
      }
      dayCounter++;
    }
    weeks.push(days);
  }

  const handleDateClick = (day) => {
    if (day) setSelectedDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), day));
  };

  const changeMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + direction);
    setCurrentDate(newDate);
  };

  const monthNames = [
    "Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun",
    "Iyul", "Avgust", "Sentabr", "Oktyabr", "Noyabr", "Dekabr"
  ];

  const today = new Date();
  const isToday = (day) => {
    return day === today.getDate() && 
           currentDate.getMonth() === today.getMonth() && 
           currentDate.getFullYear() === today.getFullYear();
  };

  const isSelected = (day) => {
    return day === selectedDate.getDate() && 
           currentDate.getMonth() === selectedDate.getMonth() &&
           currentDate.getFullYear() === selectedDate.getFullYear();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-950 via-purple-950 to-rose-950 p-4">
      <div className="max-w-lg w-full">
        
        {/* Main Card */}
        <div className="bg-gradient-to-br from-slate-800/30 to-slate-900/30 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/10 overflow-hidden">
          
          {/* Header with Time */}
          <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 backdrop-blur-sm p-8 text-center border-b border-white/10">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Calendar className="text-purple-400" size={32} />
              <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                Kalendar
              </h1>
            </div>
            <div className="text-6xl font-bold text-white tracking-tight mb-2">
              {time.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </div>
            <div className="text-purple-300 text-lg">
              {time.toLocaleDateString('uz-UZ', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </div>
          </div>

          {/* Calendar Body */}
          <div className="p-6">
            
            {/* Month Navigation */}
            <div className="flex items-center justify-between mb-6">
              <button 
                onClick={() => changeMonth(-1)}
                className="bg-slate-700/50 hover:bg-slate-600/50 p-3 rounded-xl transition-all duration-200 transform hover:scale-110 active:scale-95 border border-slate-600/50"
              >
                <ChevronLeft className="text-white" size={24} />
              </button>
              
              <div className="text-center">
                <h3 className="text-2xl font-bold text-white">
                  {monthNames[currentDate.getMonth()]}
                </h3>
                <p className="text-purple-300 text-sm">
                  {currentDate.getFullYear()}
                </p>
              </div>
              
              <button 
                onClick={() => changeMonth(1)}
                className="bg-slate-700/50 hover:bg-slate-600/50 p-3 rounded-xl transition-all duration-200 transform hover:scale-110 active:scale-95 border border-slate-600/50"
              >
                <ChevronRight className="text-white" size={24} />
              </button>
            </div>

            {/* Day Headers */}
            <div className="grid grid-cols-7 gap-2 mb-3">
              {["Dush", "Sesh", "Chor", "Pay", "Jum", "Shan", "Yak"].map((d) => (
                <div key={d} className="text-center text-purple-400 font-bold text-xs py-2">
                  {d}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-2">
              {weeks.flat().map((day, idx) => (
                <button
                  key={idx}
                  onClick={() => handleDateClick(day)}
                  disabled={!day}
                  className={`
                    h-14 flex items-center justify-center rounded-xl font-semibold text-lg
                    transition-all duration-200 relative
                    ${!day ? "invisible" : ""}
                    ${isSelected(day) 
                      ? "bg-gradient-to-br from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/50 scale-105 ring-2 ring-purple-400" 
                      : isToday(day)
                      ? "bg-slate-700/70 text-white ring-2 ring-amber-400 hover:bg-slate-600/70"
                      : "bg-slate-700/30 text-slate-300 hover:bg-slate-600/50 hover:text-white hover:scale-105"
                    }
                    ${day && !isSelected(day) ? "active:scale-95" : ""}
                  `}
                >
                  {day}
                  {isToday(day) && !isSelected(day) && (
                    <div className="absolute bottom-1 w-1 h-1 bg-amber-400 rounded-full"></div>
                  )}
                </button>
              ))}
            </div>

            {/* Selected Date Info */}
            <div className="mt-6 bg-gradient-to-r from-purple-600/10 to-blue-600/10 rounded-2xl p-4 border border-purple-500/20">
              <p className="text-purple-300 text-xs uppercase tracking-wider mb-1">
                Tanlangan Sana
              </p>
              <p className="text-white text-xl font-semibold">
                {selectedDate.toLocaleDateString('uz-UZ', { 
                  weekday: 'long', 
                  day: 'numeric', 
                  month: 'long', 
                  year: 'numeric' 
                })}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}