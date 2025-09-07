import React, { useMemo, useState } from 'react'
import { Sidebar } from './layout/Sidebar'
import { ServerTable } from './components/ServerTable'
import { Toolbar } from './components/Toolbar'
import type { Server } from './types'
import data from './data/servers.json'

export default function App() {
  const [query, setQuery] = useState('')
  const [rows, setRows] = useState<Server[]>(data)

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim()
    if (!q) return rows
    return rows.filter(r =>
      r.ip.includes(q) ||
      r.model.toLowerCase().includes(q) ||
      (r.os ?? '').toLowerCase().includes(q)
    )
  }, [rows, query])

  return (
    <div className="h-screen w-full flex overflow-hidden bg-gray-50">
      <Sidebar />
      <main className="flex-1 p-6 overflow-auto">
        <div className="max-w-[1400px] mx-auto space-y-6">
          <Toolbar query={query} onQuery={setQuery} count={filtered.length} onAdd={(row)=> setRows(prev=>[row, ...prev])}/>
          <ServerTable rows={filtered} onDelete={(id)=> setRows(prev=> prev.filter(r=> r.id!==id))} />
        </div>
      </main>
    </div>
  )
}
