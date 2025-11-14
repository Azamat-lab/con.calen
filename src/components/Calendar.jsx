
import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";

export default function CalendarApp() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [time, setTime] = useState(new Date());
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("calendar-notes");
    return saved ? JSON.parse(saved) : {};
  });
  const [noteInput, setNoteInput] = useState("");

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
      if (dayCounter > 0 && dayCounter <= daysInMonth) days.push(dayCounter);
      else days.push(null);
      dayCounter++;
    }
    weeks.push(days);
  }

  const getKey = (date) => `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;

  const handleDateClick = (day) => {
    if (!day) return;
    const newSelected = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    setSelectedDate(newSelected);
    const key = getKey(newSelected);
    setNoteInput(notes[key] || "");
  };

  const handleSaveNote = () => {
    const key = getKey(selectedDate);
    const newNotes = { ...notes, [key]: noteInput };
    setNotes(newNotes);
    localStorage.setItem("calendar-notes", JSON.stringify(newNotes));
    alert("Zametka saqlandi ✅");
  };

  const handleDeleteNote = () => {
    const key = getKey(selectedDate);
    const newNotes = { ...notes };
    delete newNotes[key];
    setNotes(newNotes);
    localStorage.setItem("calendar-notes", JSON.stringify(newNotes));
    setNoteInput("");
  };

  const changeMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + direction);
    setCurrentDate(newDate);
  };

  const monthNames = ["Yanvar","Fevral","Mart","Aprel","May","Iyun","Iyul","Avgust","Sentabr","Oktyabr","Noyabr","Dekabr"];
  const today = new Date();
  const isToday = (day) => day === today.getDate() && currentDate.getMonth() === today.getMonth() && currentDate.getFullYear() === today.getFullYear();
  const isSelected = (day) => day === selectedDate.getDate() && currentDate.getMonth() === selectedDate.getMonth() && currentDate.getFullYear() === selectedDate.getFullYear();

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
              {time.toLocaleTimeString('uz-UZ')}
            </div>
            <div className="text-purple-300 text-lg">
              {time.toLocaleDateString('uz-UZ', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </div>
          </div>

          {/* Calendar Body */}
          <div className="p-6">
            
            {/* Month Navigation */}
            <div className="flex items-center justify-between mb-6">
              <button onClick={() => changeMonth(-1)} className="bg-slate-700/50 hover:bg-slate-600/50 p-3 rounded-xl transition-all duration-200 transform hover:scale-110 active:scale-95 border border-slate-600/50">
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
              
              <button onClick={() => changeMonth(1)} className="bg-slate-700/50 hover:bg-slate-600/50 p-3 rounded-xl transition-all duration-200 transform hover:scale-110 active:scale-95 border border-slate-600/50">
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
              {weeks.flat().map((day, idx) => {
                if (!day) return <div key={idx} className="h-14"></div>;
                const key = getKey(new Date(currentDate.getFullYear(), currentDate.getMonth(), day));
                const hasNote = !!notes[key];
                return (
                  <button
                    key={idx}
                    onClick={() => handleDateClick(day)}
                    className={`
                      h-14 flex items-center justify-center rounded-xl font-semibold text-lg relative
                      ${isSelected(day) ? "bg-gradient-to-br from-purple-600 to-blue-600 text-white shadow-lg scale-105 ring-2 ring-purple-400" :
                        isToday(day) ? "bg-slate-700/70 text-white ring-2 ring-amber-400 hover:bg-slate-600/70" :
                        hasNote ? "bg-rose-600/50 text-white hover:bg-rose-500/50" :
                        "bg-slate-700/30 text-slate-300 hover:bg-slate-600/50 hover:text-white hover:scale-105"
                      }
                    `}
                  >
                    {day}
                    {hasNote && !isSelected(day) && (
                      <div className="absolute bottom-1 w-2 h-2 bg-amber-400 rounded-full"></div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Note Section */}
            <div className="mt-6 bg-gradient-to-r from-purple-600/10 to-blue-600/10 rounded-2xl p-4 border border-purple-500/20">
              <p className="text-purple-300 text-xs uppercase tracking-wider mb-1">
                Tanlangan Sana
              </p>
              <p className="text-white text-xl font-semibold mb-2">
                {selectedDate.toLocaleDateString('uz-UZ', { weekday:'long', day:'numeric', month:'long', year:'numeric' })}
              </p>
              <textarea
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="Zametka yozing..."
                className="w-full p-2 rounded-lg bg-slate-700 text-white resize-none mb-2"
              />
              <div className="flex gap-2">
                <button onClick={handleSaveNote} className="flex-1 bg-purple-600 hover:bg-purple-500 text-white py-2 rounded-lg font-bold">
                  Saqlash
                </button>
                <button onClick={handleDeleteNote} className="flex-1 bg-red-600 hover:bg-red-500 text-white py-2 rounded-lg font-bold">
                  O‘chirish
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
