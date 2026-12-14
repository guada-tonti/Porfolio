'use client';

import { useRef, useState, useEffect } from 'react';
import { Check, Copy } from 'lucide-react';
import type { Locale } from '@/data/types';

export function PromptBlock({ prompt, locale }: { prompt: string; locale: Locale }) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const es = locale === 'es';

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setFailed(false);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setFailed(true);
    }
  }

  return (
    <div>
      <div className="relative rounded-lg border border-zinc-200 bg-zinc-50/60 p-4 pr-14">
        <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-zinc-700"><code>{prompt}</code></pre>
        <button type="button" onClick={copyPrompt}
          aria-label={copied ? (es ? 'Prompt copiado' : 'Prompt copied') : (es ? 'Copiar prompt' : 'Copy prompt')}
          title={es ? 'Copiar prompt' : 'Copy prompt'}
          className="absolute right-2 top-2 flex size-9 items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-zinc-200/50 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500">
          {copied ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
        </button>
      </div>
      <span role="status" className={failed ? 'mt-2 block text-xs text-zinc-500' : 'sr-only'}>
        {failed ? (es ? 'No se pudo copiar. Podés seleccionar el texto y copiarlo manualmente.' : 'Could not copy. Select the text to copy it manually.') : copied ? (es ? 'Prompt copiado' : 'Prompt copied') : ''}
      </span>
    </div>
  );
}
