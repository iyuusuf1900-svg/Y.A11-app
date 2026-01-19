
import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { WorkoutLog } from '../types';

const WorkoutTracker: React.FC = () => {
  const [logs, setLogs] = useState<WorkoutLog[]>(() => {
    const saved = localStorage.getItem('yraza3_workouts');
    return saved ? JSON.parse(saved) : [];
  });

  const [form, setForm] = useState({ exercise: '', sets: 0, reps: 0, weight: 0 });

  useEffect(() => {
    localStorage.setItem('yraza3_workouts', JSON.stringify(logs));
  }, [logs]);

  const addLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.exercise) return;
    const log: WorkoutLog = {
      ...form,
      id: crypto.randomUUID(),
      date: new Date().toLocaleDateString(),
    };
    setLogs([log, ...logs]);
    setForm({ exercise: '', sets: 0, reps: 0, weight: 0 });
  };

  const chartData = logs.slice().reverse().map(log => ({
    date: log.date,
    volume: log.sets * log.reps * log.weight,
    exercise: log.exercise
  }));

  return (
    <div className="max-w-6xl mx-auto space-y-10">
      <header>
        <h2 className="text-4xl font-black text-white mb-2 tracking-tight">Performance</h2>
        <p className="text-slate-400 font-medium">Incremental progress is the only way to excellence.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <form onSubmit={addLog} className="bg-slate-900 border border-white/5 p-8 rounded-3xl shadow-2xl space-y-5">
            <h3 className="text-xl font-bold text-white mb-2">New Entry</h3>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Exercise</label>
              <input
                type="text"
                value={form.exercise}
                onChange={(e) => setForm({...form, exercise: e.target.value})}
                className="w-full bg-slate-950 border border-white/10 rounded-2xl px-5 py-3 text-white focus:ring-2 focus:ring-purple-500 focus:outline-none"
                placeholder="Squats, Pull-ups..."
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Sets</label>
                <input
                  type="number"
                  value={form.sets}
                  onChange={(e) => setForm({...form, sets: parseInt(e.target.value) || 0})}
                  className="w-full bg-slate-950 border border-white/10 rounded-2xl px-4 py-3 text-white text-center"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Reps</label>
                <input
                  type="number"
                  value={form.reps}
                  onChange={(e) => setForm({...form, reps: parseInt(e.target.value) || 0})}
                  className="w-full bg-slate-950 border border-white/10 rounded-2xl px-4 py-3 text-white text-center"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Weight</label>
                <input
                  type="number"
                  value={form.weight}
                  onChange={(e) => setForm({...form, weight: parseInt(e.target.value) || 0})}
                  className="w-full bg-slate-950 border border-white/10 rounded-2xl px-4 py-3 text-white text-center"
                />
              </div>
            </div>
            <button type="submit" className="w-full bg-purple-600 hover:bg-purple-500 text-white font-black py-4 rounded-2xl transition-all shadow-xl shadow-purple-900/30">
              LOG SESSION
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 bg-slate-900 border border-white/5 p-8 rounded-3xl shadow-2xl">
          <h3 className="text-xl font-bold text-white mb-8">Volume Analytics</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="date" stroke="#475569" fontSize={11} tickLine={false} axisLine={false} tickMargin={10} />
                <YAxis stroke="#475569" fontSize={11} tickLine={false} axisLine={false} tickMargin={10} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '16px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                  itemStyle={{ color: '#a78bfa', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="volume" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorVolume)" strokeWidth={4} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 border border-white/5 rounded-3xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-950/50">
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Date</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Activity</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Metrics</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 text-right">Volume</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-300">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-8 py-10 text-center text-slate-600 font-medium">No sessions logged yet.</td>
                </tr>
              ) : (
                logs.map(log => (
                  <tr key={log.id} className="hover:bg-white/5 transition-colors group">
                    <td className="px-8 py-5 text-sm font-medium opacity-60 group-hover:opacity-100">{log.date}</td>
                    <td className="px-8 py-5 font-bold text-white tracking-tight">{log.exercise}</td>
                    <td className="px-8 py-5 text-sm font-semibold text-slate-400">
                      {log.sets} × {log.reps} @ {log.weight}kg
                    </td>
                    <td className="px-8 py-5 text-right">
                      <span className="bg-purple-500/10 text-purple-400 px-3 py-1.5 rounded-lg text-xs font-bold ring-1 ring-purple-500/20">
                        {log.sets * log.reps * log.weight} KG
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default WorkoutTracker;
