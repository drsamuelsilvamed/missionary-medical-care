import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const clinicalContentPattern = /\b(symptom|symptoms|diagnos(?:is|tic)|prescri(?:ption|be)|medication|medical history|test result|patient|emergency|urgency|s[ií]ntoma|s[ií]ntomas|diagn[oó]stico|prescri(?:pci[oó]n|bir)|medicamento|antecedente|examen|paciente|emergencia|urgencia|sintoma|diagn[oó]stico|prescri(?:ç[aã]o|ç[aã]o)|medicamento|antecedente|exame|paciente|emerg[eê]ncia|urg[eê]ncia)\b/i;

function escapeHtml(value) {
  return String(value || '').replace(/[&<>'"]/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;',
  })[character]);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { firstName, lastName, email, country, profile, subject, message, acceptedPrivacy } = req.body;

    if (!firstName || !email || !message) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (acceptedPrivacy !== true) {
      return res.status(400).json({ error: 'Privacy and non-clinical confirmation is required' });
    }

    if (clinicalContentPattern.test(`${subject || ''}\n${message}`)) {
      return res.status(422).json({
        error: 'This institutional channel cannot receive clinical information or emergency requests. Please contact local emergency or health services.',
      });
    }

    const { data, error } = await resend.emails.send({
      from: 'MMC Contact Form <onboarding@resend.dev>',
      to: 'missionarymedicalcare@gmail.com',
      reply_to: email,
      subject: `MMC — contacto institucional: ${escapeHtml(subject)}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #171717;">
          <h2 style="color: #B8872C;">Nuevo mensaje de contacto</h2>
          <p>Has recibido un nuevo mensaje a través del formulario web de Missionary Medical Care.</p>
          <hr style="border: none; border-top: 1px solid #EFE8DD; margin: 20px 0;" />
          <p><strong>Nombre:</strong> ${escapeHtml(firstName)} ${escapeHtml(lastName)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>País:</strong> ${escapeHtml(country || 'No especificado')}</p>
          <p><strong>Perfil:</strong> ${escapeHtml(profile || 'No especificado')}</p>
          <p><strong>Asunto/Motivo:</strong> ${escapeHtml(subject)}</p>
          <p><strong>Mensaje:</strong></p>
          <div style="background-color: #FAF8F3; padding: 15px; border-radius: 4px; border: 1px solid #EFE8DD;">
            <p style="margin: 0;">${escapeHtml(message).replace(/\n/g, '<br/>')}</p>
          </div>
        </div>
      `,
    });

    if (error) {
      return res.status(400).json({ error });
    }

    return res.status(200).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
