import React from 'react';
import { 
  Menu, 
  ShieldCheck, 
  UserCheck, 
  Briefcase
} from 'lucide-react';

export function Header({ 
  currentTab, 
  setMobileOpen, 
  user, 
  completionRate,
  onOpenQuickSubmit,
  currentRole
}) {
  const titles = {
    overview: 'Ambassador Overview',
    tasks: 'Task Management',
    leaderboard: 'Campus Leaderboard',
    profile: 'Profile & Credentials',
    admin_overview: 'Admin Executive Console',
    task_mgmt: 'Task Master & Points Weighting',
    submissions: 'Task Verification & Grading Queue',
    manager_tasks: 'Program Deliverables Overview',
    directory: 'Campus Ambassador Directory',
  };

  const roleStyles = {
    admin: {
      badge: 'bg-amber-100 text-amber-900 border-amber-300 font-extrabold',
      label: 'Super Admin',
      icon: ShieldCheck
    },
    manager: {
      badge: 'bg-indigo-100 text-indigo-900 border-indigo-300 font-extrabold',
      label: 'Task Manager',
      icon: Briefcase
    },
    ambassador: {
      badge: 'bg-orange-100 text-orange-900 border-orange-300 font-extrabold',
      label: 'Ambassador',
      icon: UserCheck
    }
  };

  const currentRoleStyle = roleStyles[currentRole] || roleStyles.ambassador;
  const RoleIcon = currentRoleStyle.icon;

  return (
    <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 py-3 flex items-center justify-between">
      {/* Left: Mobile Toggle & Page Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMobileOpen(true)}
          className="md:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight leading-tight">
            {titles[currentTab] || 'Dashboard'}
          </h1>
        </div>
      </div>

      {/* Right: Actions, Role Badge, & User Info */}
      <div className="flex items-center gap-2 sm:gap-3">

        {/* Authenticated Role Badge (Fixed to authenticated database identity) */}
        <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs border shadow-xs ${currentRoleStyle.badge}`}>
          <RoleIcon className="w-3.5 h-3.5" />
          <span className="font-bold">{currentRoleStyle.label}</span>
        </div>

        {/* Quick Submit Shortcut */}
        {currentRole === 'ambassador' && onOpenQuickSubmit && (
          <button
            onClick={onOpenQuickSubmit}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
          >
            <span>Submit Task</span>
          </button>
        )}

        {/* User Pill */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
          <div className={`w-8 h-8 rounded-full text-white flex items-center justify-center font-bold text-xs shadow-sm ring-1 ring-orange-500/20 ${
            currentRole === 'admin' ? 'bg-gradient-to-tr from-amber-600 to-orange-600' :
            currentRole === 'manager' ? 'bg-gradient-to-tr from-indigo-600 to-purple-600' :
            'bg-gradient-to-tr from-slate-900 to-slate-700'
          }`}>
            {user?.initials || 'U'}
          </div>
          <div className="hidden lg:block text-left">
            <p className="text-xs font-bold text-slate-900 leading-tight">{user?.name}</p>
            <p className="text-[10px] text-slate-500 font-medium leading-tight truncate max-w-[120px]">
              {user?.roleTitle || user?.college}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
