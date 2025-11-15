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

// Validate required env
const REQUIRED_ENV = ['GMAIL_USER', 'GMAIL_APP_PASSWORD'];
const missing = REQUIRED_ENV.filter((k) => !process.env[k]);
if (missing.length) {
  console.error(`[startup] Fehlende ENV Variablen: ${missing.join(', ')}`);
}

// Optional verbose logging for mail transport when debugging
const DEBUG_EMAIL = (process.env.DEBUG_EMAIL || '').toLowerCase() === 'true';

// Create reusable transporter using SMTP (recommended for Gmail App Passwords)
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

// Verify connection on startup for clearer diagnostics
transporter
  .verify()
  .then(() => console.log('[startup] SMTP Verbindung erfolgreich verifiziert'))
  .catch((err) => console.error('[startup] SMTP Verify fehlgeschlagen:', err?.message || err));

// Simple health endpoint
app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'mail', time: new Date().toISOString() });
});

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;

  const mailOptions = {
    from: `Therapie Tolk <${process.env.GMAIL_USER}>`,
    replyTo: email,
    to: process.env.GMAIL_USER,
    subject: `Neue Kontaktanfrage von ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\nNachricht:\n${message}`,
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