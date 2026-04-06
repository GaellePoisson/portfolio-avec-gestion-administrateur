// src/app/admin/education/[[...segments]]/page.tsx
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

export interface Education {
  id: number;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
}

export default function EducationPage() {
  const params = useParams<{ segments?: string[] }>();
  const router = useRouter();
  const segments = params?.segments ?? [];
  const isNew = segments[0] === 'new';
  const isEdit = segments[1] === 'edit';
  const editId = isEdit ? Number(segments[0]) : undefined;
  const isList = segments.length === 0;

  const [educations, setEducations] = useState<Education[]>([]);
  const [form, setForm] = useState<Omit<Education, 'id'>>({
    school: '', degree: '', field: '', startDate: '', endDate: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isList) {
      fetch('/api/education?page=0&pageSize=100')
        .then((r) => r.json())
        .then((data) => { setEducations(data.items); setLoading(false); })
        .catch(() => { setError('Erreur de chargement'); setLoading(false); });
    }
  }, [isList]);

  useEffect(() => {
    if (isEdit && editId) {
      fetch(`/api/education/${editId}`)
        .then((r) => r.json())
        .then((data) => { setForm({ school: data.school, degree: data.degree, field: data.field, startDate: data.startDate, endDate: data.endDate }); setLoading(false); })
        .catch(() => { setError('Formation introuvable'); setLoading(false); });
    } else if (isNew) {
      setLoading(false);
    }
  }, [isEdit, editId, isNew]);

  const handleChange = (field: keyof Omit<Education, 'id'>) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const url = isEdit ? `/api/education/${editId}` : '/api/education';
      const method = isEdit ? 'PUT' : 'POST';
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      if (!res.ok) throw new Error('Erreur de sauvegarde');
      setSuccess(true);
      setTimeout(() => router.push('/admin/education'), 1500);
    } catch {
      setError('Erreur lors de la sauvegarde.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Supprimer cette formation?')) return;
    try {
      const res = await fetch(`/api/education/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Erreur');
      setEducations((prev) => prev.filter((e) => e.id !== id));
      setSuccess(true);
    } catch {
      setError('Erreur lors de la suppression.');
    }
  };

  if (isList) {
    return (
      <PageContainer title="Formations" breadcrumbs={[{ title: 'Admin', path: '/admin' }, { title: 'Formations' }]}>
        <Box sx={{ mb: 2 }}>
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => router.push('/admin/education/new')}>
            Nouvelle formation
          </Button>
        </Box>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#1a1a1a' }}>
                <TableCell>École</TableCell>
                <TableCell>Diplôme</TableCell>
                <TableCell>Spécialité</TableCell>
                <TableCell>Période</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {educations.map((edu) => (
                <TableRow key={edu.id} sx={{ '&:hover': { backgroundColor: '#1a1a1a' } }}>
                  <TableCell>{edu.school}</TableCell>
                  <TableCell>{edu.degree}</TableCell>
                  <TableCell>{edu.field}</TableCell>
                  <TableCell>{edu.startDate} {edu.endDate ? `- ${edu.endDate}` : ''}</TableCell>
                  <TableCell align="right">
                    <IconButton size="small" onClick={() => router.push(`/admin/education/${edu.id}/edit`)}><EditIcon /></IconButton>
                    <IconButton size="small" color="error" onClick={() => handleDelete(edu.id)}><DeleteIcon /></IconButton>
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
    <PageContainer title={isEdit ? 'Modifier la formation' : 'Nouvelle formation'} breadcrumbs={[{ title: 'Admin', path: '/admin' }, { title: 'Formations', path: '/admin/education' }, { title: isEdit ? 'Modifier' : 'Créer' }]}>
      {loading ? <Typography>Chargement...</Typography> : (
        <Box component="form" onSubmit={handleSubmit}>
          <Card sx={{ border: '1px solid', borderColor: 'divider', mb: 2 }}>
            <CardContent>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField fullWidth label="École / Établissement" value={form.school} onChange={handleChange('school')} required />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Diplôme" value={form.degree} onChange={handleChange('degree')} required />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Spécialité / Domaine" value={form.field} onChange={handleChange('field')} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Date de début (AAAA-MM)" type="month" value={form.startDate} onChange={handleChange('startDate')} required slotProps={{ input: { max: undefined } }} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Date de fin (AAAA-MM)" type="month" value={form.endDate} onChange={handleChange('endDate')} slotProps={{ input: { max: undefined } }} />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button type="submit" variant="contained" disabled={saving}>{saving ? 'Sauvegarde...' : 'Enregistrer'}</Button>
            <Button variant="outlined" onClick={() => router.push('/admin/education')}>Annuler</Button>
          </Box>
        </Box>
      )}
      <Snackbar open={success} autoHideDuration={3000} onClose={() => setSuccess(false)}>
        <Alert severity="success">Formation enregistrée avec succès!</Alert>
      </Snackbar>
    </PageContainer>
  );
}
