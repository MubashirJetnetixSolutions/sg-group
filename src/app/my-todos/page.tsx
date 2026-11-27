"use client";

import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { CheckSquare, Square, Plus, Trash2, Calendar, Flag } from "lucide-react";

interface Todo {
  id: string;
  text: string;
  due: string;
  priority: "High" | "Medium" | "Low";
  completed: boolean;
  category: string;
}

const initialTodos: Todo[] = [
  {
    id: "1",
    text: "Conduct technical interview screening with Hubert Gregory (Analyst)",
    due: "Today, 2:00 PM",
    priority: "High",
    completed: false,
    category: "Interview",
  },
  {
    id: "2",
    text: "Review revised design portfolio from John Willkinson (UX Designer)",
    due: "Today, 4:30 PM",
    priority: "High",
    completed: false,
    category: "Review",
  },
  {
    id: "3",
    text: "Send formal offer letter to Emily Lee (Developer)",
    due: "Tomorrow, 10:00 AM",
    priority: "Medium",
    completed: false,
    category: "Offer",
  },
  {
    id: "4",
    text: "Prepare weekly recruitment pipeline analytics report for executive team",
    due: "Thursday, 11:00 AM",
    priority: "Medium",
    completed: false,
    category: "Report",
  },
  {
    id: "5",
    text: "Review Glassdoor and LinkedIn applicant conversion rates (+24% growth)",
    due: "Yesterday",
    priority: "Low",
    completed: true,
    category: "Analytics",
  },
];

export default function MyTodosPage() {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [newText, setNewText] = useState("");

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const handleAdd = () => {
    if (!newText.trim()) return;
    const newTodo: Todo = {
      id: Date.now().toString(),
      text: newText,
      due: "Today",
      priority: "Medium",
      completed: false,
      category: "General",
    };
    setTodos([newTodo, ...todos]);
    setNewText("");
  };

  const pending = todos.filter((t) => !t.completed);
  const done = todos.filter((t) => t.completed);

  return (
    <div className="min-h-screen bg-[#EDF2F7] flex p-3 md:p-5 select-none font-sans">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 px-2 md:px-5">
        <Header
          title="My Todo's & Action Items"
          subtitle="Track and organize your day-to-day recruitment tasks and follow-ups"
        />

        {/* Add Todo Input */}
        <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex items-center gap-3 mb-6">
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            placeholder="Add a new recruitment task or candidate action..."
            className="flex-1 bg-transparent px-3 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            onClick={handleAdd}
            className="flex items-center gap-1.5 bg-slate-900 text-white text-xs font-bold px-5 py-2.5 rounded-2xl hover:bg-slate-800 transition-all shadow-sm"
          >
            <Plus className="w-4 h-4" />
            Add Task
          </button>
        </div>

        {/* Todo Groups */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Pending Tasks */}
          <div className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-slate-900">
                Active Tasks ({pending.length})
              </h3>
            </div>

            <div className="flex flex-col gap-3">
              {pending.map((todo) => (
                <div
                  key={todo.id}
                  className="p-3.5 rounded-2xl bg-slate-50/80 hover:bg-slate-100/70 border border-slate-100/80 transition-all flex items-start gap-3 group"
                >
                  <button
                    onClick={() => toggleTodo(todo.id)}
                    className="mt-0.5 text-slate-400 hover:text-slate-900 transition-colors"
                  >
                    <Square className="w-4 h-4" />
                  </button>

                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-800 leading-snug">
                      {todo.text}
                    </p>
                    <div className="flex items-center gap-2 mt-2 text-[10px] text-slate-400 font-semibold">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {todo.due}
                      </span>
                      <span>•</span>
                      <span
                        className={`px-2 py-0.5 rounded-full ${
                          todo.priority === "High"
                            ? "bg-rose-100 text-rose-700"
                            : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {todo.priority} Priority
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-rose-600 p-1 transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Completed Tasks */}
          <div className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-slate-900">
                Completed ({done.length})
              </h3>
            </div>

            <div className="flex flex-col gap-3">
              {done.map((todo) => (
                <div
                  key={todo.id}
                  className="p-3.5 rounded-2xl bg-slate-50/40 border border-slate-100 transition-all flex items-start gap-3 opacity-60 hover:opacity-100 group"
                >
                  <button
                    onClick={() => toggleTodo(todo.id)}
                    className="mt-0.5 text-emerald-600"
                  >
                    <CheckSquare className="w-4 h-4" />
                  </button>

                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-500 line-through leading-snug">
                      {todo.text}
                    </p>
                    <span className="text-[10px] text-emerald-600 font-semibold mt-1 block">
                      Completed
                    </span>
                  </div>

                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-rose-600 p-1 transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
