// src/app/admin/layout.tsx
'use client';
import { AppProvider } from '@toolpad/core/AppProvider';
import { DashboardLayout } from '@toolpad/core/DashboardLayout';
import { createTheme } from '@mui/material/styles';
import DashboardIcon from '@mui/icons-material/Dashboard';
import WorkIcon from '@mui/icons-material/Work';
import BuildIcon from '@mui/icons-material/Build';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import SchoolIcon from '@mui/icons-material/School';
import PersonIcon from '@mui/icons-material/Person';
import type { Navigation } from '@toolpad/core';
import { useRouter } from 'next/navigation';
import Button from '@mui/material/Button';

const NAVIGATION: Navigation = [
  { kind: 'header', title: 'Tableau de bord' },
  { segment: 'admin', title: 'Dashboard', icon: <DashboardIcon /> },
  { kind: 'divider' },
  { kind: 'header', title: 'Contenu du portfolio' },
  { segment: 'admin/projects', title: 'Projets', icon: <WorkIcon /> },
  { segment: 'admin/skills', title: 'Compétences', icon: <BuildIcon /> },
  { segment: 'admin/experiences', title: 'Expériences', icon: <BusinessCenterIcon /> },
  { segment: 'admin/education', title: 'Formations', icon: <SchoolIcon /> },
  { segment: 'admin/profile', title: 'Profil', icon: <PersonIcon /> },
];

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#7c6af7' },
    background: { default: '#0a0a0a', paper: '#111111' },
  },
  typography: {
    fontFamily: '"DM Sans", system-ui, sans-serif',
  },
  shape: { borderRadius: 8 },
});

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  };

  return (
    <AppProvider
      navigation={NAVIGATION}
      theme={darkTheme}
      branding={{
        title: 'Portfolio Admin',
        logo: (
          <span style={{
            fontFamily: '"Instrument Serif", serif',
            fontSize: '1.1rem',
            color: '#f0f0f0',
          }}>
            ◆
          </span>
        ),
      }}
      router={{
        pathname: typeof window !== 'undefined' ? window.location.pathname : '/admin',
        searchParams: typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams(),
        navigate: (path) => router.push(String(path)),
      }}
    >
      <DashboardLayout
        slots={{
          toolbarActions: () => (
            <Button
              size="small"
              variant="outlined"
              onClick={handleLogout}
              sx={{ color: 'text.secondary', borderColor: 'divider', fontSize: '0.75rem' }}
            >
              Déconnexion
            </Button>
          ),
        }}
      >
        {children}
      </DashboardLayout>
    </AppProvider>
  );
}
