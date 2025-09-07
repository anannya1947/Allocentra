import React from 'react'
export function Card(props:{children: React.ReactNode, className?: string}){
  return <div className={`bg-white rounded-2xl shadow-soft ${props.className||''}`}>{props.children}</div>
}
export function CardContent(props:{children: React.ReactNode, className?: string}){
  return <div className={`p-4 ${props.className||''}`}>{props.children}</div>
}
