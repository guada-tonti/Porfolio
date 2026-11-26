import { EcosystemVisual } from './EcosystemVisual';
import type { Locale } from '@/data/types';
import type { LearningSection } from '@/data/learning';
import { RequestWalkthrough } from './RequestWalkthrough';

function Flow({ steps }: { steps: string[] }) {
  return <ol className="mt-3 space-y-2 font-mono text-sm text-zinc-700">
    {steps.map((step, index) => <li key={step}>{index > 0 && <span aria-hidden="true" className="mr-2 text-zinc-500">↓</span>}{step}</li>)}
  </ol>;
}

export function ArticleVisual({ visual, locale }: { visual: NonNullable<LearningSection['visual']>; locale: Locale }) {
  const es = locale === 'es';
  if (visual === 'ecosystem-models') return <EcosystemVisual kind="models" locale={locale} />;
  if (visual === 'ecosystem-platforms') return <EcosystemVisual kind="platforms" locale={locale} />;
  if (visual === 'ecosystem-control') return <EcosystemVisual kind="control" locale={locale} />;
  if (visual === 'ecosystem-connections') return <EcosystemVisual kind="connections" locale={locale} />;
  if (visual === 'request') return <RequestWalkthrough locale={locale} />;
  if (visual === 'hierarchy') return (
    <figure className="mt-7 border-l border-zinc-300 pl-5">
      <figcaption className="font-semibold">{es ? 'Del campo general a una técnica' : 'From the broad field to one technique'}</figcaption>
      <Flow steps={es ? ['Inteligencia artificial', 'Aprendizaje automático', 'Aprendizaje profundo con redes neuronales'] : ['Artificial intelligence', 'Machine learning', 'Deep learning with neural networks']} />
      <p className="mt-4 text-sm">{es ? 'Muchos sistemas generativos actuales usan aprendizaje profundo.' : 'Many modern generative systems use deep learning.'}</p>
    </figure>
  );
  return (
    <figure className="mt-7 border-y border-zinc-200 py-5">
      <figcaption className="font-serif text-xl italic">{es ? 'Entrenar ajusta los pesos. Inferir los aplica.' : 'Training adjusts weights. Inference uses them.'}</figcaption>
      <div className="mt-5 grid gap-6 sm:grid-cols-2">
        <div>
          <h3 className="font-semibold">{es ? 'Entrenamiento' : 'Training'}</h3>
          <Flow steps={es ? ['Ejemplos', 'Predicción y cálculo de la pérdida', 'Ajuste de pesos y repetición'] : ['Examples', 'Prediction and loss calculation', 'Weight update and repeat']} />
        </div>
        <div>
          <h3 className="font-semibold">{es ? 'Inferencia' : 'Inference'}</h3>
          <Flow steps={es ? ['Entrada nueva', 'Modelo con pesos aprendidos', 'Resultado'] : ['New input', 'Model with learned weights', 'Output']} />
        </div>
      </div>
    </figure>
  );
}
