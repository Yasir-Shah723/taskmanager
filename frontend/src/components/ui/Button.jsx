import { motion } from 'framer-motion'
import { cn } from '../../utils/helpers'

const variants = {
  primary:
    'bg-brand-600 text-white hover:bg-brand-700 shadow-sm shadow-brand-600/20 dark:shadow-brand-900/30',
  secondary:
    'bg-zinc-100 text-zinc-800 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700',
  ghost: 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800',
  danger: 'bg-rose-500 text-white hover:bg-rose-600',
  outline:
    'border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800',
}

const sizes = {
  sm: 'px-3 py-1.5 text-xs rounded-lg',
  md: 'px-4 py-2 text-sm rounded-xl',
  lg: 'px-5 py-2.5 text-sm rounded-xl',
  icon: 'p-2 rounded-xl',
}

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className,
  icon: Icon,
  loading,
  disabled,
  ...props
}) => (
  <motion.button
    whileTap={{ scale: 0.98 }}
    className={cn(
      'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-ring disabled:opacity-50 disabled:pointer-events-none',
      variants[variant],
      sizes[size],
      className,
    )}
    disabled={disabled || loading}
    {...props}
  >
    {Icon && <Icon className="w-4 h-4 shrink-0" />}
    {loading ? 'Loading...' : children}
  </motion.button>
)

export default Button
