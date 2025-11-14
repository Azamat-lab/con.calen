import React from "react";
import Calculator from "./Calculator"; // sizning Calculator component
import CalendarApp from "./CalendarApp"; // sizning Calendar component

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-purple-950 to-rose-950 flex items-center justify-center p-4">
      
      {/* Container with max width */}
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Calculator Card */}
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl shadow-2xl border border-gray-700 overflow-hidden">
          <Calculator />
        </div>

        {/* Calendar Card */}
        <div className="bg-gradient-to-br from-gray-800/30 to-gray-900/30 rounded-3xl shadow-2xl border border-white/10 overflow-hidden">
          <CalendarApp />
        </div>

      </div>
    </div>
  );
}
