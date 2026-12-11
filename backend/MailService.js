const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors({
  origin: ['http://localhost:5173', 'https://therapie-tolk.de', 'https://www.therapie-tolk.de'],
  methods: ['POST', 'GET', 'OPTIONS'],
  credentials: true
}));
app.use(express.json({ limit: '200kb' }));

const REQUIRED_ENV = ['GMAIL_USER', 'GMAIL_APP_PASSWORD'];
const missing = REQUIRED_ENV.filter((k) => !process.env[k]);
if (missing.length) {
  console.error(`[startup] Fehlende ENV Variablen: ${missing.join(', ')}`);
}

const DEBUG_EMAIL = (process.env.DEBUG_EMAIL || '').toLowerCase() === 'true';
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
  logger: DEBUG_EMAIL,
});

transporter
  .verify()
  .then(() => console.log('[startup] SMTP Verbindung erfolgreich verifiziert'))
  .catch((err) => console.error('[startup] SMTP Verify fehlgeschlagen:', err?.message || err));

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'mail', time: new Date().toISOString() });
});

app.post('/api/contact', async (req, res) => {
  const { name, email, message, onlineAppointment, topic, partner } = req.body;

  const toBoolean = (v) => {
    if (typeof v === 'boolean') return v;
    if (typeof v === 'number') return v === 1;
    if (typeof v === 'string') {
      const s = v.trim().toLowerCase();
      return ['true', '1', 'yes', 'ja', 'on'].includes(s);
    }
    return false;
  };
  const hasSelection = typeof onlineAppointment !== 'undefined' && onlineAppointment !== null;
  const wantsOnline = hasSelection ? toBoolean(onlineAppointment) : null;

  if (DEBUG_EMAIL) {
    console.log('[contact] incoming body:', req.body);
  }

  const clean = (v) => (typeof v === 'string' ? v.trim() : '');
  // Für die HTML-Mail: Eingaben nie ungefiltert als Markup übernehmen.
  const escapeHtml = (v) =>
    String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Optionales Anliegen aus dem Kontaktformular; nur bekannte Schlüssel werden übernommen.
  const TOPIC_LABELS = {
    therapie: 'Therapie oder Beratung (Einzeltermin)',
    'paar-familie': 'Paar- oder Familientermin',
    coaching: 'Persönlichkeitsentwicklung & Coaching',
    unternehmen: 'Anfrage für ein Unternehmen',
    kooperation: 'Kooperationspartner',
    unsicher: 'Noch unsicher',
  };
  const topicKey = clean(topic);
  const topicLabel = Object.prototype.hasOwnProperty.call(TOPIC_LABELS, topicKey) ? TOPIC_LABELS[topicKey] : 'Keine Angabe';
  // Name des Kooperationspartners: freier Text, nur beim Anliegen „Kooperationspartner“.
  // Einzeilig und begrenzt, damit er die Mail nicht verformt.
  const isPartnerTopic = topicKey === 'kooperation';
  const cPartner = isPartnerTopic ? clean(partner).replace(/\s+/g, ' ').slice(0, 120) : '';
  const cName = clean(name);
  const cEmail = clean(email);
  const cMessage = clean(message);
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const validationErrors = [];
  if (!cName) validationErrors.push('Name ist erforderlich.');
  if (!emailRe.test(cEmail)) validationErrors.push('E-Mail-Adresse ist ungültig.');
  if (isPartnerTopic && !cPartner) validationErrors.push('Bitte geben Sie den Namen des Kooperationspartners an.');
  if (!cMessage || cMessage.length < 20) validationErrors.push('Nachricht muss mindestens 20 Zeichen enthalten.');
  if (!hasSelection) validationErrors.push('Bitte wählen Sie die Terminart (Online oder Praxis).');
  if (validationErrors.length) {
    return res.status(400).json({ success: false, message: validationErrors.join(' ') });
  }

  const mailOptions = {
    from: `Therapie Tolk <${process.env.GMAIL_USER}>`,
    replyTo: cEmail,
    to: process.env.GMAIL_USER,
    subject: `Neue Kontaktanfrage von ${cName}`,
    text: `Name: ${cName}\nEmail: ${cEmail}\nAnliegen: ${topicLabel}\n${cPartner ? `Kooperationspartner: ${cPartner}\n` : ''}\nNachricht:\n${cMessage}\nTerminart: ${wantsOnline ? 'Online' : 'Praxis'}`,
    html: `
      <div style="font-family: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif; line-height: 1.45;">
        <p><strong>Name:</strong> ${escapeHtml(cName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(cEmail)}</p>
        <p><strong>Anliegen:</strong> ${escapeHtml(topicLabel)}</p>
        ${cPartner ? `<p><strong>Kooperationspartner:</strong> ${escapeHtml(cPartner)}</p>` : ''}
        <p><strong>Nachricht:</strong><br/>${escapeHtml(cMessage || '').replace(/\n/g, '<br/>')}</p>
        <p><strong>Terminart:</strong> ${wantsOnline ? 'Online' : 'Praxis'}</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true, message: 'E-Mail erfolgreich gesendet!' });
  } catch (error) {
    console.error('Mailfehler:', {
      message: error?.message,
      code: error?.code,
      response: error?.response,
      responseCode: error?.responseCode,
      command: error?.command,
    });
    const base = { success: false, message: 'Fehler beim Senden der E-Mail.' };
    if (DEBUG_EMAIL) {
      base.error = {
        message: error?.message,
        code: error?.code,
        response: error?.response,
        responseCode: error?.responseCode,
        command: error?.command,
      };
    }
    res.status(500).json(base);
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Backend läuft auf Port ${PORT}`);
});