// src/app/admin/experiences/[[...segments]]/page.tsx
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

export interface Experience {
  id: number;
  company: string;
  role: string;
  description: string;
  startDate: string;
  endDate: string;
  current: boolean;
}

export default function ExperiencesPage() {
  const params = useParams<{ segments?: string[] }>();
  const router = useRouter();
  const segments = params?.segments ?? [];
  const isNew = segments[0] === 'new';
  const isEdit = segments[1] === 'edit';
  const editId = isEdit ? Number(segments[0]) : undefined;
  const isList = segments.length === 0;

  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [form, setForm] = useState<Omit<Experience, 'id'>>({
    company: '', role: '', description: '', startDate: '', endDate: '', current: false,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isList) {
      fetch('/api/experiences?page=0&pageSize=100')
        .then((r) => r.json())
        .then((data) => { setExperiences(data.items); setLoading(false); })
        .catch(() => { setError('Erreur de chargement'); setLoading(false); });
    }
  }, [isList]);

  useEffect(() => {
    if (isEdit && editId) {
      fetch(`/api/experiences/${editId}`)
        .then((r) => r.json())
        .then((data) => { setForm({ company: data.company, role: data.role, description: data.description, startDate: data.startDate, endDate: data.endDate, current: data.current }); setLoading(false); })
        .catch(() => { setError('Expérience introuvable'); setLoading(false); });
    } else if (isNew) {
      setLoading(false);
    }
  }, [isEdit, editId, isNew]);

  const handleChange = (field: keyof Omit<Experience, 'id'>) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = field === 'current' ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const url = isEdit ? `/api/experiences/${editId}` : '/api/experiences';
      const method = isEdit ? 'PUT' : 'POST';
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      if (!res.ok) throw new Error('Erreur de sauvegarde');
      setSuccess(true);
      setTimeout(() => router.push('/admin/experiences'), 1500);
    } catch {
      setError('Erreur lors de la sauvegarde.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Supprimer cette expérience?')) return;
    try {
      const res = await fetch(`/api/experiences/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Erreur');
      setExperiences((prev) => prev.filter((e) => e.id !== id));
      setSuccess(true);
    } catch {
      setError('Erreur lors de la suppression.');
    }
  };

  if (isList) {
    return (
      <PageContainer title="Expériences" breadcrumbs={[{ title: 'Admin', path: '/admin' }, { title: 'Expériences' }]}>
        <Box sx={{ mb: 2 }}>
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => router.push('/admin/experiences/new')}>
            Nouvelle expérience
          </Button>
        </Box>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#1a1a1a' }}>
                <TableCell>Entreprise</TableCell>
                <TableCell>Poste</TableCell>
                <TableCell>Période</TableCell>
                <TableCell align="center">En cours</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {experiences.map((exp) => (
                <TableRow key={exp.id} sx={{ '&:hover': { backgroundColor: '#1a1a1a' } }}>
                  <TableCell>{exp.company}</TableCell>
                  <TableCell>{exp.role}</TableCell>
                  <TableCell>{exp.startDate} {exp.endDate ? `- ${exp.endDate}` : ''}</TableCell>
                  <TableCell align="center">{exp.current ? '✓' : '—'}</TableCell>
                  <TableCell align="right">
                    <IconButton size="small" onClick={() => router.push(`/admin/experiences/${exp.id}/edit`)}><EditIcon /></IconButton>
                    <IconButton size="small" color="error" onClick={() => handleDelete(exp.id)}><DeleteIcon /></IconButton>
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
    <PageContainer title={isEdit ? 'Modifier l\'expérience' : 'Nouvelle expérience'} breadcrumbs={[{ title: 'Admin', path: '/admin' }, { title: 'Expériences', path: '/admin/experiences' }, { title: isEdit ? 'Modifier' : 'Créer' }]}>
      {loading ? <Typography>Chargement...</Typography> : (
        <Box component="form" onSubmit={handleSubmit}>
          <Card sx={{ border: '1px solid', borderColor: 'divider', mb: 2 }}>
            <CardContent>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Entreprise" value={form.company} onChange={handleChange('company')} required />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Poste" value={form.role} onChange={handleChange('role')} required />
                </Grid>
                <Grid item xs={12}>
                  <TextField fullWidth multiline rows={3} label="Description" value={form.description} onChange={handleChange('description')} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Date de début (AAAA-MM)" type="month" value={form.startDate} onChange={handleChange('startDate')} required slotProps={{ input: { max: undefined } }} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Date de fin (AAAA-MM)" type="month" value={form.endDate} onChange={handleChange('endDate')} disabled={form.current} slotProps={{ input: { max: undefined } }} />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel control={<Checkbox checked={form.current} onChange={handleChange('current')} />} label="Poste actuel" />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button type="submit" variant="contained" disabled={saving}>{saving ? 'Sauvegarde...' : 'Enregistrer'}</Button>
            <Button variant="outlined" onClick={() => router.push('/admin/experiences')}>Annuler</Button>
          </Box>
        </Box>
      )}
      <Snackbar open={success} autoHideDuration={3000} onClose={() => setSuccess(false)}>
        <Alert severity="success">Expérience enregistrée avec succès!</Alert>
      </Snackbar>
    </PageContainer>
  );
}
