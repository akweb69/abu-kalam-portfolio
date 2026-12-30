import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardOverview from '../components/DashboardOverview';

const TAB_TO_PATH = {
  dashboard: '/overview',
  analytics: '/analytics',
  tracker: '/work-accounts',
  projects: '/projects',
  messages: '/inquiries',
  skills: '/skills',
};

export default function OverviewPage() {
  const navigate = useNavigate();
  return (
    <DashboardOverview
      onNavigate={(tab) => navigate(TAB_TO_PATH[tab] || '/overview')}
    />
  );
}
