import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User } from '@/types';
import { X, Mail, Phone, MapPin, Building2, Calendar, User as UserIcon, Briefcase, GraduationCap, CreditCard, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

interface UserDetailModalProps {
  user: User | null;
  onClose: () => void;
}

export function UserDetailModal({ user, onClose }: UserDetailModalProps) {
  if (!user) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl overflow-y-auto max-h-[90vh]"
          id="user-detail-modal"
        >
          <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600 relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full text-white transition-colors backdrop-blur-md"
            >
              <X size={20} />
            </button>
          </div>

          <div className="px-8 pb-8 -mt-12 relative">
            <div className="flex flex-col md:flex-row items-end gap-6 mb-8">
              <div className="relative">
                <img
                  src={user.image}
                  alt={`${user.firstName} ${user.lastName}`}
                  className="w-32 h-32 rounded-3xl object-cover border-4 border-white shadow-lg bg-white"
                />
                <div className="absolute -bottom-2 -right-2 p-2 bg-white rounded-full shadow-md">
                   <ShieldCheck size={20} className={cn(
                     user.role === 'admin' ? "text-amber-500" : "text-indigo-500"
                   )} />
                </div>
              </div>
              <div className="flex-1 pb-2">
                <h2 className="text-3xl font-black text-slate-900 leading-tight">
                  {user.firstName} {user.lastName} <span className="text-slate-300 font-medium ml-1">#{user.id}</span>
                </h2>
                <div className="flex flex-wrap items-center gap-3 mt-2">
                  <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-full uppercase tracking-wider border border-indigo-100">
                    {user.company.title}
                  </span>
                  <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-full uppercase tracking-wider border border-slate-200">
                    {user.role}
                  </span>
                  <div className="flex items-center gap-1 text-slate-400 text-xs font-medium uppercase tracking-widest ml-1">
                    <MapPin size={12} /> {user.address.city}, {user.address.state}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h4 className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">
                    <UserIcon size={14} className="text-slate-300" /> Personal Details
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <DetailItem label="Age" value={user.age} />
                    <DetailItem label="Gender" value={user.gender} className="capitalize" />
                    <DetailItem label="Birth Date" value={user.birthDate} />
                    <DetailItem label="Blood Type" value={user.bloodGroup} />
                    <DetailItem label="Height" value={`${user.height} cm`} />
                    <DetailItem label="Weight" value={`${user.weight} kg`} />
                  </div>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">
                    <Mail size={14} className="text-slate-300" /> Contact Info
                  </h4>
                  <div className="space-y-3">
                    <DetailRow icon={<Mail size={16} />} label="Email" value={user.email} />
                    <DetailRow icon={<Phone size={16} />} label="Phone" value={user.phone} />
                    <DetailRow icon={<MapPin size={16} />} label="Address" value={`${user.address.address}, ${user.address.postalCode}`} />
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <h4 className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">
                    <Briefcase size={14} className="text-slate-300" /> Professional
                  </h4>
                  <div className="space-y-3">
                    <DetailRow icon={<Building2 size={16} />} label="Company" value={user.company.name} />
                    <DetailRow icon={<UserIcon size={16} />} label="Department" value={user.company.department} />
                    <DetailRow icon={<GraduationCap size={16} />} label="University" value={user.university} />
                  </div>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">
                    <CreditCard size={14} className="text-slate-300" /> Financial
                  </h4>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-4">
                    <div className="p-3 bg-white rounded-xl shadow-sm">
                      <CreditCard className="text-indigo-500" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{user.bank.cardType} Card</p>
                      <p className="font-mono text-sm font-semibold text-slate-700">•••• •••• •••• {user.bank.cardNumber.slice(-4)}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">Expires: {user.bank.cardExpire}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

function DetailItem({ label, value, className }: { label: string; value: string | number; className?: string }) {
  return (
    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100/50">
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight mb-0.5">{label}</p>
      <p className={cn("text-sm font-semibold text-slate-700", className)}>{value}</p>
    </div>
  );
}

function DetailRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 group">
      <div className="mt-1 text-slate-300 group-hover:text-indigo-400 transition-colors">{icon}</div>
      <div>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight mb-0.5">{label}</p>
        <p className="text-sm font-medium text-slate-600 break-all">{value}</p>
      </div>
    </div>
  );
}
