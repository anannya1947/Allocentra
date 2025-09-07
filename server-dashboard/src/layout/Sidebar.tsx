import React from 'react'
import { Button } from '@/components/ui/Button'
import { Server, Settings, Database, HelpCircle, Bell } from 'lucide-react'

export function Sidebar(){
  return (
    <aside className="w-64 bg-[var(--sidebar)] text-white flex flex-col">
      <div className="p-5 flex items-center gap-2">
        <div className="h-8 w-8 rounded-xl bg-white/10 grid place-items-center">⚙️</div>
        <div className="text-lg font-bold">Docare Servers</div>
      </div>
      <nav className="px-3 py-2 space-y-1 text-sm">
        <SideLink icon={<Server size={16}/>} label="Dashboard" active />
        <SideLink icon={<Database size={16}/>} label="Inventory" />
        <SideLink icon={<Bell size={16}/>} label="Alerts" />
        <SideLink icon={<Settings size={16}/>} label="Settings" />
      </nav>
      <div className="mt-auto p-4">
        <div className="rounded-2xl bg-white/10 p-4">
          <div className="text-sm font-semibold mb-1">Get the app</div>
          <div className="text-xs text-white/80 mb-3">Download our app to stay up to date</div>
          <Button variant="ghost" className="w-full">Download</Button>
        </div>
      </div>
    </aside>
  )
}

function SideLink({icon,label,active}:{icon:React.ReactNode,label:string,active?:boolean}){
  return (
    <div className={`flex items-center gap-2 px-3 py-2 rounded-xl cursor-pointer ${active? 'bg-white/10':''} hover:bg-white/10`}>{icon}<span>{label}</span></div>
  )
}
