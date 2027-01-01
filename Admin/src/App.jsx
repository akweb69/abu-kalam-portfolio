import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from './layouts/AdminLayout';
import OverviewPage from './pages/OverviewPage';
import AnalyticsPage from './pages/AnalyticsPage';
import WorkLedgerPage from './pages/WorkLedgerPage';
import WorkLedgerDetailPage from './pages/WorkLedgerDetailPage';
import ProjectsPage from './pages/ProjectsPage';
import InquiriesPage from './pages/InquiriesPage';
import SkillsPage from './pages/SkillsPage';
import NamazTrackerPage from './pages/NamazTrackerPage';
import SavingsPage from './pages/SavingsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AdminLayout />}>
          <Route path="/" element={<Navigate to="/overview" replace />} />
          <Route path="/overview" element={<OverviewPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/work-accounts" element={<WorkLedgerPage />} />
          <Route path="/work-accounts/:id" element={<WorkLedgerDetailPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/inquiries" element={<InquiriesPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/namaz-tracker" element={<NamazTrackerPage />} />
          <Route path="/savings" element={<SavingsPage />} />
          <Route path="*" element={<Navigate to="/overview" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
