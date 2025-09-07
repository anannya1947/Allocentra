import React from 'react'
export function Badge({children, tone}:{children: React.ReactNode; tone?: 'green'|'red'|'amber'}){
  const map:any = { green:'bg-green-100 text-green-800', red:'bg-red-100 text-red-800', amber:'bg-amber-100 text-amber-800' }
  return <span className={`px-2 py-1 rounded-full text-xs font-semibold ${map[tone||'green']}`}>{children}</span>
}
