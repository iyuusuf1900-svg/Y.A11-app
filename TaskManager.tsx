
import React, { useState, useEffect } from 'react';
import { Task } from '../types';

const TaskManager: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('yraza3_tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [newTask, setNewTask] = useState('');
  const [category, setCategory] = useState<Task['category']>('Personal');

  useEffect(() => {
    localStorage.setItem('yraza3_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    const task: Task = {
      id: crypto.randomUUID(),
      title: newTask,
      completed: false,
      category,
      createdAt: Date.now(),
    };
    setTasks([task, ...tasks]);
    setNewTask('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const categoryColors = {
    Work: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    Personal: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    Urgent: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
    Health: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
  };

  return (
    <div className="max-w-4xl mx-auto">
      <header className="mb-10">
        <h2 className="text-5xl font-black text-white mb-2 tracking-tighter uppercase italic">Objective List</h2>
        <p className="text-slate-400 font-bold tracking-wide">Elite performance starts with organization.</p>
      </header>

      <form onSubmit={addTask} className="glass-panel p-8 rounded-[2rem] mb-10">
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="What's your next win?"
            className="flex-1 bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all text-lg font-medium"
          />
          <div className="flex gap-3">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as Task['category'])}
              className="bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none appearance-none cursor-pointer font-bold"
            >
              <option value="Work">Work</option>
              <option value="Personal">Personal</option>
              <option value="Urgent">Urgent</option>
              <option value="Health">Health</option>
            </select>
            <button
              type="submit"
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-black px-10 py-4 rounded-2xl transition-all shadow-xl shadow-purple-900/40 uppercase tracking-widest text-sm hover:scale-105"
            >
              Push
            </button>
          </div>
        </div>
      </form>

      <div className="space-y-4">
        {tasks.length === 0 ? (
          <div className="text-center py-24 glass-panel rounded-[2rem] border-dashed border-2 border-white/5">
            <div className="w-20 h-20 bg-purple-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
               <svg className="w-10 h-10 text-purple-500/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 13l4 4L19 7" />
               </svg>
            </div>
            <p className="text-slate-500 font-black uppercase tracking-[0.2em]">Pitch clear. No active tasks.</p>
          </div>
        ) : (
          tasks.map(task => (
            <div
              key={task.id}
              className={`group flex items-center justify-between p-6 glass-panel rounded-2xl transition-all ${task.completed ? 'opacity-40 grayscale' : 'hover:translate-x-2'}`}
            >
              <div className="flex items-center space-x-6">
                <button
                  onClick={() => toggleTask(task.id)}
                  className={`w-8 h-8 rounded-xl border-2 flex items-center justify-center transition-all ${task.completed ? 'bg-purple-600 border-purple-600 shadow-lg shadow-purple-500/50' : 'border-slate-700 hover:border-purple-500'}`}
                >
                  {task.completed && (
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </button>
                <div>
                  <h3 className={`text-xl font-bold tracking-tight ${task.completed ? 'line-through text-slate-500' : 'text-slate-100'}`}>{task.title}</h3>
                  <div className="flex items-center mt-2 space-x-3">
                    <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg border ${categoryColors[task.category]}`}>
                      {task.category}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => deleteTask(task.id)}
                className="opacity-0 group-hover:opacity-100 text-slate-600 hover:text-rose-500 p-3 rounded-xl hover:bg-rose-500/10 transition-all"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TaskManager;
