import emailjs from '@emailjs/browser';

/** Invia l'email di una demo con EmailJS. Se l'invio non è possibile genera un errore, così il form non mostra un finto successo. */
export async function sendDemoEmail(params: Record<string, string>) {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    throw new Error('il servizio email non è configurato, nessuna email è stata inviata.');
  }

  await emailjs.send(serviceId, templateId, params, publicKey);
}
