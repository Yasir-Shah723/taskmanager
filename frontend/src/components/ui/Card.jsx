import { motion } from 'framer-motion'
import { cn } from '../../utils/helpers'

export const Card = ({ children, className, hover = false, glass = false, ...props }) => (
  <motion.div
    className={cn(
      'rounded-2xl border border-zinc-200/80 bg-white card-shadow dark:border-zinc-800 dark:bg-zinc-900/80',
      glass && 'glass',
      hover && 'transition-shadow hover:shadow-lg hover:shadow-zinc-200/50 dark:hover:shadow-black/20',
      className,
    )}
    {...(hover ? { whileHover: { y: -2 }, transition: { duration: 0.2 } } : {})}
    {...props}
  >
    {children}
  </motion.div>
)

export const CardHeader = ({ title, subtitle, action, className }) => (
  <motion.div className={cn('flex items-start justify-between gap-4 p-5 pb-0', className)}>
    <motion.div>
      {title && <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{title}</h3>}
      {subtitle && <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{subtitle}</p>}
    </motion.div>
    {action}
  </motion.div>
)

export const CardBody = ({ children, className }) => (
  <motion.div className={cn('p-5', className)}>{children}</motion.div>
)

export default Card
