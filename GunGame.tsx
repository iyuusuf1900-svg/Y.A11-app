
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { getGameTacticalAdvice } from '../services/geminiService';

const GunGame: React.FC = () => {
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [targets, setTargets] = useState<{ id: number; x: number; y: number; size: number }[]>([]);
  const [aiAdvice, setAiAdvice] = useState("Standing by for tactical briefing...");
  const [timeLeft, setTimeLeft] = useState(30);
  const [accuracy, setAccuracy] = useState(100);
  const totalShots = useRef(0);
  const hits = useRef(0);
  const gameContainerRef = useRef<HTMLDivElement>(null);

  const spawnTarget = useCallback(() => {
    if (!gameContainerRef.current) return;
    const { width, height } = gameContainerRef.current.getBoundingClientRect();
    const size = Math.random() * 40 + 30;
    const newTarget = {
      id: Date.now(),
      x: Math.random() * (width - size),
      y: Math.random() * (height - size),
      size
    };
    setTargets(prev => [...prev, newTarget]);

    // Auto-remove target after 1.5 seconds if not clicked
    setTimeout(() => {
      setTargets(prev => prev.filter(t => t.id !== newTarget.id));
    }, 1500);
  }, []);

  useEffect(() => {
    let timer: number;
    if (isPlaying && timeLeft > 0) {
      timer = window.setInterval(() => {
        setTimeLeft(prev => prev - 1);
        if (Math.random() > 0.6) spawnTarget();
      }, 1000);
    } else if (timeLeft === 0) {
      setIsPlaying(false);
      setAiAdvice("Session complete. Efficiency analyzed.");
    }
    return () => clearInterval(timer);
  }, [isPlaying, timeLeft, spawnTarget]);

  // AI Assistance Logic: Update advice every 10 points
  useEffect(() => {
    if (score > 0 && score % 10 === 0 && isPlaying) {
      const fetchAdvice = async () => {
        const advice = await getGameTacticalAdvice(score, accuracy, Math.floor(score / 20) + 1);
        setAiAdvice(advice || "Target acquisition optimal.");
      };
      fetchAdvice();
    }
  }, [score, isPlaying, accuracy]);

  const handleShot = (e: React.MouseEvent) => {
    if (!isPlaying) return;
    totalShots.current += 1;
    updateAccuracy();
  };

  const handleTargetHit = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isPlaying) return;
    hits.current += 1;
    setScore(prev => prev + 1);
    setTargets(prev => prev.filter(t => t.id !== id));
    updateAccuracy();
  };

  const updateAccuracy = () => {
    if (totalShots.current === 0) return;
    const acc = Math.round((hits.current / totalShots.current) * 100);
    setAccuracy(acc);
  };

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setIsPlaying(true);
    setTargets([]);
    totalShots.current = 0;
    hits.current = 0;
    setAccuracy(100);
    setAiAdvice("Tactical link established. Commencing Fire Max protocol.");
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 h-full flex flex-col">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-black text-white mb-2 tracking-tight">Fire Max</h2>
          <p className="text-slate-400 font-medium italic">Precision. Speed. yraza3 Synergy.</p>
        </div>
        <div className="flex space-x-6">
          <div className="text-right">
            <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em]">Score</p>
            <p className="text-2xl font-black text-purple-500">{score}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em]">Time</p>
            <p className={`text-2xl font-black ${timeLeft < 10 ? 'text-rose-500 animate-pulse' : 'text-white'}`}>{timeLeft}s</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em]">Accuracy</p>
            <p className="text-2xl font-black text-blue-500">{accuracy}%</p>
          </div>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 relative bg-slate-900 border-2 border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl cursor-crosshair group"
             ref={gameContainerRef}
             onClick={handleShot}>
          
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-500/5 via-transparent to-transparent pointer-events-none"></div>
          
          {!isPlaying && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-md z-20">
              <h3 className="text-5xl font-black text-white mb-6 tracking-tighter brand-gradient">FIRE MAX</h3>
              <p className="text-slate-400 mb-8 max-w-sm text-center font-medium">Test your focus and reaction speed. click the targets as they appear.</p>
              <button 
                onClick={startGame}
                className="bg-purple-600 hover:bg-purple-500 text-white font-black px-12 py-5 rounded-2xl transition-all shadow-xl shadow-purple-500/30 tracking-widest uppercase text-sm">
                INITIALIZE SESSION
              </button>
              {timeLeft === 0 && (
                <div className="mt-8 text-center animate-fade-in">
                  <p className="text-slate-500 font-bold uppercase tracking-[0.3em] text-[10px]">Final Results</p>
                  <p className="text-white text-xl font-bold mt-2">Score: {score} | Efficiency: {accuracy}%</p>
                </div>
              )}
            </div>
          )}

          {targets.map(target => (
            <div
              key={target.id}
              onClick={(e) => handleTargetHit(target.id, e)}
              style={{
                left: target.x,
                top: target.y,
                width: target.size,
                height: target.size,
              }}
              className="absolute bg-purple-600/20 border-2 border-purple-500 rounded-full flex items-center justify-center animate-ping-once transition-all active:scale-90 active:bg-blue-500/40"
            >
              <div className="w-1/2 h-1/2 bg-white/40 rounded-full blur-[2px]"></div>
              <div className="absolute inset-0 border border-white/10 rounded-full animate-pulse"></div>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 border border-white/5 p-6 rounded-3xl shadow-xl flex flex-col">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">yraza3 Tactical AI</p>
            </div>
            <div className="bg-slate-950/50 rounded-2xl p-5 border border-white/5 flex-1 italic">
              <p className="text-slate-300 font-medium leading-relaxed">
                "{aiAdvice}"
              </p>
            </div>
            <div className="mt-6">
               <p className="text-[10px] font-black uppercase tracking-widest text-slate-600 mb-2">System Status</p>
               <div className="space-y-2">
                 <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                   <div className="h-full bg-purple-600 transition-all duration-1000" style={{ width: `${(timeLeft/30)*100}%` }}></div>
                 </div>
                 <div className="flex justify-between text-[8px] font-black text-slate-500 uppercase">
                    <span>Power Link</span>
                    <span>{isPlaying ? 'ACTIVE' : 'IDLE'}</span>
                 </div>
               </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-900/20 to-purple-900/20 border border-purple-500/10 p-6 rounded-3xl">
             <h4 className="text-sm font-black text-white uppercase tracking-wider mb-3">Controls</h4>
             <ul className="text-xs text-slate-400 space-y-2 font-medium">
               <li className="flex items-center space-x-2">
                 <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                 <span>L-Click: Fire Kinetic Pulse</span>
               </li>
               <li className="flex items-center space-x-2">
                 <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                 <span>Target: Hit for +1 Data Point</span>
               </li>
             </ul>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes ping-once {
          0% { transform: scale(0.1); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-ping-once {
          animation: ping-once 0.2s cubic-bezier(0, 0, 0.2, 1);
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export default GunGame;
