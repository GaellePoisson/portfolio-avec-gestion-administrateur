// src/app/admin/projects/[[...segments]]/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { PageContainer } from '@toolpad/core/PageContainer';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import IconButton from '@mui/material/IconButton';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import Paper from '@mui/material/Paper';

export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string;
  link: string;
  year: number;
  featured: boolean;
}

export default function ProjectsPage() {
  const params = useParams<{ segments?: string[] }>();
  const router = useRouter();
  const segments = params?.segments ?? [];
  const isNew = segments[0] === 'new';
  const isEdit = segments[1] === 'edit';
  const editId = isEdit ? Number(segments[0]) : undefined;
  const isList = segments.length === 0;

  const [projects, setProjects] = useState<Project[]>([]);
  const [form, setForm] = useState<Omit<Project, 'id'>>({
    title: '', description: '', technologies: '', link: '', year: new Date().getFullYear(), featured: false,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Charger la liste des projets
  useEffect(() => {
    if (isList) {
      fetch('/api/projects?page=0&pageSize=100')
        .then((r) => r.json())
        .then((data) => { setProjects(data.items); setLoading(false); })
        .catch(() => { setError('Erreur de chargement'); setLoading(false); });
    }
  }, [isList]);

  // Charger le projet pour édition
  useEffect(() => {
    if (isEdit && editId) {
      fetch(`/api/projects/${editId}`)
        .then((r) => r.json())
        .then((data) => { setForm({ title: data.title, description: data.description, technologies: data.technologies, link: data.link, year: data.year, featured: data.featured }); setLoading(false); })
        .catch(() => { setError('Projet introuvable'); setLoading(false); });
    } else if (isNew) {
      setLoading(false);
    }
  }, [isEdit, editId, isNew]);

  const handleChange = (field: keyof Omit<Project, 'id'>) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = field === 'featured' ? e.target.checked : field === 'year' ? Number(e.target.value) : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const url = isEdit ? `/api/projects/${editId}` : '/api/projects';
      const method = isEdit ? 'PUT' : 'POST';
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      if (!res.ok) throw new Error('Erreur de sauvegarde');
      setSuccess(true);
      setTimeout(() => router.push('/admin/projects'), 1500);
    } catch {
      setError('Erreur lors de la sauvegarde.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Supprimer ce projet?')) return;
    try {
      const res = await fetch(`/api/projects/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Erreur');
      setProjects((prev) => prev.filter((p) => p.id !== id));
      setSuccess(true);
    } catch {
      setError('Erreur lors de la suppression.');
    }
  };

  if (isList) {
    return (
      <PageContainer title="Projets" breadcrumbs={[{ title: 'Admin', path: '/admin' }, { title: 'Projets' }]}>
        <Box sx={{ mb: 2 }}>
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => router.push('/admin/projects/new')}>
            Nouveau projet
          </Button>
        </Box>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#1a1a1a' }}>
                <TableCell>Titre</TableCell>
                <TableCell>Année</TableCell>
                <TableCell align="center">En vedette</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {projects.map((project) => (
                <TableRow key={project.id} sx={{ '&:hover': { backgroundColor: '#1a1a1a' } }}>
                  <TableCell>{project.title}</TableCell>
                  <TableCell>{project.year}</TableCell>
                  <TableCell align="center">{project.featured ? '✓' : '—'}</TableCell>
                  <TableCell align="right">
                    <IconButton size="small" onClick={() => router.push(`/admin/projects/${project.id}/edit`)}><EditIcon /></IconButton>
                    <IconButton size="small" color="error" onClick={() => handleDelete(project.id)}><DeleteIcon /></IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </PageContainer>
    );
  }

  return (
    <PageContainer title={isEdit ? 'Modifier le projet' : 'Nouveau projet'} breadcrumbs={[{ title: 'Admin', path: '/admin' }, { title: 'Projets', path: '/admin/projects' }, { title: isEdit ? 'Modifier' : 'Créer' }]}>
      {loading ? <Typography>Chargement...</Typography> : (
        <Box component="form" onSubmit={handleSubmit}>
          <Card sx={{ border: '1px solid', borderColor: 'divider', mb: 2 }}>
            <CardContent>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField fullWidth label="Titre" value={form.title} onChange={handleChange('title')} required />
                </Grid>
                <Grid item xs={12}>
                  <TextField fullWidth multiline rows={4} label="Description" value={form.description} onChange={handleChange('description')} required />
                </Grid>
                <Grid item xs={12}>
                  <TextField fullWidth label="Technologies (séparées par des virgules)" value={form.technologies} onChange={handleChange('technologies')} required />
                </Grid>
                <Grid item xs={12}>
                  <TextField fullWidth label="Lien du projet" value={form.link} onChange={handleChange('link')} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth type="number" label="Année" value={form.year} onChange={handleChange('year')} required />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControlLabel control={<Checkbox checked={form.featured} onChange={handleChange('featured')} />} label="En vedette" />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button type="submit" variant="contained" disabled={saving}>{saving ? 'Sauvegarde...' : 'Enregistrer'}</Button>
            <Button variant="outlined" onClick={() => router.push('/admin/projects')}>Annuler</Button>
          </Box>
        </Box>
      )}
      <Snackbar open={success} autoHideDuration={3000} onClose={() => setSuccess(false)}>
        <Alert severity="success">Projet enregistré avec succès!</Alert>
      </Snackbar>
    </PageContainer>
  );
}
