import { NavLink } from 'react-router-dom'
import {
  CalendarDays,
  Kanban,
  Image,
  BarChart3,
  Sparkles,
} from 'lucide-react'

const navItems = [
  { to: '/calendar', label: 'Kalender', icon: CalendarDays },
  { to: '/board', label: 'Board', icon: Kanban },
  { to: '/library', label: 'Bibliothek', icon: Image },
  { to: '/reporting', label: 'Übersicht', icon: BarChart3 },
]

export function Sidebar() {
  return (
    <aside className="flex h-full w-60 shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="flex items-center gap-2 px-5 py-5">
        <Sparkles className="h-6 w-6 text-violet-600" />
        <span className="text-lg font-semibold tracking-tight">
          Content Planer
        </span>
      </div>
      <nav className="flex flex-1 flex-col gap-1 px-3">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-violet-50 text-violet-700'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`
            }
          >
            <Icon className="h-4.5 w-4.5" />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-slate-200 px-5 py-4 text-xs text-slate-400">
        Alle Daten werden nur lokal in diesem Browser gespeichert.
      </div>
    </aside>
  )
}
