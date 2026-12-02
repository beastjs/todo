import type { Todo } from './store'

export const listColors = [
  { name: 'Purple', value: '#be86ef', tone: 'purple', icon: 'briefcase' },
  { name: 'Pink', value: '#f66b84', tone: 'pink', icon: 'heart' },
  { name: 'Blue', value: '#38b8e4', tone: 'blue', icon: 'cart' },
  { name: 'Yellow', value: '#f9c525', tone: 'yellow', icon: 'health' }
] as const

export function listAppearance(color: string) {
  return listColors.find((item) => item.value === color) ?? { tone: 'neutral', icon: 'lists' } as const
}

const shortWeekday = new Intl.DateTimeFormat('en-US', { weekday: 'short' })
const longWeekday = new Intl.DateTimeFormat('en-US', { weekday: 'long' })
const shortMonth = new Intl.DateTimeFormat('en-US', { month: 'short' })
const clock = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' })

export function localDay(date: Date, offset = 0): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + offset)
}

export function todayHeading(date: Date): string {
  const day = date.getDate()
  const suffix = day >= 11 && day <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' }[day % 10] ?? 'th')
  return `${shortWeekday.format(date)}, ${day}${suffix}`
}

export function dateValue(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function taskTime(timestamp: number | null): string | null {
  if (timestamp === null) return null
  const date = new Date(timestamp)
  return timestamp === localDay(date).getTime() ? null : clock.format(date)
}

interface AgendaDay {
  day: number
  title: string
  date: string
  todos: Todo[]
}

export function groupUpcoming(todos: readonly Todo[], today: Date): AgendaDay[] {
  const tomorrow = localDay(today, 1).getTime()
  const scheduled = todos
    .filter((todo): todo is Todo & { dueDate: number } =>
      todo.status === 'active' && todo.dueDate !== null && todo.dueDate >= tomorrow
    )
    .sort((a, b) => a.dueDate - b.dueDate)

  const days = new Map<number, AgendaDay>()
  for (const todo of scheduled) {
    const date = new Date(todo.dueDate)
    const day = localDay(date).getTime()
    const existing = days.get(day)
    if (existing) {
      existing.todos.push(todo)
      continue
    }

    const dayOfMonth = date.getMonth() === today.getMonth()
      ? String(date.getDate())
      : `${shortMonth.format(date)} ${date.getDate()}`
    const isTomorrow = day === tomorrow
    days.set(day, {
      day,
      title: isTomorrow ? 'Tomorrow' : longWeekday.format(date),
      date: isTomorrow ? `${shortWeekday.format(date)}, ${dayOfMonth}` : dayOfMonth,
      todos: [todo]
    })
  }

  return [...days.values()]
}
