
import { social } from '../data/content.js';

const RECIPIENT = social.email.replace(/^mailto:/i, '');
const ENDPOINT =
  import.meta.env.VITE_PROJECT_ENDPOINT || `https://formsubmit.co/ajax/${RECIPIENT}`;

const LABELS = {
  projeto: 'Tipo de projeto',
  ideia: 'Ideia',
  objetivo: 'Objetivo',
  contato: 'Contato',
};

export async function submitProject(data) {
  const fields = Object.fromEntries(
    Object.entries(data).map(([key, value]) => [LABELS[key] ?? key, String(value).trim()]),
  );

  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      ...fields,
      _subject: 'Novo projeto pelo site KromaStack Labs',
      _template: 'table',
      _captcha: 'false',
    }),
  });

  let result = null;
  try {
    result = await response.json();
  } catch {
  }

  const failed = !response.ok || result?.success === false || result?.success === 'false';
  if (failed) {
    throw new Error(result?.message || `Falha no envio (${response.status})`);
  }
  return { ok: true };
}
