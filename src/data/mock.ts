export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced'

export interface DayMeta {
  day: number
  title: string
  track: string
  difficulty: Difficulty
  estimatedTime: string
  goal: string
  build: string[]
  ship: string[]
  missed?: boolean
  recovered?: boolean
}

export const student = {
  name: 'Vijay',
  track: 'AI / ML',
  currentDay: 12,
  totalDays: 60,
  streak: 12,
  completedDays: 11,
  standing: 184,
  totalBuilders: 1240,
  percentile: 82,
  recoveredDay: 7,
}

export const day1: DayMeta = {
  day: 1,
  title: 'Build a Personal Portfolio Site',
  track: 'Web Development',
  difficulty: 'Beginner',
  estimatedTime: '60 min',
  goal: "Ship a single-page portfolio that explains who you are, what you build, and where you're headed. No templates allowed — write the HTML and CSS yourself.",
  build: [
    'Design a single-page layout',
    'Write semantic HTML',
    'Style it with your own CSS',
    'Add your GitHub + LinkedIn links',
    'Deploy it somewhere public',
  ],
  ship: [
    'Portfolio loads publicly',
    'Layout works on mobile',
    'README explains the project',
    'Code pushed to GitHub',
    'LinkedIn post published',
  ],
}

export const day12: DayMeta = {
  day: 12,
  title: 'Semantic Search API',
  track: 'AI / ML',
  difficulty: 'Intermediate',
  estimatedTime: '45–60 min',
  goal: 'Build a semantic search API that accepts a text query, converts it into an embedding, and retrieves the most relevant documents from a small corpus.',
  build: [
    'Create an embedding pipeline',
    'Store document vectors',
    'Implement similarity search',
    'Build a search endpoint',
    'Return ranked results',
  ],
  ship: [
    'API works',
    'Search returns relevant results',
    'README explains the project',
    'Code pushed to GitHub',
    'LinkedIn post published',
  ],
}

const genericGoals = [
  'Build something small, real, and public. The rule is simple: it must compile, it must run, and it must be visible to the internet by tonight.',
  'Ship a working feature end-to-end. Pick one small slice of a real product and finish it today — no half-finished branches.',
  'Take an idea from yesterday and push it one step further. Momentum is built by small daily pushes, not big weekly sprints.',
]

const genericBuilds = [
  'Define the scope in one sentence',
  'Build the core piece first',
  'Test it with a real input',
  'Handle the obvious failure case',
  'Push it to GitHub before midnight',
]

export function getDayMeta(id: number): DayMeta {
  if (id === 1) return day1
  if (id === 12) return day12
  const pool = ['a Daily Weather CLI', 'a URL Shortener', 'a Pomodoro Timer', 'a GitHub Profile Stats Card', 'a Markdown Blog Engine', 'a REST API for Tasks']
  const day = Math.min(Math.max(id, 1), 60)
  return {
    day,
    title: pool[(day + id) % pool.length],
    track: day % 2 === 0 ? 'Backend' : 'Web Development',
    difficulty: day > 40 ? 'Advanced' : day > 20 ? 'Intermediate' : 'Beginner',
    estimatedTime: day > 40 ? '90–120 min' : '45–60 min',
    goal: genericGoals[day % genericGoals.length],
    build: genericBuilds,
    ship: [
      'Project runs without errors',
      'Works on someone else\u2019s machine',
      'README explains the project',
      'Code pushed to GitHub',
      'LinkedIn post published',
    ],
  }
}

export interface Milestone {
  id: string
  name: string
  desc: string
  icon: 'flame' | 'zap' | 'rocket' | 'gem' | 'trophy'
  target: number
}

export const milestones: Milestone[] = [
  { id: 'first', name: 'First Flame', desc: 'Completed Day 1', icon: 'flame', target: 1 },
  { id: 'week', name: 'Week Warrior', desc: '7-day streak', icon: 'zap', target: 7 },
  { id: 'momentum', name: 'Momentum', desc: '14-day streak', icon: 'rocket', target: 14 },
  { id: 'halfway', name: 'Halfway', desc: '30 days completed', icon: 'gem', target: 30 },
  { id: 'finisher', name: 'Finisher', desc: '60 days completed', icon: 'trophy', target: 60 },
]

export const tracks = [
  { name: 'AI / ML', desc: 'Models, embeddings, agents', glyph: 'ML' },
  { name: 'Web Development', desc: 'React, APIs, shipping fast', glyph: 'W' },
  { name: 'App Development', desc: 'Mobile-first products', glyph: 'A' },
  { name: 'Data Science', desc: 'Analysis, pipelines, viz', glyph: 'D' },
  { name: 'Backend', desc: 'Servers, DBs, scale', glyph: 'B' },
  { name: 'Open Source', desc: 'Contribute to real repos', glyph: 'OS' },
]

export interface ArcPoint {
  day: number
  label: string
  desc: string
}

export const arcPoints: ArcPoint[] = [
  { day: 1, label: 'Start', desc: 'Every streak starts with one build' },
  { day: 15, label: 'Momentum', desc: 'The habit is forming' },
  { day: 30, label: 'Builder', desc: 'Projects are piling up' },
  { day: 45, label: 'Visible', desc: 'Recruiters can see the work' },
  { day: 60, label: 'Shipped', desc: '60 real projects. Public.' },
]

export const missedDays = [{ day: 7, recovered: true }]

export function isMissed(day: number) {
  return missedDays.find((m) => m.day === day)
}

export function greeting(): string {
  const h = new Date().getHours()
  if (h < 5) return 'GOOD NIGHT'
  if (h < 12) return 'GOOD MORNING'
  if (h < 17) return 'GOOD AFTERNOON'
  return 'GOOD EVENING'
}
