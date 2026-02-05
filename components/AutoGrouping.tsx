
import React, { useState } from 'react';
import { LayoutGrid, Users, RefreshCw, Wand2, Download, FileText } from 'lucide-react';
import { Participant, Group } from '../types';

interface Props {
  participants: Participant[];
}

const AutoGrouping: React.FC<Props> = ({ participants }) => {
  const [groupSize, setGroupSize] = useState<number>(4);
  const [groups, setGroups] = useState<Group[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateGroups = () => {
    if (participants.length === 0) {
      alert('名單為空，請先匯入名單。');
      return;
    }
    
    setIsGenerating(true);
    
    // Shuffle logic
    const shuffled = [...participants].sort(() => Math.random() - 0.5);
    const numGroups = Math.ceil(shuffled.length / groupSize);
    const result: Group[] = [];

    const adjectives = ['創意', '熱血', '卓越', '智慧', '精英', '無敵', '進擊', '閃電', '極致', '夢幻'];
    const nouns = ['戰隊', '小組', '聯盟', '部落', '星際', '極光', '戰士', '開拓者', '智庫', '先鋒'];

    for (let i = 0; i < numGroups; i++) {
      const start = i * groupSize;
      const end = Math.min(start + groupSize, shuffled.length);
      const members = shuffled.slice(start, end);
      
      const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
      const n = nouns[Math.floor(Math.random() * nouns.length)];

      result.push({
        id: `group-${i}`,
        name: `${adj}${n}`,
        members
      });
    }

    // Delay a bit for "processing" feel
    setTimeout(() => {
      setGroups(result);
      setIsGenerating(false);
    }, 600);
  };

  const copyToClipboard = () => {
    const text = groups.map(g => {
        return `${g.name}:\n${g.members.map(m => m.name).join(', ')}`;
    }).join('\n\n');

    navigator.clipboard.writeText(text).then(() => {
        alert('分組結果已複製到剪貼簿！');
    });
  };

  const downloadCSV = () => {
    if (groups.length === 0) return;

    // CSV Header
    let csvContent = "\uFEFF組別,姓名\n"; // Added BOM for Excel Chinese support
    
    groups.forEach(group => {
      group.members.forEach(member => {
        csvContent += `${group.name},${member.name}\n`;
      });
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `分組結果_${new Date().toLocaleDateString()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Configuration */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex flex-col md:flex-row items-end gap-6">
          <div className="flex-1 space-y-2">
            <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
              <Users className="w-4 h-4 text-indigo-500" />
              設定每組人數 (目前總人數: {participants.length})
            </label>
            <input
              type="number"
              min="1"
              max={participants.length || 1}
              value={groupSize}
              onChange={(e) => setGroupSize(parseInt(e.target.value) || 1)}
              className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            />
          </div>
          
          <div className="flex gap-2">
            <button
                onClick={generateGroups}
                disabled={isGenerating || participants.length === 0}
                className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-bold py-3 px-8 rounded-xl flex items-center gap-2 transition-all shadow-md active:scale-95"
            >
                {isGenerating ? (
                    <RefreshCw className="w-5 h-5 animate-spin" />
                ) : (
                    <LayoutGrid className="w-5 h-5" />
                )}
                開始隨機分組
            </button>
            {groups.length > 0 && (
                <div className="flex gap-2">
                    <button
                        onClick={copyToClipboard}
                        className="border border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 p-3 rounded-xl transition-colors"
                        title="複製結果"
                    >
                        <Download className="w-5 h-5" />
                    </button>
                    <button
                        onClick={downloadCSV}
                        className="border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 p-3 rounded-xl transition-colors flex items-center gap-2 font-medium"
                        title="下載 CSV"
                    >
                        <FileText className="w-5 h-5" />
                        下載紀錄
                    </button>
                </div>
            )}
          </div>
        </div>
      </div>

      {/* Visualization */}
      {groups.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {groups.map((group, idx) => (
            <div 
              key={group.id} 
              className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow animate-slideIn"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <div className="bg-slate-50 border-b border-slate-100 px-5 py-3 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-0.5 rounded-full">
                        Team {idx + 1}
                    </span>
                    <h4 className="font-bold text-slate-700 flex items-center gap-1">
                        <Wand2 className="w-3.5 h-3.5 text-indigo-400" />
                        {group.name}
                    </h4>
                </div>
                <span className="text-xs text-slate-400">{group.members.length} 人</span>
              </div>
              <div className="p-5 flex flex-wrap gap-2">
                {group.members.map(member => (
                  <span 
                    key={member.id}
                    className="bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-sm text-slate-600 font-medium"
                  >
                    {member.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border-2 border-dashed border-slate-100 h-64 flex flex-col items-center justify-center text-slate-400">
           <Users className="w-12 h-12 mb-2 opacity-10" />
           <p>設定人數並點擊按鈕生成分組</p>
        </div>
      )}
    </div>
  );
};

export default AutoGrouping;
