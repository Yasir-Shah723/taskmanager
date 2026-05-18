import { motion } from 'framer-motion'
import Card from '../ui/Card'
import { useAnimatedCounter } from '../../hooks/useAnimatedCounter'
import { staggerItem } from '../../animations/variants'

export const StatCard = ({ title, value, subtitle, icon: Icon, color = 'brand', trend }) => {
  const animatedValue = useAnimatedCounter(typeof value === 'number' ? value : 0)

  const colors = {
    brand: 'from-brand-500/10 to-brand-500/5 text-brand-600 dark:text-brand-400',
    teal: 'from-teal-500/10 to-teal-500/5 text-teal-600 dark:text-teal-400',
    rose: 'from-rose-500/10 to-rose-500/5 text-rose-600 dark:text-rose-400',
    amber: 'from-amber-500/10 to-amber-500/5 text-amber-600 dark:text-amber-400',
  }

  return (
    <motion.div variants={staggerItem}>
      <Card hover className="overflow-hidden">
        <div className="p-5">
          <div className="flex items-start justify-between">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${colors[color]}`}
            >
              {Icon && <Icon className="h-5 w-5" />}
            </div>
            {trend && (
              <span
                className={`text-xs font-medium ${trend > 0 ? 'text-emerald-600' : 'text-rose-500'}`}
              >
                {trend > 0 ? '+' : ''}
                {trend}%
              </span>
            )}
          </div>
          <p className="mt-4 text-2xl font-bold text-zinc-900 dark:text-zinc-100">
            {typeof value === 'number' ? animatedValue : value}
            {typeof value === 'number' && subtitle?.includes('%') && '%'}
          </p>
          <p className="mt-1 text-sm font-medium text-zinc-600 dark:text-zinc-400">{title}</p>
          {subtitle && (
            <p className="mt-0.5 text-xs text-zinc-400 dark:text-zinc-500">{subtitle}</p>
          )}
        </div>
      </Card>
    </motion.div>
  )
}

export default StatCard
