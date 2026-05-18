import { motion } from 'framer-motion'
import { HiOutlinePlay, HiOutlinePause, HiOutlineRefresh } from 'react-icons/hi'
import Card, { CardHeader, CardBody } from '../ui/Card'
import ProgressRing from '../ui/ProgressRing'
import Button from '../ui/Button'
import { usePomodoro } from '../../hooks/usePomodoro'

const MODE_LABELS = { work: 'Focus', shortBreak: 'Short Break', longBreak: 'Long Break' }
const MODE_COLORS = { work: '#8b5cf6', shortBreak: '#14b8a6', longBreak: '#0ea5e9' }

export const PomodoroTimer = () => {
  const { pomodoro, start, pause, reset, switchMode, formatTime, progress } = usePomodoro()

  return (
    <Card className="overflow-hidden">
      <CardHeader title="Pomodoro Timer" subtitle="Stay focused, work in sprints" />
      <CardBody className="flex flex-col items-center">
        <ProgressRing
          progress={progress}
          size={180}
          strokeWidth={10}
          color={MODE_COLORS[pomodoro.mode]}
        >
          <span className="text-3xl font-bold tabular-nums text-zinc-900 dark:text-zinc-100">
            {formatTime(pomodoro.timeLeft)}
          </span>
          <span className="text-xs font-medium text-zinc-500">{MODE_LABELS[pomodoro.mode]}</span>
        </ProgressRing>

        <div className="mt-6 flex gap-2">
          {(['work', 'shortBreak', 'longBreak']).map((mode) => (
            <button
              key={mode}
              onClick={() => switchMode(mode)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                pomodoro.mode === mode
                  ? 'bg-brand-600 text-white'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400'
              }`}
            >
              {MODE_LABELS[mode]}
            </button>
          ))}
        </div>

        <div className="mt-6 flex gap-3">
          <Button
            variant="primary"
            icon={pomodoro.isRunning ? HiOutlinePause : HiOutlinePlay}
            onClick={pomodoro.isRunning ? pause : start}
          >
            {pomodoro.isRunning ? 'Pause' : 'Start'}
          </Button>
          <Button variant="outline" icon={HiOutlineRefresh} onClick={reset}>
            Reset
          </Button>
        </div>

        <p className="mt-4 text-xs text-zinc-400">
          Sessions completed: <span className="font-semibold text-brand-600">{pomodoro.sessionsCompleted}</span>
        </p>
      </CardBody>
    </Card>
  )
}

export default PomodoroTimer
