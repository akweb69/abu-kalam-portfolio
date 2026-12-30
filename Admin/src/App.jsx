import React, { useState } from 'react';
import AdminSidebar from './components/AdminSidebar';
import DashboardOverview from './components/DashboardOverview';
import AnalyticsPage from './components/AnalyticsPage';
import WorkTracker from './components/WorkTracker';
import ProjectsManager from './components/ProjectsManager';
import MessagesViewer from './components/MessagesViewer';
import SkillsManager from './components/SkillsManager';
import { Menu, ExternalLink } from 'lucide-react';

const TAB_TITLES = {
  dashboard: 'Overview',
  analytics: 'Analytics',
  tracker: 'Work & Accounts Ledger',
  projects: 'Projects',
  messages: 'Inquiries & Leads',
  skills: 'Skills & Stack',
};

export default function App() {
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelectTab = (tab) => {
    setCurrentTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <div className="flex h-screen bg-[#F8FAFC] text-slate-900 overflow-hidden font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Desktop & Mobile Sidebar */}
      <AdminSidebar
        currentTab={currentTab}
        setCurrentTab={handleSelectTab}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Compact Sticky Topbar */}
        <header className="h-14 shrink-0 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-1.5 rounded-lg text-slate-600 hover:bg-slate-100"
              aria-label="Open navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
              <span>Admin</span>
              <span>/</span>
              <span className="text-slate-900 font-semibold">
                {TAB_TITLES[currentTab] || 'Overview'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-[11px] font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              MongoDB Atlas
            </span>
            <a
              href="http://localhost:5173"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 shadow-2xs transition"
            >
              <span>Live Site</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </a>
          </div>
        </header>

        {/* Scrollable Workspace */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-6xl mx-auto">
            {currentTab === 'dashboard' && (
              <DashboardOverview onNavigate={handleSelectTab} />
            )}
            {currentTab === 'analytics' && <AnalyticsPage />}
            {currentTab === 'tracker' && <WorkTracker />}
            {currentTab === 'projects' && <ProjectsManager />}
            {currentTab === 'messages' && <MessagesViewer />}
            {currentTab === 'skills' && <SkillsManager />}
          </div>
        </main>
      </div>
    </div>
  );
}
