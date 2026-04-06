// src/app/admin/skills/[[...segments]]/page.tsx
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
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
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

export interface Skill {
  id: number;
  name: string;
  category: string;
  level: string;
}

const CATEGORIES = ['Frontend', 'Backend', 'Base de données', 'DevOps', 'Outils', 'Design', 'Autre'];
const LEVELS = ['Débutant', 'Intermédiaire', 'Avancé', 'Expert'];

export default function SkillsPage() {
  const params = useParams<{ segments?: string[] }>();
  const router = useRouter();
  const segments = params?.segments ?? [];
  const isNew = segments[0] === 'new';
  const isEdit = segments[1] === 'edit';
  const editId = isEdit ? Number(segments[0]) : undefined;
  const isList = segments.length === 0;

  const [skills, setSkills] = useState<Skill[]>([]);
  const [form, setForm] = useState<Omit<Skill, 'id'>>({ name: '', category: 'Frontend', level: 'Intermédiaire' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isList) {
      fetch('/api/skills?page=0&pageSize=100')
        .then((r) => r.json())
        .then((data) => { setSkills(data.items); setLoading(false); })
        .catch(() => { setError('Erreur de chargement'); setLoading(false); });
    }
  }, [isList]);

  useEffect(() => {
    if (isEdit && editId) {
      fetch(`/api/skills/${editId}`)
        .then((r) => r.json())
        .then((data) => { setForm({ name: data.name, category: data.category, level: data.level }); setLoading(false); })
        .catch(() => { setError('Compétence introuvable'); setLoading(false); });
    } else if (isNew) {
      setLoading(false);
    }
  }, [isEdit, editId, isNew]);

  const handleChange = (field: keyof Omit<Skill, 'id'>) => (e: any) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const url = isEdit ? `/api/skills/${editId}` : '/api/skills';
      const method = isEdit ? 'PUT' : 'POST';
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      if (!res.ok) throw new Error('Erreur de sauvegarde');
      setSuccess(true);
      setTimeout(() => router.push('/admin/skills'), 1500);
    } catch {
      setError('Erreur lors de la sauvegarde.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Supprimer cette compétence?')) return;
    try {
      const res = await fetch(`/api/skills/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Erreur');
      setSkills((prev) => prev.filter((s) => s.id !== id));
      setSuccess(true);
    } catch {
      setError('Erreur lors de la suppression.');
    }
  };

  if (isList) {
    return (
      <PageContainer title="Compétences" breadcrumbs={[{ title: 'Admin', path: '/admin' }, { title: 'Compétences' }]}>
        <Box sx={{ mb: 2 }}>
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => router.push('/admin/skills/new')}>
            Nouvelle compétence
          </Button>
        </Box>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#1a1a1a' }}>
                <TableCell>Compétence</TableCell>
                <TableCell>Catégorie</TableCell>
                <TableCell>Niveau</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {skills.map((skill) => (
                <TableRow key={skill.id} sx={{ '&:hover': { backgroundColor: '#1a1a1a' } }}>
                  <TableCell>{skill.name}</TableCell>
                  <TableCell>{skill.category}</TableCell>
                  <TableCell>{skill.level}</TableCell>
                  <TableCell align="right">
                    <IconButton size="small" onClick={() => router.push(`/admin/skills/${skill.id}/edit`)}><EditIcon /></IconButton>
                    <IconButton size="small" color="error" onClick={() => handleDelete(skill.id)}><DeleteIcon /></IconButton>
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
    <PageContainer title={isEdit ? 'Modifier la compétence' : 'Nouvelle compétence'} breadcrumbs={[{ title: 'Admin', path: '/admin' }, { title: 'Compétences', path: '/admin/skills' }, { title: isEdit ? 'Modifier' : 'Créer' }]}>
      {loading ? <Typography>Chargement...</Typography> : (
        <Box component="form" onSubmit={handleSubmit}>
          <Card sx={{ border: '1px solid', borderColor: 'divider', mb: 2 }}>
            <CardContent>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField fullWidth label="Nom de la compétence" value={form.name} onChange={handleChange('name')} required />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Catégorie</InputLabel>
                    <Select value={form.category} label="Catégorie" onChange={handleChange('category')}>
                      {CATEGORIES.map((cat) => <MenuItem key={cat} value={cat}>{cat}</MenuItem>)}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Niveau</InputLabel>
                    <Select value={form.level} label="Niveau" onChange={handleChange('level')}>
                      {LEVELS.map((lev) => <MenuItem key={lev} value={lev}>{lev}</MenuItem>)}
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button type="submit" variant="contained" disabled={saving}>{saving ? 'Sauvegarde...' : 'Enregistrer'}</Button>
            <Button variant="outlined" onClick={() => router.push('/admin/skills')}>Annuler</Button>
          </Box>
        </Box>
      )}
      <Snackbar open={success} autoHideDuration={3000} onClose={() => setSuccess(false)}>
        <Alert severity="success">Compétence enregistrée avec succès!</Alert>
      </Snackbar>
    </PageContainer>
  );
}
          show: `Compétence ${showId ?? ''}`,
        }}
      />
    </PageContainer>
  );
}
