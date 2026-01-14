import React, { useState } from 'react';
import { Alert, Box, Button, Collapse, Stack, TextField, Typography, Link as MuiLink } from '@mui/material';

export interface ContactFormData {
  success: boolean;
  name: string;
  email: string;
  message: string;
}

interface Props {
  action?: string;
}

const textFieldSx = {
  '&:hover label': { color: 'primary.main' },
  '& label.Mui-focused': { color: 'primary.main' },
  '& .MuiOutlinedInput-root': {
    '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'primary.main' },
    '&.Mui-focused fieldset': { borderColor: 'primary.main' },
  },
};

export default function ContactForm({ action = 'https://www.therapie-tolk.de/api/contact' }: Props) {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data: ContactFormData = {
      name: String(formData.get('name') || ''),
      email: String(formData.get('email') || ''),
      message: String(formData.get('message') || ''),
      success: false
    };

    try {
      const response = await fetch(action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      let result: ContactFormData = {
        name: '',
        email: '',
        message: '',
        success: false
      };
      try {
        result = await response.json();
      } catch (jsonError) {
        setError('Antwort vom Server konnte nicht gelesen werden.');
        return;
      }

      form.reset();

      if (response.ok && result.success) {
        setSuccess(true);
        setTimeout(() => setSuccess(false), 8000);
      } else if (!response.ok) {
        setError(result.message || `Fehler beim Senden der E-Mail (Status: ${response.status}).`);
      } else {
        setError('Fehler beim Senden der E-Mail.');
      }
    } catch (err) {
      setError('Netzwerkfehler oder Server nicht erreichbar.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box component="section" aria-labelledby="contact-form-heading">
      <Collapse in={success}>
        <Alert severity="success" sx={{ mb: 2 }} role="alert">
          Vielen Dank für Ihre Nachricht! Ich melde mich zeitnah bei Ihnen.
        </Alert>
      </Collapse>
      <Collapse in={!!error}>
        <Alert severity="error" sx={{ mb: 2 }} role="alert">
          {error}
        </Alert>
      </Collapse>
      <Typography id="contact-form-heading" variant="h6" component="h3" sx={{ mb: 1 }}>
        Kontaktformular
      </Typography>
      <Box component="form" onSubmit={handleSubmit} noValidate>
        <TextField
          label="Ihr Name"
          name="name"
          required
          fullWidth
          aria-label="Ihr Name"
          sx={textFieldSx}
          disabled={loading}
        />
        <TextField
          label="Ihre E-Mail-Adresse"
          name="email"
          type="email"
          required
          fullWidth
          aria-label="Ihre E-Mail-Adresse"
          sx={{ ...textFieldSx, mt: 2 }}
          disabled={loading}
        />
        <TextField
          label="Ihre Nachricht"
          name="message"
          required
          multiline
          rows={5}
          fullWidth
          aria-label="Ihre Nachricht"
          sx={{ ...textFieldSx, mt: 2 }}
          disabled={loading}
        />
        <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ mt: 2 }}>
          <Button type="submit" color="primary" disabled={loading} aria-disabled={loading}>
            {loading ? 'Senden…' : 'Absenden'}
          </Button>
        </Stack>
        <Box sx={{ mt: 1 }}>
          <Typography variant="caption">
            *Pflichtfelder. Bitte beachten Sie unsere Hinweise zum{' '}
            <MuiLink href="/policy" target="_blank" underline="none">
              Datenschutz
            </MuiLink>.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
