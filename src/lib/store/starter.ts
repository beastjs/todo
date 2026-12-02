import { listColors, localDay } from '../task-board'
import type { Todo, TodoProject } from './index'

interface StarterTask {
  id: string
  title: string
  list?: string
  day: number
  time?: [hours: number, minutes: number]
  description?: string
  completed?: boolean
}

const samples: StarterTask[] = [
  { id: 'mockups', title: 'Review Q3 design mockups', list: 'work', day: 0, time: [10, 0] },
  { id: 'birthday', title: 'Call mom for her birthday', list: 'personal', day: 0 },
  { id: 'groceries', title: 'Pick up groceries', list: 'errands', day: 0, description: 'Milk, eggs, sourdough bread, avocados' },
  { id: 'meditation', title: 'Morning meditation', list: 'health', day: 0, completed: true },
  { id: 'plants', title: 'Water the plants', day: 0, completed: true },
  { id: 'shopping', title: 'Grocery shopping', list: 'errands', day: 1 },
  { id: 'slides', title: 'Prepare slide deck for Friday', list: 'work', day: 1 },
  { id: 'sync', title: 'Weekly team sync', list: 'work', day: 2, time: [9, 30] },
  { id: 'run', title: 'Morning run 5k', list: 'health', day: 3 },
  { id: 'library', title: 'Return library books', list: 'errands', day: 3 },
  { id: 'dinner', title: 'Make dinner plans', list: 'personal', day: 4 },
  { id: 'notes', title: 'Share meeting notes', list: 'work', day: 5 }
]

export function createStarterTasks(): { todos: Todo[]; projects: TodoProject[] } {
  const today = new Date()
  const now = today.getTime()
  const projects = ['Work', 'Personal', 'Errands', 'Health'].map((name, index) => ({
    id: name.toLowerCase(),
    name,
    color: listColors[index].value,
    createdAt: now
  }))

  const todos = samples.map((sample, index): Todo => {
    const due = localDay(today, sample.day)
    if (sample.time) due.setHours(...sample.time)
    return {
      id: `starter-${sample.id}`,
      title: sample.title,
      description: sample.description ?? '',
      status: sample.completed ? 'completed' : 'active',
      priority: 'medium',
      projectId: sample.list ?? null,
      labelIds: [],
      dueDate: due.getTime(),
      completedAt: sample.completed ? now : null,
      createdAt: now - index,
      updatedAt: now - index
    }
  })
  return { todos, projects }
}
