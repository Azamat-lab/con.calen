// import React, { useState } from "react";
// import { Trash2, Plus, CheckCircle2, Circle } from "lucide-react";

// export default function TodoApp() {
//   const [todos, setTodos] = useState([]);
//   const [input, setInput] = useState("");

//   const handleAddTodo = () => {
//     if (input.trim()) {
//       setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
//       setInput("");
//     }
//   };

//   const handleToggleTodo = (id) => {
//     setTodos(todos.map(todo => 
//       todo.id === id ? { ...todo, completed: !todo.completed } : todo
//     ));
//   };

//   const handleDeleteTodo = (id) => {
//     setTodos(todos.filter(todo => todo.id !== id));
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === 'Enter') {
//       handleAddTodo();
//     }
//   };

//   const completedCount = todos.filter(todo => todo.completed).length;
//   const totalCount = todos.length;

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-pink-950 flex items-center justify-center p-4">
//       <div className="max-w-2xl w-full bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 p-8">
        
//         {/* Header */}
//         <div className="text-center mb-8">
//           <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-2">
//             Todo List
//           </h1>
//           <p className="text-slate-400">
//             {completedCount} / {totalCount} tasks completed
//           </p>
//         </div>

//         {/* Input Section */}
//         <div className="flex gap-3 mb-6">
//           <input
//             type="text"
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             onKeyPress={handleKeyPress}
//             placeholder="Add a new task..."
//             className="flex-1 px-4 py-3 bg-slate-900/60 text-white rounded-xl border border-slate-700/50 focus:outline-none focus:border-purple-500/50 placeholder-slate-500"
//           />
//           <button
//             onClick={handleAddTodo}
//             className="bg-gradient-to-br from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg flex items-center gap-2"
//           >
//             <Plus size={20} />
//             Add
//           </button>
//         </div>

//         {/* Todo List */}
//         <div className="space-y-3 max-h-96 overflow-y-auto">
//           {todos.length === 0 ? (
//             <div className="text-center py-12 text-slate-500">
//               <p className="text-lg">No tasks yet!</p>
//               <p className="text-sm">Add your first task to get started.</p>
//             </div>
//           ) : (
//             todos.map((todo) => (
//               <div
//                 key={todo.id}
//                 className={`flex items-center gap-3 p-4 rounded-xl transition-all duration-200 ${
//                   todo.completed
//                     ? "bg-slate-700/30 border border-slate-600/30"
//                     : "bg-slate-800/50 border border-slate-700/50 hover:bg-slate-700/50"
//                 }`}
//               >
//                 <button
//                   onClick={() => handleToggleTodo(todo.id)}
//                   className="flex-shrink-0 transition-transform hover:scale-110"
//                 >
//                   {todo.completed ? (
//                     <CheckCircle2 className="text-green-400" size={24} />
//                   ) : (
//                     <Circle className="text-slate-500" size={24} />
//                   )}
//                 </button>
                
//                 <span
//                   className={`flex-1 text-lg ${
//                     todo.completed
//                       ? "text-slate-500 line-through"
//                       : "text-white"
//                   }`}
//                 >
//                   {todo.text}
//                 </span>
                
//                 <button
//                   onClick={() => handleDeleteTodo(todo.id)}
//                   className="flex-shrink-0 text-red-400 hover:text-red-300 transition-all hover:scale-110 active:scale-95"
//                 >
//                   <Trash2 size={20} />
//                 </button>
//               </div>
//             ))
//           )}
//         </div>

//         {/* Clear Completed Button */}
//         {completedCount > 0 && (
//           <button
//             onClick={() => setTodos(todos.filter(todo => !todo.completed))}
//             className="w-full mt-6 bg-red-600/20 hover:bg-red-600/30 text-red-400 py-3 rounded-xl font-semibold transition-all duration-200 border border-red-500/30"
//           >
//             Clear Completed ({completedCount})
//           </button>
//         )}
//       </div>
//     </div>
//   );
// }


import React, { useState } from "react";
import { Trash2, Plus, CheckCircle2, Circle, Truck } from "lucide-react";

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const handleAddTodo = () => {
    if (input.trim()) {
      setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
      setInput("");
    }
  };

  const handleToggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const handleDeleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddTodo();
    }
  };

  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-pink-950 flex items-center justify-center p-2">
      <div className="w-full px-4 max-w-md bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 p-6">

        {/* Header */}
        <div className="text-center mb-6 flex flex-col items-center">
          <Truck className="text-yellow-400 mb-2 animate-bounce" size={36} />
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-1">
            Todo List
          </h1>
          <p className="text-slate-400 text-sm">
            {completedCount} / {totalCount} tasks completed
          </p>
        </div>

        {/* Input Section */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Add a new task..."
            className="flex-1 px-3 py-2 bg-slate-900/60 text-white rounded-xl border border-slate-700/50 focus:outline-none focus:border-purple-500/50 placeholder-slate-500 text-sm"
          />
          <button
            onClick={handleAddTodo}
            className="bg-gradient-to-br from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-4 py-2 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg flex items-center gap-1 text-sm"
          >
            <Plus size={18} />
            Add
          </button>
        </div>

        {/* Todo List */}
        <div className="space-y-2 max-h-[400px] overflow-y-auto">
          {todos.length === 0 ? (
            <div className="text-center py-8 text-slate-500">
              <p className="text-base">No tasks yet!</p>
              <p className="text-xs">Add your first task to get started.</p>
            </div>
          ) : (
            todos.map((todo) => (
              <div
                key={todo.id}
                className={`flex items-center gap-2 p-3 rounded-xl transition-all duration-200 relative ${
                  todo.completed
                    ? "bg-slate-700/30 border border-slate-600/30"
                    : "bg-slate-800/50 border border-slate-700/50 hover:bg-slate-700/50"
                }`}
              >
                <button
                  onClick={() => handleToggleTodo(todo.id)}
                  className="flex-shrink-0 transition-transform hover:scale-110"
                >
                  {todo.completed ? (
                    <CheckCircle2 className="text-green-400" size={20} />
                  ) : (
                    <Circle className="text-slate-500" size={20} />
                  )}
                </button>

                <span
                  className={`flex-1 text-sm ${
                    todo.completed
                      ? "text-slate-500 line-through"
                      : "text-white"
                  }`}
                >
                  {todo.text}
                </span>

                <Truck
                  className={`flex-shrink-0 text-yellow-400 transition-transform duration-300 ${
                    todo.completed ? "animate-bounce" : "opacity-50"
                  }`}
                  size={20}
                />

                <button
                  onClick={() => handleDeleteTodo(todo.id)}
                  className="flex-shrink-0 text-red-400 hover:text-red-300 transition-all hover:scale-110 active:scale-95"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Clear Completed Button */}
        {completedCount > 0 && (
          <button
            onClick={() => setTodos(todos.filter(todo => !todo.completed))}
            className="w-full mt-4 bg-red-600/20 hover:bg-red-600/30 text-red-400 py-2 rounded-xl font-semibold transition-all duration-200 border border-red-500/30 text-sm"
          >
            Clear Completed ({completedCount})
          </button>
        )}
      </div>
    </div>
  );
}
