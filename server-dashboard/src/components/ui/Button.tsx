import React from 'react'
import { cn } from './cn'
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary'|'ghost'|'outline' }
export const Button = React.forwardRef<HTMLButtonElement, Props>(function Button({className, variant='primary', ...props}, ref){
  const base = 'inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl text-sm font-medium transition shadow-soft'
  const styles = {
    primary: 'bg-brand text-white hover:bg-brand-dark',
    ghost: 'bg-transparent text-white/90 hover:bg-white/10',
    outline: 'border border-gray-300 bg-white hover:bg-gray-50 text-gray-900'
  }[variant]
  return <button ref={ref} className={cn(base, styles, className)} {...props} />
})
