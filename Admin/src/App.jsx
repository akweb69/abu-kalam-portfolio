import React, { useState } from 'react';
import AdminSidebar from './components/AdminSidebar';
import DashboardOverview from './components/DashboardOverview';
import ProjectsManager from './components/ProjectsManager';
import MessagesViewer from './components/MessagesViewer';
import SkillsManager from './components/SkillsManager';

export default function App() {
  const [currentTab, setCurrentTab] = useState('dashboard');

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Sidebar */}
      <AdminSidebar currentTab={currentTab} setCurrentTab={setCurrentTab} />

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-6 md:p-10">
        <div className="max-w-6xl mx-auto">
          {currentTab === 'dashboard' && (
            <DashboardOverview onNavigate={(tab) => setCurrentTab(tab)} />
          )}
          {currentTab === 'projects' && <ProjectsManager />}
          {currentTab === 'messages' && <MessagesViewer />}
          {currentTab === 'skills' && <SkillsManager />}
        </div>
      </main>
    </div>
  );
}
