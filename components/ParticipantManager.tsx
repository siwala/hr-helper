
import React, { useState, useMemo } from 'react';
import { Upload, Plus, Trash2, UserPlus, Info, ClipboardList, Sparkles, UserCheck } from 'lucide-react';
import { Participant } from '../types';

interface Props {
  participants: Participant[];
  onUpdate: (list: Participant[]) => void;
}

const ParticipantManager: React.FC<Props> = ({ participants, onUpdate }) => {
  const [inputText, setInputText] = useState('');

  // 檢查重複項
  const duplicateCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    participants.forEach(p => {
      counts[p.name] = (counts[p.name] || 0) + 1;
    });
    return counts;
  }, [participants]);

  const hasDuplicates = useMemo(() => {
    // Fix: Explicitly cast Object.values results to number[] to avoid 'unknown' type error in some TS environments
    return (Object.values(duplicateCounts) as number[]).some(count => count > 1);
  }, [duplicateCounts]);

  const handleAddNames = () => {
    if (!inputText.trim()) return;
    
    const newNames = inputText
      .split(/[\n,]/)
      .map(n => n.trim())
      .filter(n => n.length > 0);
    
    const newParticipants: Participant[] = newNames.map(name => ({
      id: Math.random().toString(36).substr(2, 9),
      name
    }));

    onUpdate([...participants, ...newParticipants]);
    setInputText('');
  };

  const generateMockList = () => {
    const mockNames = [
      '陳志明', '林美玲', '王小華', '張峻豪', '李詩婷', 
      'David Wang', 'Emma Chen', '黃雅惠', '周杰倫', '蔡依林',
      '郭台銘', '張忠謀', '林志玲', '金城武', '劉德華',
      '陳曉明', '李大華', '王小美', '林美美', '重複測試人員'
    ];
    const duplicates = ['重複測試人員', '林美美']; // 故意加一點重複的
    const combined = [...mockNames, ...duplicates];
    
    const newParticipants: Participant[] = combined.map(name => ({
      id: Math.random().toString(36).substr(2, 9),
      name
    }));
    onUpdate([...participants, ...newParticipants]);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const rows = content.split('\n');
      const newParticipants: Participant[] = rows
        .map(row => row.trim())
        .filter(row => row.length > 0)
        .map(name => ({
          id: Math.random().toString(36).substr(2, 9),
          name: name.replace(/"/g, '') // Remove potential CSV quotes
        }));
      onUpdate([...participants, ...newParticipants]);
    };
    reader.readAsText(file);
    e.target.value = ''; 
  };

  const clearAll = () => {
    if (confirm('確定要清空所有名單嗎？')) {
      onUpdate([]);
    }
  };

  const removeDuplicates = () => {
    const seen = new Set();
    const uniqueList = participants.filter(p => {
      if (seen.has(p.name)) return false;
      seen.add(p.name);
      return true;
    });
    onUpdate(uniqueList);
  };

  const removeParticipant = (id: string) => {
    onUpdate(participants.filter(p => p.id !== id));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fadeIn">
      {/* Input Section */}
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-indigo-600" />
            匯入名單
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">貼上姓名 (以換行或逗號分隔)</label>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="例如：&#10;王小明&#10;李大華&#10;陳曉玲"
                className="w-full h-32 p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none resize-none"
              />
              <div className="grid grid-cols-2 gap-2 mt-2">
                <button
                  onClick={handleAddNames}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-xl flex items-center justify-center gap-2 transition-colors text-sm font-medium"
                >
                  <Plus className="w-4 h-4" /> 新增至名單
                </button>
                <button
                  onClick={generateMockList}
                  className="bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 py-2 rounded-xl flex items-center justify-center gap-2 transition-colors text-sm font-medium"
                >
                  <Sparkles className="w-4 h-4" /> 生成範例
                </button>
              </div>
            </div>

            <div className="relative pt-4">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-slate-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-2 text-slate-400">或</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">上傳 CSV / 檔案</label>
              <div className="flex items-center justify-center w-full">
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-slate-300 border-dashed rounded-xl cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-8 h-8 mb-3 text-slate-400" />
                    <p className="mb-2 text-sm text-slate-500 font-semibold">點擊上傳檔案</p>
                    <p className="text-xs text-slate-400">CSV 或 文字檔 (UTF-8)</p>
                  </div>
                  <input type="file" className="hidden" accept=".csv,.txt" onChange={handleFileUpload} />
                </label>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
          <div className="flex gap-3">
            <Info className="w-5 h-5 text-indigo-500 shrink-0" />
            <p className="text-sm text-indigo-700">
              提示：您可以直接從 Excel 複製姓名欄位後貼上到輸入框。
            </p>
          </div>
        </div>
      </div>

      {/* List Section */}
      <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 min-h-[400px]">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            目前名單 ({participants.length} 人)
          </h2>
          <div className="flex gap-4">
            {hasDuplicates && (
              <button
                onClick={removeDuplicates}
                className="text-amber-600 hover:text-amber-700 text-sm font-bold flex items-center gap-1 transition-colors bg-amber-50 px-3 py-1 rounded-lg border border-amber-200"
              >
                <UserCheck className="w-4 h-4" /> 移除重複項
              </button>
            )}
            {participants.length > 0 && (
              <button
                onClick={clearAll}
                className="text-red-500 hover:text-red-700 text-sm font-medium flex items-center gap-1 transition-colors"
              >
                <Trash2 className="w-4 h-4" /> 全部清空
              </button>
            )}
          </div>
        </div>

        {participants.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-slate-400 border-2 border-dashed border-slate-100 rounded-xl">
            <ClipboardList className="w-12 h-12 mb-2 opacity-20" />
            <p>尚未匯入任何名單</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 overflow-y-auto max-h-[600px] pr-2">
            {participants.map((p) => {
              const isDuplicate = duplicateCounts[p.name] > 1;
              return (
                <div
                  key={p.id}
                  className={`group flex justify-between items-center px-3 py-2 rounded-lg border transition-all ${
                    isDuplicate 
                    ? 'bg-amber-50 border-amber-200 hover:bg-amber-100' 
                    : 'bg-slate-50 border-slate-100 hover:bg-indigo-50 hover:border-indigo-200'
                  }`}
                >
                  <div className="flex flex-col min-w-0">
                    <span className="text-slate-700 truncate font-medium">{p.name}</span>
                    {isDuplicate && <span className="text-[10px] text-amber-600 font-bold uppercase">重複</span>}
                  </div>
                  <button
                    onClick={() => removeParticipant(p.id)}
                    className="text-slate-300 group-hover:text-red-400 transition-colors p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ParticipantManager;
