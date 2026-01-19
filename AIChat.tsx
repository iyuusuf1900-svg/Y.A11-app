
import React, { useState, useRef, useEffect } from 'react';
import { chatWithGemini } from '../services/geminiService';
import { ChatMessage } from '../types';

const AIChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: input,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: m.content
      }));
      const aiResponse = await chatWithGemini(input, history);
      
      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'model',
        content: aiResponse || "I couldn't generate a response.",
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-140px)] flex flex-col">
      <header className="mb-6">
        <h2 className="text-4xl font-black text-white mb-1 tracking-tight">Intelligence</h2>
        <p className="text-slate-400 font-medium">Augmenting human cognition through yraza3 AI.</p>
      </header>

      <div className="flex-1 bg-slate-900/50 backdrop-blur-xl rounded-[2.5rem] border border-white/5 shadow-2xl overflow-hidden flex flex-col relative">
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-8">
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-6 opacity-30">
              <div className="w-20 h-20 bg-purple-500/10 rounded-3xl flex items-center justify-center rotate-12 ring-1 ring-purple-500/20">
                <svg className="w-10 h-10 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-black text-white tracking-tight">yraza3 AI</p>
                <p className="text-sm text-slate-400 mt-2 max-w-xs mx-auto font-medium">Ready for briefing. How can I facilitate your productivity today?</p>
              </div>
            </div>
          )}
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-5 rounded-3xl ${
                m.role === 'user' 
                  ? 'bg-gradient-to-br from-purple-600 to-blue-600 text-white font-medium shadow-xl shadow-purple-900/10' 
                  : 'bg-slate-950/50 border border-white/10 text-slate-100 leading-relaxed font-medium'
              }`}>
                <p className="whitespace-pre-wrap">{m.content}</p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-slate-950/50 border border-white/10 p-5 rounded-2xl">
                <div className="flex space-x-2">
                  <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce" />
                  <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 bg-slate-950/40 backdrop-blur-md border-t border-white/5">
          <form onSubmit={handleSend} className="relative group">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Send instruction to AI..."
              className="w-full bg-slate-950 border border-white/10 rounded-2xl px-6 py-5 pr-16 text-white font-medium placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all shadow-inner"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className={`absolute right-3 top-3 p-3 rounded-xl transition-all ${
                input.trim() ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20' : 'text-slate-700'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AIChat;
