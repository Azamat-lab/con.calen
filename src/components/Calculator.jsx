import React, { useState } from "react";
import { Delete } from "lucide-react";

export default function Calculator() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
    setResult("");
  };

  const handleClear = () => {
    setInput("");
    setResult("");
  };

  const handleDelete = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  const handleEqual = () => {
    try {
      const calculated = eval(input).toString();
      setResult(calculated);
      setInput(calculated);
    } catch {
      setResult("Error");
    }
  };

  const buttons = [
    { value: "C", span: 1, color: "bg-red-500 hover:bg-red-400", action: handleClear },
    { value: "⌫", span: 1, color: "bg-orange-500 hover:bg-orange-400", action: handleDelete },
    { value: "/", span: 1, color: "bg-purple-500 hover:bg-purple-400", action: () => handleClick("/") },
    { value: "*", span: 1, color: "bg-purple-500 hover:bg-purple-400", action: () => handleClick("*") },
    { value: "7", span: 1, color: "bg-gray-700 hover:bg-gray-600", action: () => handleClick("7") },
    { value: "8", span: 1, color: "bg-gray-700 hover:bg-gray-600", action: () => handleClick("8") },
    { value: "9", span: 1, color: "bg-gray-700 hover:bg-gray-600", action: () => handleClick("9") },
    { value: "-", span: 1, color: "bg-purple-500 hover:bg-purple-400", action: () => handleClick("-") },
    { value: "4", span: 1, color: "bg-gray-700 hover:bg-gray-600", action: () => handleClick("4") },
    { value: "5", span: 1, color: "bg-gray-700 hover:bg-gray-600", action: () => handleClick("5") },
    { value: "6", span: 1, color: "bg-gray-700 hover:bg-gray-600", action: () => handleClick("6") },
    { value: "+", span: 1, color: "bg-purple-500 hover:bg-purple-400", action: () => handleClick("+") },
    { value: "1", span: 1, color: "bg-gray-700 hover:bg-gray-600", action: () => handleClick("1") },
    { value: "2", span: 1, color: "bg-gray-700 hover:bg-gray-600", action: () => handleClick("2") },
    { value: "3", span: 1, color: "bg-gray-700 hover:bg-gray-600", action: () => handleClick("3") },
    { value: "=", span: 1, color: "bg-green-500 hover:bg-green-400 row-span-2", action: handleEqual },
    { value: "0", span: 2, color: "bg-gray-700 hover:bg-gray-600 col-span-2", action: () => handleClick("0") },
    { value: ".", span: 1, color: "bg-gray-700 hover:bg-gray-600", action: () => handleClick(".") },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-3xl shadow-2xl border border-gray-700">
        
        {/* Display */}
        <div className="mb-6 bg-gray-950 rounded-2xl p-6 shadow-inner">
          <div className="text-right mb-2">
            <div className="text-gray-400 text-lg min-h-[28px] break-all">
              {input || "0"}
            </div>
            {result && (
              <div className="text-green-400 text-3xl font-bold mt-2">
                = {result}
              </div>
            )}
            {!result && (
              <div className="text-white text-4xl font-bold mt-2">
                {input || "0"}
              </div>
            )}
          </div>
        </div>

        {/* Buttons Grid */}
        <div className="grid grid-cols-4 gap-3">
          {buttons.map((btn, idx) => {
            // Handle the special case for equals button spanning 2 rows
            if (btn.value === "=") {
              return (
                <button
                  key={idx}
                  onClick={btn.action}
                  className={`${btn.color} text-white font-bold py-4 rounded-xl shadow-lg transform transition-all duration-200 hover:scale-105 active:scale-95 text-xl row-span-2`}
                >
                  {btn.value}
                </button>
              );
            }
            
            return (
              <button
                key={idx}
                onClick={btn.action}
                className={`${btn.color} text-white font-bold py-4 rounded-xl shadow-lg transform transition-all duration-200 hover:scale-105 active:scale-95 text-xl`}
              >
                {btn.value}
              </button>
            );
          })}
        </div>

        {/* Calculator Info */}
        <div className="mt-6 text-center">
          <p className="text-gray-500 text-sm">Modern Calculator</p>
        </div>
      </div>
    </div>
  );
}