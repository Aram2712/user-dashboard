'use client';

import { useState, useEffect, useMemo } from 'react';
import { AnimatePresence } from 'motion/react';
import {
  Users, 
  UserPlus, 
  Search, 
  Filter, 
  LayoutGrid, 
  List, 
  RefreshCcw,
  Zap
} from 'lucide-react';
import { Header } from '@/components/Header';
import { StatCard } from '@/components/StatCard';
import { UserCard } from '@/components/UserCard';
import { UserDetailModal } from '@/components/UserDetailModal';
import { Pagination } from '@/components/Pagination';
import { userService } from '@/services/userService';
import { User } from '@/types';
import { cn } from '@/lib/utils';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

export default function DashboardPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [viewType, setViewType] = useState<'grid' | 'list'>('grid');
  const itemsPerPage = 8;

  const [allUsersForStats, setAllUsersForStats] = useState<User[]>([]);

  useEffect(() => {
    fetchUsers();
  }, [currentPage, searchQuery]);

  useEffect(() => {
    const fetchStatsData = async () => {
      try {
        const response = await userService.getUsers(100, 0);
        setAllUsersForStats(response.users);
      } catch (error) {
        console.error('Failed to fetch stats data', error);
      }
    };
    fetchStatsData();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const skip = (currentPage - 1) * itemsPerPage;
      const response = await userService.getUsers(itemsPerPage, skip, searchQuery);
      setUsers(response.users);
      setTotal(response.total);
    }
    catch (error) {
      console.error('Error fetching users:', error);
    }
    finally {
      setLoading(false);
    }
  };

  const statsData = useMemo(() => {
    if (allUsersForStats.length === 0) return null;

    const genderData = [
      { name: 'Male', value: allUsersForStats.filter(u => u.gender === 'male').length },
      { name: 'Female', value: allUsersForStats.filter(u => u.gender === 'female').length },
    ];

    const ageGroups = {
      '18-25': allUsersForStats.filter(u => u.age >= 18 && u.age <= 25).length,
      '26-35': allUsersForStats.filter(u => u.age >= 26 && u.age <= 35).length,
      '36-45': allUsersForStats.filter(u => u.age >= 36 && u.age <= 45).length,
      '46+': allUsersForStats.filter(u => u.age >= 46).length,
    };

    const ageData = Object.entries(ageGroups).map(([name, value]) => ({ name, value }));

    const avgAge = Math.round(allUsersForStats.reduce((acc, curr) => acc + curr.age, 0) / allUsersForStats.length);

    return { genderData, ageData, avgAge };
  }, [allUsersForStats]);

  const COLORS = ['#6366f1', '#a855f7', '#f43f5e', '#fbbf24'];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Header />

      <main className="max-w-[1600px] mx-auto px-8 py-10">
        <section className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">Live System Status</span>
            </div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight leading-none">
              Overview Dashboard
            </h2>
            <p className="text-slate-500 mt-3 max-w-xl font-medium">
              Monitor active user metrics, demographics, and administrative controls across the platform.
            </p>
          </div>
          <div className="flex items-center gap-3">
             <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm">
                <RefreshCcw size={16} /> Sync Data
             </button>
             <button className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
                <UserPlus size={16} /> New User
             </button>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatCard 
            title="Total Users" 
            value={total.toLocaleString()} 
            icon={<Users size={24} />} 
            trend={{ value: 12, isPositive: true }}
            description="Active accounts in database"
          />
          <StatCard 
            title="Avg. User Age" 
            value={statsData?.avgAge || '--'} 
            icon={<Zap size={24} />} 
            trend={{ value: 2, isPositive: false }}
            description="Across all demographics"
          />
          
          <div className="md:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex items-center justify-between overflow-hidden relative">
            <div className="relative z-10">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Gender Distribution</p>
              <h3 className="text-2xl font-black text-slate-900 mb-4">Demographics</h3>
              <div className="flex items-center gap-6">
                 {statsData?.genderData.map((item, idx) => (
                   <div key={item.name} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx] }} />
                      <span className="text-sm font-bold text-slate-600">{item.name}: <span className="text-slate-900">{item.value}%</span></span>
                   </div>
                 ))}
              </div>
            </div>
            
            <div className="w-40 h-40 -mr-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statsData?.genderData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={65}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {statsData?.genderData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <section className="bg-white border border-slate-200 rounded-3xl p-6 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-sm">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <div className="relative group">
               <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
               <input 
                type="text"
                placeholder="Find users by name, username..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="pl-11 pr-5 py-3 w-full sm:w-80 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-400 transition-all text-sm font-medium"
               />
            </div>
            <button className="flex items-center gap-2 px-5 py-3 text-slate-600 font-bold text-sm border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all">
              <Filter size={18} /> Filter List
            </button>
          </div>

          <div className="flex items-center gap-2 p-1.5 bg-slate-100 rounded-2xl">
            <button 
              onClick={() => setViewType('grid')}
              className={cn(
                "p-2.5 rounded-xl transition-all",
                viewType === 'grid' ? "bg-white text-indigo-600 shadow-sm" : "text-slate-400 hover:text-slate-600"
              )}
            >
              <LayoutGrid size={20} />
            </button>
            <button 
              onClick={() => setViewType('list')}
              className={cn(
                "p-2.5 rounded-xl transition-all",
                viewType === 'list' ? "bg-white text-indigo-600 shadow-sm" : "text-slate-400 hover:text-slate-600"
              )}
            >
              <List size={20} />
            </button>
          </div>
        </section>
        <section className="min-h-[400px] relative">
          {loading ? (
             <div className="flex flex-col items-center justify-center py-32 space-y-4">
                <div className="w-12 h-12 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin" />
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Querying database...</p>
             </div>
          ) : users.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                <AnimatePresence mode="popLayout">
                  {users.map((user) => (
                    <UserCard 
                      key={user.id} 
                      user={user} 
                      onClick={setSelectedUser} 
                    />
                  ))}
                </AnimatePresence>
              </div>
              <div className="mt-10 mb-20 rounded-3xl overflow-hidden border border-slate-100 bg-white">
                <Pagination 
                  currentPage={currentPage}
                  totalItems={total}
                  itemsPerPage={itemsPerPage}
                  onPageChange={setCurrentPage}
                />
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-32 text-center">
              <div className="w-20 h-20 bg-slate-100 rounded-3xl flex items-center justify-center text-slate-300 mb-6">
                <Search size={40} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">No users found</h3>
              <p className="text-slate-400 mt-2 max-w-xs mx-auto">
                We couldn't find any users matching your query "{searchQuery}". 
                Try adjusting your search parameters.
              </p>
              <button 
                onClick={() => setSearchQuery('')}
                className="mt-6 px-6 py-2 bg-indigo-50 text-indigo-600 font-bold text-sm rounded-xl hover:bg-indigo-100 transition-all"
              >
                Clear Search
              </button>
            </div>
          )}
        </section>
      </main>

      <UserDetailModal 
        user={selectedUser} 
        onClose={() => setSelectedUser(null)} 
      />
    </div>
  );
}
