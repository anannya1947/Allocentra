import React from 'react'
import type { Server } from '@/types'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Trash2 } from 'lucide-react'

export function ServerTable({rows,onDelete}:{rows:Server[]; onDelete:(id:string)=>void}){
  return (
    <Card>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 text-sm">
                <Th>ID</Th>
                <Th>IP</Th>
                <Th>Credentials</Th>
                <Th>Model</Th>
                <Th>Controllers</Th>
                <Th>Drives</Th>
                <Th>License</Th>
                <Th>NIC</Th>
                <Th>OS</Th>
                <Th>Status</Th>
                <Th>Actions</Th>
              </tr>
            </thead>
            <tbody>
              {rows.map((s)=> (
                <tr key={s.id} className="border-b hover:bg-gray-50 text-sm">
                  <Td>{s.id}</Td>
                  <Td>{s.ip}</Td>
                  <Td className="font-mono">{s.credentials}</Td>
                  <Td>{s.model}</Td>
                  <Td>{s.controllers}</Td>
                  <Td>{s.drives}</Td>
                  <Td>{s.license}</Td>
                  <Td>{s.nic}</Td>
                  <Td>{s.os}</Td>
                  <Td>
                    <Badge tone={s.status==='online'? 'green': s.status==='maintenance'? 'amber':'red'}>
                      {s.status}
                    </Badge>
                  </Td>
                  <Td>
                    <button onClick={()=>onDelete(s.id)} className="p-2 rounded-xl hover:bg-red-50 text-red-600">
                      <Trash2 size={16}/>
                    </button>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}

function Th({children}:{children:React.ReactNode}){return <th className="p-3 whitespace-nowrap">{children}</th>}
function Td({children,className}:{children:React.ReactNode; className?:string}){return <td className={`p-3 align-top whitespace-nowrap ${className||''}`}>{children}</td>}
