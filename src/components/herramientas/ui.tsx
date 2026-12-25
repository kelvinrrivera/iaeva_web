import { useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export const inputClass =
  'w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 focus:border-iaeva-blue-dark focus:outline-none focus:ring-2 focus:ring-iaeva-blue/40';

export const Field = ({ label, children, className }: { label: string; children: ReactNode; className?: string }) => (
  <label className={cn('block text-sm font-medium text-gray-700', className)}>
    <span className="mb-1 block">{label}</span>
    {children}
  </label>
);

export const Button = ({ primary, className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { primary?: boolean }) => (
  <button
    type="button"
    className={cn(
      'inline-flex min-h-[44px] items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-iaeva-blue/60 disabled:opacity-50',
      primary ? 'bg-iaeva-blue-dark text-white hover:bg-[#02527f]' : 'border border-gray-300 bg-white text-gray-800 hover:bg-gray-50',
      className,
    )}
    {...props}
  />
);

/** Copia al portapapeles y lo confirma en el propio botón. */
export const CopyButton = ({ text, label = 'Copiar', primary }: { text: string; label?: string; primary?: boolean }) => {
  const [state, setState] = useState<'idle' | 'ok' | 'error'>('idle');
  return (
    <Button
      primary={primary}
      aria-live="polite"
      onClick={async () => {
        try { await navigator.clipboard.writeText(text); setState('ok'); } catch { setState('error'); }
        setTimeout(() => setState('idle'), 2000);
      }}
    >
      {state === 'ok' ? 'Copiado' : state === 'error' ? 'No se pudo copiar' : label}
    </Button>
  );
};

export const Privacy = () => (
  <p className="mt-4 text-sm text-gray-600">
    Lo que escribes se queda en tu navegador: no se envía ni se guarda. Si cierras o recargas la página, se borra.
  </p>
);
