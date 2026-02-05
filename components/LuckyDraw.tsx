
import React, { useState, useEffect, useRef } from 'react';
import { Gift, RotateCcw, Play, Trophy, UserCheck } from 'lucide-react';
import confetti from 'https://cdn.skypack.dev/canvas-confetti';
import { Participant } from '../types';

interface Props {
  participants: Participant[];
}

const LuckyDraw: React.FC<Props> = ({ participants }) => {
  const [availableList, setAvailableList] = useState<Participant[]>([...participants]);
  const [winners, setWinners] = useState<Participant[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [rollingName, setRollingName] = useState<string | null>(null);
  const [allowRepeat, setAllowRepeat] = useState(false);
  
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    // If original participants change, we might want to reset the available list
    // Only reset if available list is currently empty or contains people no longer in the list
    setAvailableList(prev => {
      const existingIds = new Set(participants.map(p => p.id));
      return participants.filter(p => !winners.find(w => w.id === p.id) || allowRepeat);
    });
  }, [participants, allowRepeat, winners]);

  const triggerConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#4f46e5', '#818cf8', '#c7d2fe']
    });
  };

  const startDraw = () => {
    if (availableList.length === 0) {
      alert('所有人都已經中獎或名單為空！');
      return;
    }
    if (isDrawing) return;

    setIsDrawing(true);
    let count = 0;
    const maxCycles = 30; // Number of "flashes" before stopping

    const roll = () => {
      const randomIndex = Math.floor(Math.random() * availableList.length);
      setRollingName(availableList[randomIndex].name);
      
      count++;
      if (count < maxCycles) {
        timerRef.current = window.setTimeout(roll, 50 + (count * 5)); // Gradually slow down
      } else {
        const winner = availableList[randomIndex];
        setWinners(prev => [winner, ...prev]);
        if (!allowRepeat) {
          setAvailableList(prev => prev.filter(p => p.id !== winner.id));
        }
        setIsDrawing(false);
        setRollingName(null);
        triggerConfetti();
      }
    };

    roll();
  };

  const resetDraw = () => {
    if (confirm('確定要重置所有中獎記錄嗎？')) {
      setWinners([]);
      setAvailableList([...participants]);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
      {/* Main Display Area */}
      <div className="bg-white rounded-3xl shadow-xl border border-indigo-100 overflow-hidden">
        <div className="bg-indigo-600 px-8 py-10 text-center relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <Gift className="w-64 h-64 -right-10 -bottom-10 absolute rotate-12" />
            </div>

            <h2 className="text-white/80 text-lg mb-2 font-medium">LUCKY DRAW</h2>
            <div className="h-24 flex items-center justify-center">
                {isDrawing ? (
                    <span className="text-5xl md:text-7xl font-black text-white tracking-widest animate-pulse">
                        {rollingName}
                    </span>
                ) : winners.length > 0 ? (
                    <div className="flex flex-col items-center">
                        <span className="text-white/60 text-sm mb-1">恭喜中獎！</span>
                        <span className="text-5xl md:text-6xl font-black text-white">
                            {winners[0].name}
                        </span>
                    </div>
                ) : (
                    <span className="text-3xl font-bold text-white/40">準備開始抽獎</span>
                )}
            </div>
        </div>

        <div className="p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                    <label className="flex items-center gap-2 cursor-pointer group">
                        <div className={`w-12 h-6 rounded-full transition-colors relative ${allowRepeat ? 'bg-indigo-500' : 'bg-slate-200'}`}>
                            <input 
                                type="checkbox" 
                                className="hidden" 
                                checked={allowRepeat} 
                                onChange={(e) => setAllowRepeat(e.target.checked)}
                            />
                            <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${allowRepeat ? 'translate-x-6' : ''}`}></div>
                        </div>
                        <span className="text-slate-600 font-medium">重複抽獎</span>
                    </label>
                    <div className="text-slate-400 text-sm">
                        剩餘參賽者：<span className="text-indigo-600 font-bold">{availableList.length}</span>
                    </div>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={resetDraw}
                        className="p-4 border border-slate-200 rounded-2xl hover:bg-slate-50 transition-colors text-slate-500"
                        title="重置"
                    >
                        <RotateCcw className="w-6 h-6" />
                    </button>
                    <button
                        onClick={startDraw}
                        disabled={isDrawing || availableList.length === 0}
                        className={`flex items-center gap-2 px-10 py-4 rounded-2xl text-white font-bold text-lg shadow-lg transition-all ${isDrawing || availableList.length === 0 ? 'bg-slate-300 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 hover:scale-105 active:scale-95'}`}
                    >
                        {isDrawing ? '正在抽取...' : (
                            <>
                                <Play className="w-6 h-6 fill-current" />
                                立即抽獎
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
      </div>

      {/* Winners List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <h3 className="text-lg font-semibold mb-6 flex items-center gap-2 text-slate-800">
            <Trophy className="w-5 h-5 text-amber-500" />
            中獎名單 (共 {winners.length} 位)
        </h3>
        {winners.length === 0 ? (
            <div className="text-center py-10 text-slate-400">
                尚未有人中獎，趕快點擊按鈕試試手氣！
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {winners.map((winner, idx) => (
                    <div 
                        key={`${winner.id}-${idx}`}
                        className="flex items-center justify-between p-4 bg-amber-50 rounded-xl border border-amber-100 animate-slideIn"
                    >
                        <div className="flex items-center gap-3">
                            <div className="bg-amber-400 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">
                                {winners.length - idx}
                            </div>
                            <span className="font-bold text-slate-700">{winner.name}</span>
                        </div>
                        <UserCheck className="w-4 h-4 text-amber-500" />
                    </div>
                ))}
            </div>
        )}
      </div>
    </div>
  );
};

export default LuckyDraw;
