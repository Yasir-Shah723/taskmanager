import { cn } from '../../utils/helpers'

export const Input = ({ label, error, className, ...props }) => (
  <div className="space-y-1.5">
    {label && (
      <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">{label}</label>
    )}
    <input
      className={cn(
        'w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100',
        error && 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20',
        className,
      )}
      {...props}
    />
    {error && <p className="text-xs text-rose-500">{error}</p>}
  </div>
)

export const Textarea = ({ label, error, className, ...props }) => (
  <div className="space-y-1.5">
    {label && (
      <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">{label}</label>
    )}
    <textarea
      className={cn(
        'w-full resize-none rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100',
        error && 'border-rose-500',
        className,
      )}
      rows={3}
      {...props}
    />
    {error && <p className="text-xs text-rose-500">{error}</p>}
  </div>
)

export const Select = ({ label, options, className, ...props }) => (
  <div className="space-y-1.5">
    {label && (
      <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">{label}</label>
    )}
    <select
      className={cn(
        'w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100',
        className,
      )}
      {...props}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  </div>
)

export default Input
