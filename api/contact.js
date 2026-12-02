import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const { name, contact, message } = req.body || {};

  if (!name?.trim() || !contact?.trim() || !message?.trim()) {
    return res.status(400).json({
      ok: false,
      error: 'Please fill in your name, phone or email, and what you need.',
    });
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const toEmail = process.env.CONTACT_TO_EMAIL || smtpUser;

  if (!smtpUser || !smtpPass || !toEmail) {
    return res.status(503).json({
      ok: false,
      fallback: 'whatsapp',
      error: 'Email delivery is not configured yet. Please send your message via WhatsApp below.',
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"Vantage Point Website" <${smtpUser}>`,
      to: toEmail,
      subject: `New Website Inquiry from ${name.trim()}`,
      text: [
        `Name: ${name.trim()}`,
        `Phone / Email: ${contact.trim()}`,
        '',
        'What they need:',
        message.trim(),
      ].join('\n'),
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Contact email error:', err);
    return res.status(500).json({
      ok: false,
      fallback: 'whatsapp',
      error: 'Could not send email right now. Please send your message via WhatsApp instead.',
    });
  }
}
