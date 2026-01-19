
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import TaskManager from './components/TaskManager';
import WorkoutTracker from './components/WorkoutTracker';
import AIChat from './components/AIChat';
import ImageStudio from './components/ImageStudio';
import GunGame from './components/GunGame';
import Login from './components/Login';

interface User {
  name: string;
  email: string;
  avatar: string;
}

const Navigation = ({ user, onLogout }: { user: User, onLogout: () => void }) => {
  const location = useLocation();
  const activeClass = "bg-purple-600 text-white shadow-lg shadow-purple-500/60 scale-105";
  const inactiveClass = "text-slate-300 hover:text-white hover:bg-white/10 transition-all";

  const navItems = [
    { path: '/', label: 'Tasks', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4' },
    { path: '/workout', label: 'Workout', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
    { path: '/chat', label: 'yraza3 AI', icon: 'M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z' },
    { path: '/studio', label: 'Studio', icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z' },
    { path: '/game', label: 'Fire Max', icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 md:relative md:w-64 glass-nav md:min-h-screen p-4 z-[100] flex md:flex-col items-center md:items-stretch shadow-2xl">
      <div className="hidden md:block mb-10 px-2 mt-4 text-center">
        <h1 className="text-3xl font-black tracking-tighter brand-gradient drop-shadow-xl">yraza3</h1>
        <p className="text-slate-400 text-[9px] uppercase tracking-[0.4em] font-black mt-1">THE G.O.A.T. OS</p>
      </div>
      
      <div className="hidden md:flex items-center space-x-3 mb-8 px-2 bg-white/5 p-3 rounded-2xl border border-white/10">
        <img src={user.avatar} alt="Profile" className="w-10 h-10 rounded-xl" />
        <div className="flex-1 overflow-hidden">
          <p className="text-xs font-bold text-white truncate">{user.name}</p>
          <p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest truncate">ELITE MEMBER</p>
        </div>
      </div>

      <ul className="flex md:flex-col justify-around w-full md:space-y-4">
        {navItems.map((item) => (
          <li key={item.path}>
            <Link
              to={item.path}
              className={`flex flex-col md:flex-row items-center space-x-0 md:space-x-4 p-4 rounded-2xl transition-all hover-siuu ${location.pathname === item.path ? activeClass : inactiveClass}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d={item.icon} />
              </svg>
              <span className="text-[10px] md:text-sm font-bold mt-1 md:mt-0 tracking-widest uppercase">{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="hidden md:block mt-auto pb-4 px-2 space-y-3">
        <button 
          onClick={onLogout}
          className="w-full flex items-center justify-center space-x-2 p-3 rounded-xl text-rose-500 hover:bg-rose-500/10 transition-all font-bold text-xs uppercase tracking-widest"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          <span>Exit Arena</span>
        </button>
        <div className="p-5 rounded-2xl bg-white/10 border border-white/20 text-center backdrop-blur-md">
          <p className="text-[10px] font-black text-purple-400 uppercase tracking-widest mb-1">Mentality</p>
          <p className="text-xs font-bold text-white tracking-tight italic">"SIUUU TO SUCCESS"</p>
        </div>
      </div>
    </nav>
  );
};

const App = () => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('yraza3_user');
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogin = (newUser: User) => {
    setUser(newUser);
    localStorage.setItem('yraza3_user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('yraza3_user');
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Router>
      <div className="flex flex-col md:flex-row min-h-screen relative">
        <Navigation user={user} onLogout={handleLogout} />
        <main className="flex-1 p-4 md:p-12 pb-24 md:pb-12 overflow-y-auto z-20">
          <Routes>
            <Route path="/" element={<TaskManager />} />
            <Route path="/workout" element={<WorkoutTracker />} />
            <Route path="/chat" element={<AIChat />} />
            <Route path="/studio" element={<ImageStudio />} />
            <Route path="/game" element={<GunGame />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
