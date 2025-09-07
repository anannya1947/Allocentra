import React, { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Plus, Search } from 'lucide-react'
import type { Server } from '@/types'

export function Toolbar({query,onQuery,count,onAdd}:{query:string; onQuery:(v:string)=>void; count:number; onAdd:(row:Server)=>void}){
  const [draft, setDraft] = useState<Partial<Server>>({})

  return (
    <Card className="p-4">
      <div className="flex flex-wrap items-center gap-3 justify-between">
        <div className="flex items-center gap-2">
          <div className="text-xl font-semibold">Servers</div>
          <div className="text-sm text-gray-500">{count} items</div>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2 top-2.5" size={16} />
            <Input value={query} onChange={e=>onQuery(e.target.value)} placeholder="Find by IP, model, OS" className="pl-7 w-72" />
          </div>
          <details className="ml-2">
            <summary className="cursor-pointer text-sm text-brand">Quick add</summary>
            <div className="mt-2 grid grid-cols-2 gap-2 bg-white p-3 rounded-2xl shadow-soft">
              <Input placeholder="ID" onChange={e=>setDraft({...draft,id:e.target.value})}/>
              <Input placeholder="IP" onChange={e=>setDraft({...draft,ip:e.target.value})}/>
              <Input placeholder="Credentials" onChange={e=>setDraft({...draft,credentials:e.target.value})}/>
              <Input placeholder="Model" onChange={e=>setDraft({...draft,model:e.target.value})}/>
              <Input placeholder="Controllers" onChange={e=>setDraft({...draft,controllers:e.target.value})}/>
              <Input placeholder="Drives" onChange={e=>setDraft({...draft,drives:e.target.value})}/>
              <Input placeholder="License" onChange={e=>setDraft({...draft,license:e.target.value})}/>
              <Input placeholder="NIC" onChange={e=>setDraft({...draft,nic:e.target.value})}/>
              <Input placeholder="OS" onChange={e=>setDraft({...draft,os:e.target.value})}/>
              <Button type="button" onClick={()=>{
                const row = {status:'online', ...draft} as Server
                onAdd(row)
              }} className="col-span-2"><Plus size={16}/> Add</Button>
            </div>
          </details>
        </div>
      </div>
    </Card>
  )
}
