
import { Search, Bell, Settings, User } from 'lucide-react';

export function Header() {
  return (
    <header className="h-20 border-bottom border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-30 px-8 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
          <User size={24} strokeWidth={2.5} />
        </div>
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">USER DASHBOARD</h1>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] -mt-1">Management Console</p>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center bg-slate-100 px-4 py-2 rounded-xl text-slate-400 focus-within:text-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100 transition-all">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search commands..."
            className="bg-transparent border-none outline-none ml-3 text-sm font-medium text-slate-600 placeholder:text-slate-400 w-64"
          />
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
            <Bell size={20} />
          </button>
          <button className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
            <Settings size={20} />
          </button>
          <div className="h-8 w-[1px] bg-slate-200 mx-2" />
          <div className="flex items-center gap-3 pl-2">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-slate-900 leading-none">Admin Demo</p>
              <p className="text-[10px] font-medium text-slate-400 mt-1">SUPER_USER</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-slate-100 border-2 border-white shadow-sm overflow-hidden">
               <img src="https://i.pravatar.cc/150?u=admin" alt="Admin" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
