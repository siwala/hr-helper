
import React, { useState, useEffect } from 'react';
import { Users, Gift, LayoutGrid, ClipboardList } from 'lucide-react';
import ParticipantManager from './components/ParticipantManager';
import LuckyDraw from './components/LuckyDraw';
import AutoGrouping from './components/AutoGrouping';
import { Participant, View } from './types';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('list');
  const [participants, setParticipants] = useState<Participant[]>([]);

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('hr_participants');
    if (saved) {
      try {
        setParticipants(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved participants");
      }
    }
  }, []);

  // Save to local storage on change
  useEffect(() => {
    localStorage.setItem('hr_participants', JSON.stringify(participants));
  }, [participants]);

  const renderContent = () => {
    switch (activeView) {
      case 'list':
        return <ParticipantManager participants={participants} onUpdate={setParticipants} />;
      case 'raffle':
        return <LuckyDraw participants={participants} />;
      case 'grouping':
        return <AutoGrouping participants={participants} />;
      default:
        return <ParticipantManager participants={participants} onUpdate={setParticipants} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-indigo-700 text-white shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-lg">
              <Users className="text-indigo-700 w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">HR Pro Toolkit</h1>
              <p className="text-indigo-100 text-sm">抽籤與自動分組工具</p>
            </div>
          </div>
          
          <nav className="flex bg-indigo-800/50 rounded-xl p-1 backdrop-blur-sm">
            <button
              onClick={() => setActiveView('list')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${activeView === 'list' ? 'bg-white text-indigo-700 shadow-sm' : 'hover:bg-indigo-600/50'}`}
            >
              <ClipboardList className="w-4 h-4" />
              <span>名單管理</span>
            </button>
            <button
              onClick={() => setActiveView('raffle')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${activeView === 'raffle' ? 'bg-white text-indigo-700 shadow-sm' : 'hover:bg-indigo-600/50'}`}
            >
              <Gift className="w-4 h-4" />
              <span>獎品抽籤</span>
            </button>
            <button
              onClick={() => setActiveView('grouping')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${activeView === 'grouping' ? 'bg-white text-indigo-700 shadow-sm' : 'hover:bg-indigo-600/50'}`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span>自動分組</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 border-t py-6 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} HR Pro Toolkit. 效率、專業、公正。
        </div>
      </footer>
    </div>
  );
};

export default App;
