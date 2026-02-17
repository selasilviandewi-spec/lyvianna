
import React, { useState, useEffect } from 'react';
import { 
  Home, 
  BookOpen, 
  CalendarCheck, 
  Heart, 
  PenTool, 
  Clock,
  Sparkles,
  Settings,
  ChevronRight,
  Plus,
  Trash2,
  CheckCircle2,
  Circle,
  Moon,
  Sun,
  Droplets,
  Brain,
  Star
} from 'lucide-react';
import { AppState, Task, JournalEntry, QuranLog, PrayerData } from './types';
import { INITIAL_TASKS, MONTHLY_GOALS, RAMADAN_QUOTES, MOODS, PRAYER_NAMES } from './constants';
import { UstadzahAssistant } from './components/UstadzahAssistant';

const STORAGE_KEY = 'nur_ramadan_data_v1';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'prayers' | 'quran' | 'tasks' | 'journal' | 'habits'>('home');
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
    return {
      tasks: INITIAL_TASKS,
      journal: [],
      quranLogs: Array.from({ length: 30 }, (_, i) => ({
        day: i + 1,
        juz: i + 1,
        surah: '',
        lastVerse: '',
        reflection: '',
        completed: false
      })),
      prayers: PRAYER_NAMES.map(p => ({ 
        ...p, 
        time: p.isSunnah ? '--:--' : ['04:45', '12:05', '15:15', '18:10', '19:20'][PRAYER_NAMES.indexOf(p)] || '00:00',
        completed: false 
      })),
      habits: {
        brain: { noNegativeTalk: false, read10Min: false, noOverthinking: false },
        body: { water8Glasses: 0, shower2x: false, skincare: false, enoughSleep: false }
      }
    };
  });

  const [quote, setQuote] = useState(RAMADAN_QUOTES[0]);
  const [ramadanDay] = useState(12); // Mocked for UI
  const [eidCountdown] = useState(18); // Mocked for UI

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    setQuote(RAMADAN_QUOTES[Math.floor(Math.random() * RAMADAN_QUOTES.length)]);
  }, []);

  // Handlers
  const toggleTask = (id: string) => {
    setState(prev => ({
      ...prev,
      tasks: prev.tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    }));
  };

  const addTask = (title: string, category: 'daily' | 'monthly' = 'daily') => {
    const newTask: Task = { id: Date.now().toString(), title, completed: false, category };
    setState(prev => ({ ...prev, tasks: [...prev.tasks, newTask] }));
  };

  const deleteTask = (id: string) => {
    setState(prev => ({ ...prev, tasks: prev.tasks.filter(t => t.id !== id) }));
  };

  const updateQuranLog = (day: number, data: Partial<QuranLog>) => {
    setState(prev => ({
      ...prev,
      quranLogs: prev.quranLogs.map(log => log.day === day ? { ...log, ...data } : log)
    }));
  };

  const addJournalEntry = (entry: JournalEntry) => {
    setState(prev => ({ ...prev, journal: [entry, ...prev.journal] }));
  };

  // Fix: Added missing updateHabit function to resolve undefined error in habits view
  const updateHabit = (category: 'brain' | 'body', habit: string, value: any) => {
    setState(prev => ({
      ...prev,
      habits: {
        ...prev.habits,
        [category]: {
          ...(prev.habits as any)[category],
          [habit]: value
        }
      }
    }));
  };

  // Views
  const HomeView = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="relative overflow-hidden bg-white/70 backdrop-blur-md p-8 rounded-[2.5rem] border border-pink-100 shadow-sm text-center">
        <div className="absolute top-4 right-6 text-pink-200 animate-pulse"><Star size={20} fill="currentColor"/></div>
        <div className="absolute bottom-4 left-6 text-pink-200 rotate-12 floating"><Moon size={24} fill="currentColor"/></div>
        
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-pink-300 mb-2">Ramadan Kareem</h2>
        <div className="mb-6">
          <span className="text-6xl font-black text-pink-500 tracking-tight">Day {ramadanDay}</span>
          <p className="text-gray-400 mt-2 font-medium">12 Ramadan 1446 H | March 2025</p>
        </div>
        <div className="inline-flex bg-pink-50 px-6 py-2 rounded-full text-pink-500 text-sm font-bold shadow-inner border border-pink-100/50">
          {eidCountdown} Days to Eid ✨
        </div>
      </div>

      <div className="bg-gradient-to-br from-pink-100/50 to-white p-6 rounded-[2rem] border-l-8 border-pink-400 text-pink-800 italic text-center text-sm shadow-sm leading-relaxed">
        "{quote}"
      </div>

      <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-pink-50">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-gray-700 flex items-center gap-2"><Sparkles size={18} className="text-pink-400"/> Progress Ibadah</h3>
          <span className="text-xs text-pink-500 font-black">68%</span>
        </div>
        <div className="w-full bg-pink-50 h-3 rounded-full overflow-hidden">
          <div className="bg-gradient-to-r from-pink-300 to-pink-500 h-full w-[68%] transition-all duration-1000" />
        </div>
        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="bg-pink-50/50 p-4 rounded-3xl text-center border border-pink-100/30">
            <p className="text-[10px] uppercase font-bold text-pink-300 tracking-wider mb-1">Tadarus</p>
            <p className="font-bold text-gray-700">12/30 Juz</p>
          </div>
          <div className="bg-pink-50/50 p-4 rounded-3xl text-center border border-pink-100/30">
            <p className="text-[10px] uppercase font-bold text-pink-300 tracking-wider mb-1">Shalat</p>
            <p className="font-bold text-gray-700">5/5 Fardhu</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-pink-50">
        <h3 className="font-bold text-gray-700 mb-5">How's your heart today, Shaliha?</h3>
        <div className="flex justify-between items-center px-2">
          {MOODS.map(m => (
            <button key={m.label} className="flex flex-col items-center gap-2 group transition-all hover:scale-125">
              <span className="text-3xl filter grayscale group-hover:grayscale-0 transition-all">{m.emoji}</span>
              <span className="text-[9px] font-bold text-pink-300 uppercase tracking-tighter opacity-0 group-hover:opacity-100">{m.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const PrayersView = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-black text-pink-500 tracking-tight">Jadwal Shalat</h2>
        <div className="bg-white px-3 py-1.5 rounded-2xl border border-pink-50 shadow-sm text-[10px] font-bold text-pink-300 flex items-center gap-1.5 uppercase tracking-wider">
          <Clock size={12}/> Jakarta, ID
        </div>
      </div>

      <div className="space-y-3">
        {state.prayers.map((prayer, idx) => (
          <div key={idx} className={`group bg-white p-5 rounded-[1.5rem] shadow-sm border transition-all flex items-center justify-between ${prayer.completed ? 'border-pink-200 bg-pink-50/20' : 'border-pink-50 hover:border-pink-200'}`}>
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${prayer.isSunnah ? 'bg-indigo-50 text-indigo-400' : 'bg-pink-100 text-pink-500'}`}>
                {prayer.isSunnah ? <Sparkles size={22}/> : (prayer.name === 'Maghrib' || prayer.name === 'Isya' || prayer.name === 'Subuh') ? <Moon size={22} fill="currentColor"/> : <Sun size={22} fill="currentColor"/>}
              </div>
              <div>
                <h4 className="font-bold text-gray-700 text-lg leading-tight">{prayer.name}</h4>
                <p className="text-xs font-semibold text-pink-300 tracking-wide uppercase">{prayer.time}</p>
              </div>
            </div>
            <button 
              onClick={() => {
                const newPrayers = [...state.prayers];
                newPrayers[idx].completed = !newPrayers[idx].completed;
                setState({ ...state, prayers: newPrayers });
              }}
              className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all ${prayer.completed ? 'bg-pink-500 text-white shadow-lg shadow-pink-200' : 'bg-pink-50 text-pink-200 hover:bg-pink-100'}`}
            >
              {prayer.completed ? <CheckCircle2 size={20}/> : <Circle size={20}/>}
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const QuranView = () => {
    const currentLog = state.quranLogs[ramadanDay - 1];
    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <h2 className="text-3xl font-black text-pink-500 tracking-tight">Tadarus Journal</h2>
        
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-pink-50 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5"><BookOpen size={100}/></div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-pink-300 mb-2">Target Khatam</p>
          <p className="text-3xl font-black text-gray-700 mb-6">30 Juz / 30 Hari</p>
          <div className="w-full bg-pink-50 h-3 rounded-full relative">
            <div className="bg-gradient-to-r from-pink-300 to-pink-500 h-full w-[40%] rounded-full shadow-lg shadow-pink-100" />
            <div className="absolute -top-6 left-[40%] text-[10px] font-bold text-pink-500 -translate-x-1/2">Day 12</div>
          </div>
          <div className="mt-4 flex justify-between text-[10px] font-black text-pink-200 uppercase tracking-widest px-1">
            <span>Al-Fatihah</span>
            <span>An-Nas</span>
          </div>
        </div>

        <div className="bg-pink-50/50 p-6 rounded-[2rem] border border-pink-100 border-dashed">
          <h3 className="font-bold text-pink-500 mb-4 flex items-center gap-2"><PenTool size={18}/> Catatan Hari Ini</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-black uppercase text-pink-300 block mb-1">Surah</label>
                <input 
                  className="w-full bg-white rounded-2xl px-4 py-2.5 text-sm border-none shadow-sm focus:ring-2 focus:ring-pink-200" 
                  placeholder="Nama Surah..."
                  value={currentLog.surah}
                  onChange={(e) => updateQuranLog(ramadanDay, { surah: e.target.value })}
                />
              </div>
              <div>
                <label className="text-[10px] font-black uppercase text-pink-300 block mb-1">Ayat Terakhir</label>
                <input 
                  className="w-full bg-white rounded-2xl px-4 py-2.5 text-sm border-none shadow-sm focus:ring-2 focus:ring-pink-200" 
                  placeholder="Misal: Ayat 45"
                  value={currentLog.lastVerse}
                  onChange={(e) => updateQuranLog(ramadanDay, { lastVerse: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-black uppercase text-pink-300 block mb-1">Refleksi / Pelajaran</label>
              <textarea 
                className="w-full bg-white rounded-2xl px-4 py-3 text-sm border-none shadow-sm focus:ring-2 focus:ring-pink-200 h-24 resize-none" 
                placeholder="Apa yang kamu pelajari hari ini?"
                value={currentLog.reflection}
                onChange={(e) => updateQuranLog(ramadanDay, { reflection: e.target.value })}
              />
            </div>
            <button 
              onClick={() => updateQuranLog(ramadanDay, { completed: !currentLog.completed })}
              className={`w-full py-3.5 rounded-2xl font-bold transition-all shadow-lg ${currentLog.completed ? 'bg-pink-500 text-white shadow-pink-200' : 'bg-white text-pink-400 border border-pink-100 hover:bg-pink-50'}`}
            >
              {currentLog.completed ? 'Sudah Selesai Alhamdulillah ✨' : 'Tandai Selesai 📖'}
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-bold text-gray-700 px-2">Riwayat Bacaan</h3>
          {state.quranLogs.slice(0, ramadanDay).reverse().map((log) => (
            <div key={log.day} className="bg-white p-4 rounded-3xl shadow-sm border border-pink-50 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-2xl bg-pink-50 flex items-center justify-center font-bold text-pink-500">
                  {log.day}
                </div>
                <div>
                  <h5 className="font-bold text-gray-700 text-sm">{log.surah || 'Belum diisi'}</h5>
                  <p className="text-[10px] text-gray-400">Juz {log.juz} • {log.lastVerse || 'No verse'}</p>
                </div>
              </div>
              {log.completed && <CheckCircle2 size={18} className="text-pink-400" />}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const TasksView = () => {
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [taskType, setTaskType] = useState<'daily' | 'monthly'>('daily');

    const dailyTasks = state.tasks.filter(t => t.category === 'daily');
    const monthlyTasks = state.tasks.filter(t => t.category === 'monthly');

    return (
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <h2 className="text-3xl font-black text-pink-500 tracking-tight">To-Do List</h2>

        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-pink-50">
          <div className="flex bg-pink-50 p-1.5 rounded-2xl mb-4">
            <button 
              onClick={() => setTaskType('daily')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${taskType === 'daily' ? 'bg-white text-pink-500 shadow-sm' : 'text-pink-300'}`}
            >
              Harian
            </button>
            <button 
              onClick={() => setTaskType('monthly')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${taskType === 'monthly' ? 'bg-white text-pink-500 shadow-sm' : 'text-pink-300'}`}
            >
              Bulanan
            </button>
          </div>
          <div className="flex gap-2">
            <input 
              className="flex-1 bg-pink-50/50 rounded-2xl px-5 py-3 text-sm border-none focus:ring-2 focus:ring-pink-200" 
              placeholder={`Tambah target ${taskType === 'daily' ? 'hari ini' : 'Ramadan'}...`}
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && newTaskTitle && (addTask(newTaskTitle, taskType), setNewTaskTitle(''))}
            />
            <button 
              onClick={() => { if(newTaskTitle) { addTask(newTaskTitle, taskType); setNewTaskTitle(''); } }}
              className="bg-pink-500 text-white p-3.5 rounded-2xl shadow-lg shadow-pink-100 hover:scale-105 active:scale-95 transition-all"
            >
              <Plus size={20}/>
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <section>
            <h3 className="font-black text-gray-700 px-2 mb-4 text-sm uppercase tracking-[0.15em] flex items-center justify-between">
              <span>{taskType === 'daily' ? 'Harian Shaliha' : 'Target Ramadan'}</span>
              <span className="text-[10px] text-pink-300">
                {state.tasks.filter(t => t.category === taskType && t.completed).length}/{state.tasks.filter(t => t.category === taskType).length}
              </span>
            </h3>
            <div className="space-y-3">
              {(taskType === 'daily' ? dailyTasks : monthlyTasks).map(task => (
                <div key={task.id} className={`group bg-white p-4 rounded-3xl shadow-sm border transition-all flex items-center justify-between ${task.completed ? 'border-pink-200 bg-pink-50/30 opacity-70' : 'border-pink-50 hover:border-pink-100'}`}>
                  <div className="flex items-center gap-4 flex-1" onClick={() => toggleTask(task.id)}>
                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all ${task.completed ? 'bg-pink-500 text-white' : 'border-2 border-pink-100 text-transparent'}`}>
                      <CheckCircle2 size={16}/>
                    </div>
                    <span className={`text-sm font-bold ${task.completed ? 'text-pink-400 line-through' : 'text-gray-700'}`}>{task.title}</span>
                  </div>
                  <button 
                    onClick={() => deleteTask(task.id)}
                    className="text-pink-100 hover:text-red-300 transition-colors p-2"
                  >
                    <Trash2 size={16}/>
                  </button>
                </div>
              ))}
              {(taskType === 'daily' ? dailyTasks : monthlyTasks).length === 0 && (
                <div className="text-center py-12 bg-pink-50/20 rounded-[2rem] border-2 border-dashed border-pink-100">
                  <p className="text-pink-300 text-sm italic">Belum ada target nih, yuk tambah! ✨</p>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    );
  };

  const HabitsView = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-3xl font-black text-pink-500 tracking-tight">Self Improvement</h2>

      {/* Healthy Brain */}
      <section className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-pink-50">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-indigo-50 text-indigo-400 rounded-2xl"><Brain size={24}/></div>
          <div>
            <h3 className="font-black text-gray-700 text-lg">Healthy Brain</h3>
            <p className="text-[10px] text-indigo-300 font-bold uppercase tracking-widest">Mindset & Mindfulness</p>
          </div>
        </div>
        <div className="space-y-4">
          <label className="flex items-center justify-between p-4 bg-indigo-50/30 rounded-2xl cursor-pointer hover:bg-indigo-50 transition-colors">
            <span className="text-sm font-bold text-gray-600">No Negative Self Talk</span>
            <input 
              type="checkbox" 
              checked={state.habits.brain.noNegativeTalk}
              onChange={(e) => updateHabit('brain', 'noNegativeTalk', e.target.checked)}
              className="w-6 h-6 rounded-xl border-indigo-200 text-indigo-400 focus:ring-indigo-300"
            />
          </label>
          <label className="flex items-center justify-between p-4 bg-indigo-50/30 rounded-2xl cursor-pointer hover:bg-indigo-50 transition-colors">
            <span className="text-sm font-bold text-gray-600">Baca Buku 10 Menit</span>
            <input 
              type="checkbox" 
              checked={state.habits.brain.read10Min}
              onChange={(e) => updateHabit('brain', 'read10Min', e.target.checked)}
              className="w-6 h-6 rounded-xl border-indigo-200 text-indigo-400 focus:ring-indigo-300"
            />
          </label>
          <label className="flex items-center justify-between p-4 bg-indigo-50/30 rounded-2xl cursor-pointer hover:bg-indigo-50 transition-colors">
            <span className="text-sm font-bold text-gray-600">Kurangi Overthinking</span>
            <input 
              type="checkbox" 
              checked={state.habits.brain.noOverthinking}
              onChange={(e) => updateHabit('brain', 'noOverthinking', e.target.checked)}
              className="w-6 h-6 rounded-xl border-indigo-200 text-indigo-400 focus:ring-indigo-300"
            />
          </label>
        </div>
      </section>

      {/* Healthy Body */}
      <section className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-pink-50">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-pink-50 text-pink-400 rounded-2xl"><Heart size={24}/></div>
          <div>
            <h3 className="font-black text-gray-700 text-lg">Healthy Body</h3>
            <p className="text-[10px] text-pink-300 font-bold uppercase tracking-widest">Wellness & Care</p>
          </div>
        </div>
        <div className="space-y-6">
          <div>
            <div className="flex justify-between items-end mb-3 px-1">
              <span className="text-sm font-bold text-gray-600">Water Tracker (8 Glasses)</span>
              <span className="text-xl font-black text-pink-500">{state.habits.body.water8Glasses}/8</span>
            </div>
            <div className="flex justify-between gap-1">
              {Array.from({ length: 8 }).map((_, i) => (
                <button 
                  key={i} 
                  onClick={() => updateHabit('body', 'water8Glasses', i + 1)}
                  className={`flex-1 h-10 rounded-xl flex items-center justify-center transition-all ${i < state.habits.body.water8Glasses ? 'bg-blue-400 text-white shadow-md' : 'bg-pink-50 text-pink-200 hover:bg-pink-100'}`}
                >
                  <Droplets size={16} fill={i < state.habits.body.water8Glasses ? "currentColor" : "none"}/>
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {['shower2x', 'skincare', 'enoughSleep'].map((h) => (
              <label key={h} className="flex items-center justify-between p-4 bg-pink-50/30 rounded-2xl cursor-pointer hover:bg-pink-50 transition-colors capitalize">
                <span className="text-sm font-bold text-gray-600">{h.replace(/([A-Z])/g, ' $1').replace('2x', ' 2x')}</span>
                <input 
                  type="checkbox" 
                  checked={(state.habits.body as any)[h]}
                  onChange={(e) => updateHabit('body', h, e.target.checked)}
                  className="w-6 h-6 rounded-xl border-pink-200 text-pink-400 focus:ring-pink-300"
                />
              </label>
            ))}
          </div>
        </div>
      </section>
    </div>
  );

  const JournalView = () => {
    const [entry, setEntry] = useState<JournalEntry>({
      date: new Date().toLocaleDateString(),
      mood: '🌸',
      goodThing: '',
      improvement: '',
      gratitude: '',
      note: ''
    });

    const handleSave = () => {
      if (!entry.note && !entry.goodThing) return;
      addJournalEntry(entry);
      setEntry({
        date: new Date().toLocaleDateString(),
        mood: '🌸',
        goodThing: '',
        improvement: '',
        gratitude: '',
        note: ''
      });
    };

    return (
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <h2 className="text-3xl font-black text-pink-500 tracking-tight">Ramadan Journal</h2>
        
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-pink-50 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-gray-700">Self Reflection</h3>
            <select 
              className="bg-pink-50 border-none rounded-xl text-xl py-1 px-3 focus:ring-2 focus:ring-pink-200"
              value={entry.mood}
              onChange={(e) => setEntry({ ...entry, mood: e.target.value })}
            >
              {MOODS.map(m => <option key={m.label} value={m.emoji}>{m.emoji} {m.label}</option>)}
            </select>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-black uppercase text-pink-300 block mb-2 tracking-widest">Hal baik apa yang kamu lakukan hari ini?</label>
              <input 
                className="w-full bg-pink-50/50 rounded-2xl px-5 py-3 text-sm border-none focus:ring-2 focus:ring-pink-200"
                placeholder="Misal: Bantu ibu masak..."
                value={entry.goodThing}
                onChange={(e) => setEntry({ ...entry, goodThing: e.target.value })}
              />
            </div>
            <div>
              <label className="text-[10px] font-black uppercase text-pink-300 block mb-2 tracking-widest">Apa yang bisa diperbaiki besok?</label>
              <input 
                className="w-full bg-pink-50/50 rounded-2xl px-5 py-3 text-sm border-none focus:ring-2 focus:ring-pink-200"
                placeholder="Kurangi tidur siang berlebihan..."
                value={entry.improvement}
                onChange={(e) => setEntry({ ...entry, improvement: e.target.value })}
              />
            </div>
            <div>
              <label className="text-[10px] font-black uppercase text-pink-300 block mb-2 tracking-widest">Satu hal yang paling kamu syukuri hari ini?</label>
              <input 
                className="w-full bg-pink-50/50 rounded-2xl px-5 py-3 text-sm border-none focus:ring-2 focus:ring-pink-200"
                placeholder="Nikmat buka puasa bersama keluarga..."
                value={entry.gratitude}
                onChange={(e) => setEntry({ ...entry, gratitude: e.target.value })}
              />
            </div>
            <div>
              <label className="text-[10px] font-black uppercase text-pink-300 block mb-2 tracking-widest">Catatan Bebas / Dear Heart,</label>
              <textarea 
                className="w-full bg-pink-50/50 rounded-2xl px-5 py-4 text-sm border-none focus:ring-2 focus:ring-pink-200 h-32 resize-none"
                placeholder="Tuliskan perasaanmu di sini..."
                value={entry.note}
                onChange={(e) => setEntry({ ...entry, note: e.target.value })}
              />
            </div>
            <button 
              onClick={handleSave}
              className="w-full bg-pink-500 text-white py-4 rounded-[1.5rem] font-bold shadow-xl shadow-pink-100 hover:bg-pink-600 transition-all flex items-center justify-center gap-2"
            >
              Simpan Jurnal Hari Ini <Heart size={18} fill="currentColor"/>
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-bold text-gray-700 px-2 flex items-center gap-2"><PenTool size={18}/> Riwayat Jurnal</h3>
          {state.journal.map((j, i) => (
            <div key={i} className="bg-white p-6 rounded-[2rem] shadow-sm border border-pink-50">
              <div className="flex justify-between items-center mb-4 pb-3 border-b border-pink-50">
                <span className="text-xs font-black text-pink-300 uppercase tracking-widest">{j.date}</span>
                <span className="text-2xl">{j.mood}</span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed line-clamp-3 italic mb-2">"{j.note}"</p>
              <div className="flex gap-2">
                <span className="text-[9px] bg-pink-50 text-pink-400 px-2 py-1 rounded-full font-bold uppercase tracking-tighter">✨ {j.goodThing.slice(0, 15)}...</span>
                <span className="text-[9px] bg-indigo-50 text-indigo-400 px-2 py-1 rounded-full font-bold uppercase tracking-tighter">🌱 {j.gratitude.slice(0, 15)}...</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-md mx-auto min-h-screen relative pb-32">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] left-[5%] text-pink-100 animate-pulse"><Star size={24} fill="currentColor"/></div>
        <div className="absolute top-[20%] right-[10%] text-pink-100 animate-pulse delay-700"><Star size={16} fill="currentColor"/></div>
        <div className="absolute bottom-[20%] left-[15%] text-pink-100 animate-pulse delay-1000"><Star size={20} fill="currentColor"/></div>
        <div className="absolute top-[-5%] right-[-5%] w-64 h-64 bg-pink-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-5%] left-[-5%] w-80 h-80 bg-pink-200/20 rounded-full blur-3xl"></div>
      </div>

      {/* Main Content */}
      <main className="p-6 relative z-10">
        {activeTab === 'home' && <HomeView />}
        {activeTab === 'prayers' && <PrayersView />}
        {activeTab === 'quran' && <QuranView />}
        {activeTab === 'tasks' && <TasksView />}
        {activeTab === 'journal' && <JournalView />}
        {activeTab === 'habits' && <HabitsView />}
      </main>

      {/* Navigation */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-3rem)] max-w-[400px] bg-white/80 backdrop-blur-xl border border-white/50 shadow-[0_20px_50px_rgba(216,140,154,0.15)] px-4 py-3 rounded-[2.5rem] flex justify-between items-center z-50">
        <button 
          onClick={() => setActiveTab('home')}
          className={`p-3 rounded-2xl transition-all ${activeTab === 'home' ? 'bg-pink-500 text-white shadow-lg shadow-pink-200' : 'text-pink-300 hover:bg-pink-50'}`}
        >
          <Home size={22}/>
        </button>
        <button 
          onClick={() => setActiveTab('prayers')}
          className={`p-3 rounded-2xl transition-all ${activeTab === 'prayers' ? 'bg-pink-500 text-white shadow-lg shadow-pink-200' : 'text-pink-300 hover:bg-pink-50'}`}
        >
          <Clock size={22}/>
        </button>
        <button 
          onClick={() => setActiveTab('quran')}
          className={`p-3 rounded-2xl transition-all ${activeTab === 'quran' ? 'bg-pink-500 text-white shadow-lg shadow-pink-200' : 'text-pink-300 hover:bg-pink-50'}`}
        >
          <BookOpen size={22}/>
        </button>
        <button 
          onClick={() => setActiveTab('tasks')}
          className={`p-3 rounded-2xl transition-all ${activeTab === 'tasks' ? 'bg-pink-500 text-white shadow-lg shadow-pink-200' : 'text-pink-300 hover:bg-pink-50'}`}
        >
          <CalendarCheck size={22}/>
        </button>
        <button 
          onClick={() => setActiveTab('habits')}
          className={`p-3 rounded-2xl transition-all ${activeTab === 'habits' ? 'bg-pink-500 text-white shadow-lg shadow-pink-200' : 'text-pink-300 hover:bg-pink-50'}`}
        >
          <Heart size={22}/>
        </button>
        <button 
          onClick={() => setActiveTab('journal')}
          className={`p-3 rounded-2xl transition-all ${activeTab === 'journal' ? 'bg-pink-500 text-white shadow-lg shadow-pink-200' : 'text-pink-300 hover:bg-pink-50'}`}
        >
          <PenTool size={22}/>
        </button>
      </nav>

      <UstadzahAssistant />
    </div>
  );
};

export default App;
