import React, { useState } from 'react';
import { Alert, Box, Button, Collapse, Stack, TextField, Typography, Link as MuiLink, FormControlLabel, Radio, RadioGroup, FormControl, FormHelperText, MenuItem } from '@mui/material';

export interface ContactFormData {
  success: boolean;
  name: string;
  email: string;
  onlineAppointment?: boolean;
  /** Optionales Anliegen, siehe TOPICS. Das Backend kennt dieselben Schlüssel. */
  topic?: string;
  /** Name des Kooperationspartners, nur beim Anliegen PARTNER_TOPIC. */
  partner?: string;
  message: string;
}

/** Bei diesem Anliegen erscheint das Feld für den Namen des Kooperationspartners. */
const PARTNER_TOPIC = 'kooperation';
const PARTNER_MAX_LENGTH = 120;

const TOPICS = [
  { value: 'therapie', label: 'Therapie oder Beratung (Einzeltermin)' },
  { value: 'paar-familie', label: 'Paar- oder Familientermin' },
  { value: 'coaching', label: 'Persönlichkeitsentwicklung & Coaching' },
  { value: 'unternehmen', label: 'Anfrage für ein Unternehmen' },
  { value: PARTNER_TOPIC, label: 'Kooperationspartner' },
  { value: 'unsicher', label: 'Ich bin noch unsicher' },
];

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
  const [appointmentType, setAppointmentType] = useState<string | null>(null);
  const [topic, setTopic] = useState('');
  const [nameError, setNameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [partnerError, setPartnerError] = useState<string | null>(null);
  const [messageError, setMessageError] = useState<string | null>(null);
  const [appointmentError, setAppointmentError] = useState<string | null>(null);

  const validateEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);
    setNameError(null);
    setEmailError(null);
    setPartnerError(null);
    setMessageError(null);
    setAppointmentError(null);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const partner = topic === PARTNER_TOPIC ? String(formData.get('partner') || '').trim() : '';

    let hasError = false;
    if (!name) {
      setNameError('Bitte geben Sie Ihren Namen ein.');
      hasError = true;
    }
    if (!email || !validateEmail(email)) {
      setEmailError('Bitte eine gültige E-Mail-Adresse eingeben.');
      hasError = true;
    }
    if (topic === PARTNER_TOPIC && !partner) {
      setPartnerError('Bitte geben Sie den Namen des Kooperationspartners ein.');
      hasError = true;
    }
    if (!message || message.length < 20) {
      setMessageError('Ihre Nachricht muss mindestens 20 Zeichen enthalten.');
      hasError = true;
    }
    if (!appointmentType) {
      setAppointmentError('Bitte wählen Sie Online Termin oder Termin in der Praxis.');
      hasError = true;
    }

    if (hasError) {
      setLoading(false);
      return;
    }

    const data: ContactFormData = { name, email, message, onlineAppointment: appointmentType === 'online', success: false };
    if (topic) data.topic = topic;
    if (partner) data.partner = partner;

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
        onlineAppointment: false,
        success: false
      };
      try {
        result = await response.json();
      } catch (jsonError) {
        setError('Antwort vom Server konnte nicht gelesen werden.');
        return;
      }

      form.reset();
      setAppointmentType(null);
      setTopic('');
      setNameError(null);
      setEmailError(null);
      setPartnerError(null);
      setMessageError(null);
      setAppointmentError(null);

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
      <Typography id="contact-form-heading" variant="h6" component="h2" sx={{ mt: 0, mb: 3 }}>
        Kontaktformular
      </Typography>
      <Box component="form" onSubmit={handleSubmit} noValidate>
        <TextField
          label="Ihr Name"
          name="name"
          required
          fullWidth
          aria-label="Ihr Name"
          error={!!nameError}
          helperText={nameError || ''}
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
          error={!!emailError}
          helperText={emailError || ''}
          sx={{ ...textFieldSx, mt: 2 }}
          disabled={loading}
        />
        <TextField
          select
          label="Worum geht es? (optional)"
          name="topic"
          value={topic}
          onChange={(e) => {
            setTopic(e.target.value);
            setPartnerError(null);
          }}
          fullWidth
          sx={{ ...textFieldSx, mt: 2 }}
          disabled={loading}
        >
          <MenuItem value="">
            <em>Keine Angabe</em>
          </MenuItem>
          {TOPICS.map((t) => (
            <MenuItem key={t.value} value={t.value}>
              {t.label}
            </MenuItem>
          ))}
        </TextField>
        {topic === PARTNER_TOPIC && (
          <TextField
            label="Name des Kooperationspartners"
            name="partner"
            required
            fullWidth
            autoComplete="organization"
            aria-label="Name des Kooperationspartners"
            error={!!partnerError}
            helperText={partnerError || ''}
            slotProps={{ htmlInput: { maxLength: PARTNER_MAX_LENGTH } }}
            sx={{ ...textFieldSx, mt: 2 }}
            disabled={loading}
          />
        )}
        <TextField
          label="Ihre Nachricht"
          name="message"
          required
          multiline
          rows={5}
          fullWidth
          aria-label="Ihre Nachricht"
          error={!!messageError}
          helperText={messageError || ''}
          sx={{ ...textFieldSx, mt: 2 }}
          disabled={loading}
        />
        <FormControl component="fieldset" sx={{ mt: 2 }} error={!!appointmentError}>
          <RadioGroup
            row
            name="appointmentType"
            value={appointmentType ?? ''}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAppointmentType(e.target.value)}
          >
            <FormControlLabel value="online" control={<Radio />} label={<Typography variant="body2" component="span">Online Termin</Typography>} />
            <FormControlLabel value="praxis" control={<Radio />} label={<Typography variant="body2" component="span">Termin in der Praxis</Typography>} />
          </RadioGroup>
          <FormHelperText>{appointmentError || ''}</FormHelperText>
        </FormControl>
        <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ mt: 2 }}>
          <Button type="submit" variant="contained" color="primary" disabled={loading} aria-disabled={loading}>
            {loading ? 'Senden…' : 'Absenden'}
          </Button>
        </Stack>
        <Box sx={{ mt: 1 }}>
          <Typography variant="caption">
            *Pflichtfelder. Bitte beachten Sie unsere Hinweise zum{' '}
            <MuiLink href="/policy" target="_blank" sx={{ color: 'text.primary', textDecorationColor: '#85ab7f', textDecorationThickness: '2px', textUnderlineOffset: '0.22em' }}>
              Datenschutz
            </MuiLink>.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
