import Image from 'next/image';
import type { Locale } from '@/data/types';

type Step = { icon: string; title: string; paragraphs: { label?: string; text: string }[] };
const steps: Record<Locale, Step[]> = {
  en: [
    { icon: 'audit', title: 'UI Audit and Planning', paragraphs: [
      { text: 'High-level review of Figma files and live products to identify key challenges.' },
      { text: 'Definition of main goals and objectives for the design system.' },
      { text: 'Task list to tackle issues systematically.' },
    ] },
    { icon: 'tokens', title: 'From Styleguides to Design Tokens', paragraphs: [
      { label: 'Typography and Color', text: 'Audited existing styles, identifying inconsistencies and accessibility issues. Worked with front-end to create cohesive scales.' },
      { label: 'Grid System', text: 'Established spacing scale and responsive layout guidelines.' },
      { label: 'Icons', text: 'Implemented an icon library for common use cases and created custom icons for specific needs.' },
      { label: 'Tokens', text: 'Defined Primitive and Semantic Tokens with variable scoping, reducing design decisions and enabling future theming/modes.' },
    ] },
    { icon: 'components', title: 'Components and Templates', paragraphs: [
      { label: 'Components', text: 'Unified duplicated components across files. Rebuilt key components for better customization and responsiveness.' },
      { label: 'Guidelines', text: 'Created do’s and don’ts documentation to prevent misuse.' },
      { label: 'Templates', text: 'Built reusable templates for common sections and pages to streamline workflows.' },
    ] },
    { icon: 'documentation', title: 'Global Documentation', paragraphs: [
      { text: 'Developed a changelog and feedback mechanism to enable scalable design system maintenance.' },
      { text: 'Reorganized Figma files for better structure and easier navigation.' },
      { text: 'Introduced standardized file templates to align naming and organization practices.' },
      { text: 'Defined additional guidelines (e.g., error handling) to improve usability in experimental products.' },
    ] },
  ],
  es: [
    { icon: 'audit', title: 'Auditoría de UI y planificación', paragraphs: [
      { text: 'Revisión general de los archivos de Figma y los productos publicados para identificar los principales desafíos.' },
      { text: 'Definición de las metas y los objetivos principales del sistema de diseño.' },
      { text: 'Lista de tareas para abordar los problemas de forma sistemática.' },
    ] },
    { icon: 'tokens', title: 'De las guías de estilo a los design tokens', paragraphs: [
      { label: 'Tipografía y color', text: 'Audité los estilos existentes e identifiqué inconsistencias y problemas de accesibilidad. Trabajé con front-end para crear escalas coherentes.' },
      { label: 'Sistema de grillas', text: 'Definí una escala de espaciado y guías para layouts responsive.' },
      { label: 'Iconos', text: 'Implementé una biblioteca de iconos para los casos de uso habituales y creé iconos personalizados para necesidades específicas.' },
      { label: 'Tokens', text: 'Definí tokens primitivos y semánticos con alcances de variables, reduciendo las decisiones de diseño y preparando el sistema para futuros temas y modos.' },
    ] },
    { icon: 'components', title: 'Componentes y templates', paragraphs: [
      { label: 'Componentes', text: 'Unifiqué componentes duplicados entre archivos. Reconstruí los componentes principales para mejorar su personalización y adaptación a distintos tamaños de pantalla.' },
      { label: 'Guías de uso', text: 'Documenté usos correctos e incorrectos para prevenir errores.' },
      { label: 'Templates', text: 'Construí templates reutilizables para secciones y páginas frecuentes, agilizando los flujos de trabajo.' },
    ] },
    { icon: 'documentation', title: 'Documentación general', paragraphs: [
      { text: 'Desarrollé un registro de cambios y un mecanismo de feedback para facilitar el mantenimiento del sistema de diseño a medida que creciera.' },
      { text: 'Reorganicé los archivos de Figma para mejorar su estructura y facilitar la navegación.' },
      { text: 'Incorporé templates de archivos estandarizados para alinear los criterios de nombres y organización.' },
      { text: 'Definí guías adicionales, como el manejo de errores, para mejorar la usabilidad de los productos experimentales.' },
    ] },
  ],
};

export function DesignSystemSteps({ locale }: { locale: Locale }) {
  return <section aria-labelledby="design-system-steps" className="border-t py-10 md:py-14" style={{ color: 'var(--lab-secondary, #3f3f46)', borderColor: 'var(--lab-line, #e4e4e7)' }}>
    <h2 id="design-system-steps" className="mb-10 text-center text-lg font-semibold leading-snug" style={{ color: 'var(--lab-text, #18181b)' }}>{locale === 'es' ? 'Paso a paso' : 'Step by step'}</h2>
    <div className="relative">
      <span aria-hidden="true" className="pointer-events-none absolute bottom-5 left-5 top-5 border-l border-dashed border-[#c6bdff] md:bottom-auto md:left-0 md:right-0 md:top-5 md:border-l-0 md:border-t" />
    <ol className="relative grid gap-8 md:grid-cols-4">
      {steps[locale].map(step => <li key={step.icon} className="relative grid grid-cols-[40px_minmax(0,1fr)] items-start gap-x-4 md:block">
        <Image src={`/images/projects/poap-design-system/step-${step.icon}.webp`} alt="" width={80} height={80} sizes="40px" className="relative z-10 size-10 rounded-md md:mb-4" />
        <div>
          <h3 className="mb-3 text-sm font-semibold leading-snug" style={{ color: 'var(--lab-text, #18181b)' }}>{step.title}</h3>
          <div className="space-y-5 text-xs leading-relaxed">
            {step.paragraphs.map(paragraph => <p key={paragraph.text}>{paragraph.label && <><strong>{paragraph.label}:</strong><br /></>}{paragraph.text}</p>)}
          </div>
        </div>
      </li>)}
    </ol>
    </div>
  </section>;
}
