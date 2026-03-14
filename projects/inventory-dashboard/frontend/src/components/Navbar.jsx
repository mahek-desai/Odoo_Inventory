import React from 'react'
import { Bell, Search } from 'lucide-react'

export default function Navbar({ onToggleMobile = ()=>{} }){
  return (
    <header className="flex items-center justify-between p-4 border-b border-white/6 bg-black/30 backdrop-blur-xl relative z-10">
      <div className="flex items-center gap-4">
        <button className="md:hidden p-2 text-white/90 mr-2" onClick={onToggleMobile} aria-label="Open menu">≡</button>
        <div className="relative">
          <input className="pl-10 pr-4 py-2 rounded-xl border border-white/8 bg-white/5 text-gray-200 text-sm w-64" placeholder="Search products, SKU..." />
          <div className="absolute left-3 top-2 text-gray-400"><Search size={16} /></div>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-lg glass-hover text-white/90"><Bell /></button>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-purple-600 to-cyan-400 shadow-neon-lg" />
          <div className="text-sm text-white/90">Demo User</div>
        </div>
      </div>
    </header>
  )
}
