import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  BarChart3,
  FolderGit2,
  Wallet,
  Mail,
  Award,
  ExternalLink,
  X,
  MoonStar,
  PiggyBank,
} from 'lucide-react';

const MENU_ITEMS = [
  { to: '/overview', label: 'Overview', icon: LayoutDashboard },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/work-accounts', label: 'Work & Accounts', icon: Wallet },
  { to: '/projects', label: 'Projects', icon: FolderGit2 },
  { to: '/inquiries', label: 'Inquiries', icon: Mail },
  { to: '/skills', label: 'Skills', icon: Award },
  { to: '/namaz-tracker', label: 'Namaz Tracker', icon: MoonStar },
  { to: '/savings', label: 'সঞ্চয়ী হিসাব', icon: PiggyBank },
];

export default function AdminSidebar({ mobileOpen = false, onCloseMobile }) {
  const sidebarContent = (
    <aside className="w-60 h-full bg-white border-r border-slate-200/80 flex flex-col justify-between p-4 flex-shrink-0">
      <div>
        {/* Minimal Brand Header */}
        <div className="flex items-center justify-between px-2.5 py-3 mb-5 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center text-white font-bold text-xs shadow-xs">
              AK
            </div>
            <div>
              <h1 className="font-bold text-slate-900 text-sm leading-tight tracking-tight">
                Abu Kalam
              </h1>
              <span className="text-[11px] font-medium text-slate-400">
                Portfolio CMS
              </span>
            </div>
          </div>

          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="lg:hidden p-1 rounded-md text-slate-400 hover:text-slate-700"
              aria-label="Close sidebar"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Route Navigation */}
        <p className="px-2.5 mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
          Workspace
        </p>
        <nav className="space-y-1">
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onCloseMobile}
                className={({ isActive }) =>
                  `w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium transition-all ${
                    isActive
                      ? 'bg-violet-50 text-violet-700 font-semibold ring-1 ring-violet-200/80'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={`w-4 h-4 ${
                        isActive ? 'text-violet-600' : 'text-slate-400'
                      }`}
                    />
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Compact Footer */}
      <div className="pt-3 border-t border-slate-100 space-y-2">
        <a
          href="http://localhost:5173"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200/70 transition"
        >
          <span>Public Portfolio</span>
          <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
        </a>
        <div className="px-2.5 py-1 text-[10.5px] font-mono text-slate-400">
          API • localhost:5000
        </div>
      </div>
    </aside>
  );

  return (
    <>
      <div className="hidden lg:block h-full">{sidebarContent}</div>

      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-50 bg-slate-900/25 backdrop-blur-xs lg:hidden flex"
        >
          <div onClick={(e) => e.stopPropagation()} className="h-full">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
