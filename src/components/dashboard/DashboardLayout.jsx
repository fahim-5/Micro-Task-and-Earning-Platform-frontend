import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { ProfileProvider, useDashboard } from '@/components/dashboard/ProfileContext';
import Sidebar from '@/components/dashboard/Sidebar';
import TopBar from '@/components/dashboard/TopBar';
import Onboarding from '@/components/dashboard/Onboarding';
import Logo from '@/components/site/Logo';

export default function DashboardLayout() {
  return (
    <ProfileProvider>
      <Shell />
    </ProfileProvider>
  );
}

function Shell() {
  const { profile, loading, refresh } = useDashboard();
  const [navOpen, setNavOpen] = useState(false);

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-background">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-border border-t-gold" />
      </div>
    );
  }

  if (!profile) {
    return <Onboarding onDone={refresh} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-border bg-white lg:block">
          <Sidebar />
        </aside>

        {navOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={() => setNavOpen(false)} />
            <div className="absolute left-0 top-0 h-full w-72 border-r border-border bg-white">
              <Sidebar onNavigate={() => setNavOpen(false)} />
            </div>
          </div>
        )}

        <div className="flex min-h-screen w-full flex-col">
          <TopBar onMenu={() => setNavOpen(true)} />
          <main className="te-page-glow mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            <Outlet />
          </main>
          <footer className="border-t border-border bg-white px-4 py-5 sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <Logo compact />
              <p className="text-xs text-muted-foreground">TaskEarn · Buyer rate 10 coins = $1 · Worker rate 20 coins = $1</p>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}