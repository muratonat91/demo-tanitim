import { useState } from 'react';

const field = 'mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-stone-900 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20';

export default function ContactForm() {
  const [state, setState] = useState('idle');

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setState('sending');
    try {
      const body = { project_code: import.meta.env.VITE_PROJECT_CODE, ...Object.fromEntries(new FormData(form)) };
      const r = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      if (!r.ok) throw new Error(String(r.status));
      form.reset();
      setState('sent');
    } catch {
      setState('error');
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-4">
      <label className="text-sm font-medium">Ad Soyad<input name="name" required maxLength={120} autoComplete="name" className={field} /></label>
      <label className="text-sm font-medium">E-posta<input name="email" type="email" required maxLength={200} autoComplete="email" className={field} /></label>
      <label className="text-sm font-medium">Telefon (isteğe bağlı)<input name="phone" type="tel" maxLength={40} autoComplete="tel" className={field} /></label>
      <label className="text-sm font-medium">Mesajınız<textarea name="message" required rows={4} maxLength={4000} className={field} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />
      <button disabled={state === 'sending'} className="rounded-lg bg-emerald-800 px-5 py-3 font-semibold text-white hover:bg-emerald-900 disabled:opacity-60">
        {state === 'sending' ? 'Gönderiliyor…' : 'Mesajı gönder'}
      </button>
      <p role="status" className="min-h-5 text-sm">
        {state === 'sent' && 'Mesajınız ulaştı, en kısa sürede dönüş yapacağız.'}
        {state === 'error' && 'Mesaj gönderilemedi. Lütfen biraz sonra tekrar deneyin.'}
      </p>
    </form>
  );
}
