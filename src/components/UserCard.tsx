import React from 'react';
import { motion } from 'motion/react';
import { User } from '@/types';
import { Mail, Phone, MapPin, Building2, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';

interface UserCardProps {
  user: User;
  onClick: (user: User) => void;
  key?: React.Key;
}

export function UserCard({ user, onClick }: UserCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -4 }}
      onClick={() => onClick(user)}
      className="group relative bg-white border border-slate-200 rounded-2xl overflow-hidden cursor-pointer hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300"
      id={`user-card-${user.id}`}
    >
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <ExternalLink size={16} className="text-slate-400 group-hover:text-indigo-500" />
      </div>

      <div className="p-6">
        <div className="flex items-start gap-4">
          <div className="relative">
            <img
              src={user.image}
              alt={`${user.firstName} ${user.lastName}`}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-slate-100 group-hover:border-indigo-100 transition-colors"
            />
            <div className={cn(
              "absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white",
              user.role === 'admin' ? "bg-amber-400" : user.role === 'moderator' ? "bg-indigo-400" : "bg-emerald-400"
            )} />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-bold text-slate-900 truncate">
              {user.firstName} {user.lastName}
            </h3>
            <p className="text-sm font-medium text-slate-500 truncate">
              @{user.username}
            </p>
            <div className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 bg-slate-50 border border-slate-100 rounded-md text-[10px] font-bold text-slate-400 uppercase tracking-tight group-hover:bg-indigo-50 group-hover:text-indigo-500 group-hover:border-indigo-100 transition-colors">
              {user.company.title}
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          <div className="flex items-center gap-3 text-slate-600 group/item">
            <Mail size={16} className="text-slate-300 group-hover/item:text-indigo-400 transition-colors" />
            <span className="text-xs truncate font-medium">{user.email}</span>
          </div>
          <div className="flex items-center gap-3 text-slate-600 group/item">
            <Phone size={16} className="text-slate-300 group-hover/item:text-indigo-400 transition-colors" />
            <span className="text-xs truncate font-medium">{user.phone}</span>
          </div>
          <div className="flex items-center gap-3 text-slate-600 group/item">
            <Building2 size={16} className="text-slate-300 group-hover/item:text-indigo-400 transition-colors" />
            <span className="text-xs truncate font-medium">{user.company.name}</span>
          </div>
          <div className="flex items-center gap-3 text-slate-600 group/item">
            <MapPin size={16} className="text-slate-300 group-hover/item:text-indigo-400 transition-colors" />
            <span className="text-xs truncate font-medium">{user.address.city}, {user.address.state}</span>
          </div>
        </div>
      </div>

      <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between group-hover:bg-indigo-50/30 transition-colors">
        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">{user.role}</span>
        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">ID: #{String(user.id).padStart(3, '0')}</span>
      </div>
    </motion.div>
  );
}
