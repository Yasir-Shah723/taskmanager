import { useEffect, useRef, useCallback } from 'react'
import useStore from '../store/useStore'

export const usePomodoro = () => {
  const pomodoro = useStore((s) => s.pomodoro)
  const settings = useStore((s) => s.settings)
  const setPomodoro = useStore((s) => s.setPomodoro)
  const completePomodoroSession = useStore((s) => s.completePomodoroSession)
  const intervalRef = useRef(null)

  const getDurationForMode = useCallback(
    (mode) => {
      const p = settings.productivity
      if (mode === 'work') return p.pomodoroWork * 60
      if (mode === 'longBreak') return p.pomodoroLongBreak * 60
      return p.pomodoroShortBreak * 60
    },
    [settings.productivity],
  )

  const start = () => setPomodoro({ isRunning: true })
  const pause = () => setPomodoro({ isRunning: false })
  const reset = () => {
    setPomodoro({ isRunning: false, timeLeft: getDurationForMode(pomodoro.mode), mode: 'work' })
  }

  const switchMode = (mode) => {
    setPomodoro({ mode, timeLeft: getDurationForMode(mode), isRunning: false })
  }

  useEffect(() => {
    if (!pomodoro.isRunning) {
      clearInterval(intervalRef.current)
      return
    }

    intervalRef.current = setInterval(() => {
      const current = useStore.getState().pomodoro
      if (current.timeLeft <= 1) {
        clearInterval(intervalRef.current)
        if (current.mode === 'work') {
          completePomodoroSession()
        } else {
          const work = useStore.getState().settings.productivity.pomodoroWork
          setPomodoro({ mode: 'work', timeLeft: work * 60, isRunning: false })
        }
      } else {
        setPomodoro({ timeLeft: current.timeLeft - 1 })
      }
    }, 1000)

    return () => clearInterval(intervalRef.current)
  }, [pomodoro.isRunning, pomodoro.mode, setPomodoro, completePomodoroSession, getDurationForMode])

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  }

  const progress =
    ((getDurationForMode(pomodoro.mode) - pomodoro.timeLeft) / getDurationForMode(pomodoro.mode)) * 100

  return { pomodoro, start, pause, reset, switchMode, formatTime, progress }
}

export default usePomodoro
