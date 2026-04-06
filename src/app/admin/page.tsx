// src/app/admin/page.tsx
import { store } from '@/lib/store';
import { PageContainer } from '@toolpad/core/PageContainer';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import WorkIcon from '@mui/icons-material/Work';
import BuildIcon from '@mui/icons-material/Build';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import SchoolIcon from '@mui/icons-material/School';
import Link from 'next/link';

export default async function AdminDashboard() {
  const projects = store.getProjects();
  const skills = store.getSkills();
  const experiences = store.getExperiences();
  const education = store.getEducation();
  const info = store.getPersonalInfo();

  const stats = [
    { label: 'Projets', count: projects.length, icon: <WorkIcon />, href: '/admin/projects', color: '#7c6af7' },
    { label: 'Compétences', count: skills.length, icon: <BuildIcon />, href: '/admin/skills', color: '#22c55e' },
    { label: 'Expériences', count: experiences.length, icon: <BusinessCenterIcon />, href: '/admin/experiences', color: '#f59e0b' },
    { label: 'Formations', count: education.length, icon: <SchoolIcon />, href: '/admin/education', color: '#06b6d4' },
  ];

  return (
    <PageContainer title="Tableau de bord" breadcrumbs={[]}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" sx={{ color: 'text.secondary', fontWeight: 400 }}>
          Bienvenue, <strong style={{ color: 'inherit' }}>{info.name}</strong> — gérez votre portfolio ci-dessous.
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {stats.map((stat) => (
          <Grid item xs={12} sm={6} md={3} key={stat.label}>
            <Card
              component={Link}
              href={stat.href}
              sx={{
                textDecoration: 'none',
                background: 'background.paper',
                border: '1px solid',
                borderColor: 'divider',
                transition: 'border-color 0.2s',
                '&:hover': { borderColor: stat.color },
                cursor: 'pointer',
              }}
            >
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                  <Box sx={{ color: stat.color }}>{stat.icon}</Box>
                  <Typography variant="h4" sx={{ fontWeight: 700, color: stat.color }}>
                    {stat.count}
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {stat.label}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Quick Access */}
      <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 500, color: 'text.secondary' }}>
        Accès rapide
      </Typography>
      <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
        <Button component={Link} href="/admin/projects" variant="outlined" startIcon={<WorkIcon />} size="small">
          Ajouter un projet
        </Button>
        <Button component={Link} href="/admin/skills" variant="outlined" startIcon={<BuildIcon />} size="small">
          Ajouter une compétence
        </Button>
        <Button component={Link} href="/admin/experiences" variant="outlined" startIcon={<BusinessCenterIcon />} size="small">
          Ajouter une expérience
        </Button>
        <Button component={Link} href="/" target="_blank" variant="text" size="small">
          Voir le portfolio public ↗
        </Button>
      </Box>
    </PageContainer>
  );
}
