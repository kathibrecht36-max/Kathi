import { useRef, useState } from 'react'
import { CalendarArrowDown, Download, Upload } from 'lucide-react'
import { PageHeader } from '../components/common/PageHeader'
import { PostsPerPlatformChart } from '../components/reporting/PostsPerPlatformChart'
import { usePosts } from '../hooks/usePosts'
import { STATUS_META } from '../constants/platforms'
import { POST_STATUSES } from '../types'
import { downloadIcs } from '../utils/icsExport'
import { downloadJsonExport, importJsonBackup } from '../utils/jsonBackup'

export function ReportingPage() {
  const { posts } = usePosts()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [importMessage, setImportMessage] = useState<string | null>(null)

  const scheduledPosts = posts.filter((p) => p.scheduledAt)

  const handleImport = async (file: File | null) => {
    if (!file) return
    if (
      !confirm(
        'Import überschreibt alle aktuell gespeicherten Posts und Assets mit dem Inhalt der Backup-Datei. Fortfahren?'
      )
    ) {
      return
    }
    try {
      const result = await importJsonBackup(file)
      setImportMessage(
        `Import erfolgreich: ${result.posts} Posts, ${result.assets} Assets wiederhergestellt.`
      )
    } catch {
      setImportMessage('Import fehlgeschlagen: Datei konnte nicht gelesen werden.')
    }
  }

  return (
    <div className="flex h-full flex-col overflow-y-auto">
      <PageHeader
        title="Übersicht"
        subtitle="Lokale Statistik zur Content-Planung, Kalender-Export und Backup"
      />

      <div className="grid grid-cols-2 gap-4 p-6 sm:grid-cols-3 lg:grid-cols-6">
        <StatTile label="Posts gesamt" value={posts.length} />
        {POST_STATUSES.map((s) => (
          <StatTile
            key={s}
            label={STATUS_META[s].label}
            value={posts.filter((p) => p.status === s).length}
          />
        ))}
      </div>

      <div className="mx-6 mb-6 rounded-lg border border-slate-200 bg-white p-5">
        <h2 className="mb-1 text-sm font-semibold text-slate-800">
          Geplante Posts pro Plattform und Monat
        </h2>
        <p className="mb-4 text-xs text-slate-400">
          Letzte 5 Monate bis heute, basierend auf dem geplanten Datum je Post.
        </p>
        <PostsPerPlatformChart posts={posts} />
      </div>

      <div className="mx-6 mb-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <h2 className="mb-1 text-sm font-semibold text-slate-800">Kalender-Export</h2>
          <p className="mb-3 text-xs text-slate-400">
            Exportiert alle geplanten Posts ({scheduledPosts.length}) als .ics-Datei für
            Erinnerungen in externen Kalendern.
          </p>
          <button
            onClick={() => downloadIcs(posts)}
            disabled={scheduledPosts.length === 0}
            className="flex items-center gap-1.5 rounded-md bg-violet-600 px-3 py-2 text-sm font-medium text-white hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <CalendarArrowDown className="h-4 w-4" />
            Als .ics exportieren
          </button>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <h2 className="mb-1 text-sm font-semibold text-slate-800">Datenexport / -import (Backup)</h2>
          <p className="mb-3 text-xs text-slate-400">
            Sichert alle Posts und Medien als JSON-Datei oder stellt ein zuvor erstelltes Backup
            wieder her.
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => downloadJsonExport()}
              className="flex items-center gap-1.5 rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <Download className="h-4 w-4" />
              JSON exportieren
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-1.5 rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <Upload className="h-4 w-4" />
              JSON importieren
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={(e) => {
                void handleImport(e.target.files?.[0] ?? null)
                e.target.value = ''
              }}
            />
          </div>
          {importMessage && <p className="mt-2 text-xs text-slate-500">{importMessage}</p>}
        </div>
      </div>
    </div>
  )
}

function StatTile({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-slate-800">{value}</p>
    </div>
  )
}
