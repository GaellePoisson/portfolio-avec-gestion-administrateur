// src/app/admin/profile/page.tsx
'use client';
import { useState, useEffect } from 'react';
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

interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  bio: string;
  github: string;
  linkedin: string;
  twitter: string;
}

export default function ProfilePage() {
  const [form, setForm] = useState<PersonalInfo>({
    name: '', title: '', email: '', phone: '',
    location: '', bio: '', github: '', linkedin: '', twitter: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/profile')
      .then((r) => r.json())
      .then((data) => { setForm(data); setLoading(false); })
      .catch(() => { setError('Erreur de chargement'); setLoading(false); });
  }, []);

  const handleChange = (field: keyof PersonalInfo) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Erreur de sauvegarde');
      setSuccess(true);
    } catch {
      setError('Erreur lors de la sauvegarde.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <PageContainer
      title="Profil"
      breadcrumbs={[{ title: 'Admin', path: '/admin' }, { title: 'Profil' }]}
    >
      {loading ? (
        <Typography color="text.secondary">Chargement...</Typography>
      ) : (
        <Box component="form" onSubmit={handleSubmit}>
          <Card sx={{ border: '1px solid', borderColor: 'divider', mb: 2 }}>
            <CardContent>
              <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
                Informations personnelles
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Nom complet" value={form.name} onChange={handleChange('name')} required />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Titre / Poste" value={form.title} onChange={handleChange('title')} required />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Email" type="email" value={form.email} onChange={handleChange('email')} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Téléphone" value={form.phone} onChange={handleChange('phone')} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Localisation" value={form.location} onChange={handleChange('location')} />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Bio"
                    multiline
                    rows={4}
                    value={form.bio}
                    onChange={handleChange('bio')}
                    helperText="Présentez-vous en quelques phrases."
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          <Card sx={{ border: '1px solid', borderColor: 'divider', mb: 3 }}>
            <CardContent>
              <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
                Réseaux sociaux
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={4}>
                  <TextField fullWidth label="GitHub (URL)" value={form.github} onChange={handleChange('github')} />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField fullWidth label="LinkedIn (URL)" value={form.linkedin} onChange={handleChange('linkedin')} />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField fullWidth label="Twitter (URL)" value={form.twitter} onChange={handleChange('twitter')} />
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button type="submit" variant="contained" disabled={saving}>
              {saving ? 'Sauvegarde...' : 'Sauvegarder les modifications'}
            </Button>
            <Button variant="outlined" href="/" target="_blank">
              Voir le portfolio ↗
            </Button>
          </Box>
        </Box>
      )}

      <Snackbar
        open={success}
        autoHideDuration={3000}
        onClose={() => setSuccess(false)}
        message="Profil mis à jour avec succès !"
      />
    </PageContainer>
  );
}
