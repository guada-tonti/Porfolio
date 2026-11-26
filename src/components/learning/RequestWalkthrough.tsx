'use client';

import { useState } from 'react';
import type { Locale } from '@/data/types';

const steps = {
  en: [
    ['Browser', 'You click Save. The frontend prepares a request with the note as its body.', 'POST /notes'],
    ['Network', 'The browser sends the request over an HTTPS connection to the server.', 'Browser → Server'],
    ['Backend', 'The server checks the note and stores it in a database in this example.', 'Validate → Store'],
    ['Response', 'The server replies that it created the note. The frontend can now show it in the list.', '201 Created'],
  ],
  es: [
    ['Navegador', 'Hacés clic en Guardar. El frontend prepara una solicitud y pone la nota en el cuerpo.', 'POST /notes'],
    ['Red', 'El navegador envía la solicitud al servidor por una conexión HTTPS.', 'Navegador → Servidor'],
    ['Backend', 'El servidor valida la nota y, en este ejemplo, la guarda en una base de datos.', 'Validar → Guardar'],
    ['Respuesta', 'El servidor confirma que creó la nota. El frontend ya puede mostrarla en la lista.', '201 Created'],
  ],
};

export function RequestWalkthrough({ locale }: { locale: Locale }) {
  const [step, setStep] = useState(0);
  const es = locale === 'es';
  const sequence = steps[locale];
  const [title, description, code] = sequence[step];
  return (
    <div className="mt-7 border-y border-zinc-200 py-5">
      <div role="status" aria-atomic="true">
        <p className="font-mono text-xs text-zinc-600">{step + 1} / {sequence.length}</p>
        <h3 className="mt-2 text-lg font-bold text-zinc-950">{title}</h3>
        <p className="mt-2">{description}</p>
        <code className="mt-3 block text-sm text-zinc-950">{code}</code>
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" disabled={step === 0} onClick={() => setStep(step - 1)} className="min-h-11 rounded-full border border-zinc-300 px-4 text-sm disabled:opacity-50">{es ? 'Anterior' : 'Previous'}</button>
        <button type="button" onClick={() => setStep((step + 1) % sequence.length)} className="min-h-11 rounded-full bg-zinc-950 px-4 text-sm text-white">
          {step === sequence.length - 1 ? (es ? 'Volver a empezar' : 'Start again') : (es ? 'Siguiente' : 'Next')}
        </button>
      </div>
    </div>
  );
}
