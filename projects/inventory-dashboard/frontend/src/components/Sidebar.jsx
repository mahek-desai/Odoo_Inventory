import React from 'react'
import { NavLink } from 'react-router-dom'
import { Home, Box, Activity, Repeat, Settings, LogOut } from 'lucide-react'

const Item = ({ to, icon, label }) => (
  <NavLink to={to} className={({isActive}) => `flex items-center gap-3 px-4 py-3 rounded-xl hover:scale-105 transform transition ${isActive ? 'bg-gray-100 font-semibold' : 'text-gray-600'}`}>
    <span className="w-5">{icon}</span>
    <span>{label}</span>
  </NavLink>
)

export default function Sidebar({ mobileOpen = false, onClose = ()=>{} }){
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-72 h-screen p-6 relative z-20 bg-black/40 backdrop-blur-xl border-r border-white/6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">OdooxIndus</h1>
        <p className="text-sm text-gray-400">Inventory Dashboard</p>
      </div>
      <nav className="space-y-2">
        <Item to="/" icon={<Home />} label="Dashboard" />
        <Item to="/products" icon={<Box />} label="Products" />
        <Item to="/operations" icon={<Activity />} label="Operations" />
        <Item to="/move-history" icon={<Repeat />} label="Move History" />
        <Item to="/settings" icon={<Settings />} label="Settings" />
      </nav>
      <div className="mt-auto pt-6">
        <button className="flex items-center gap-3 px-4 py-3 rounded-xl w-full glass-hover text-white/90 hover:translate-x-1 transition-all duration-200 bg-transparent text-left">
          <LogOut/> <span>Logout</span>
        </button>
      </div>
    </aside>

      {/* Mobile sidebar overlay */}
      <div className={`md:hidden fixed inset-0 z-30 transition-transform ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="absolute inset-0 bg-black/50" onClick={onClose} />
        <aside className="relative w-72 h-full p-6 bg-black/50 backdrop-blur-xl">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-white">OdooxIndus</h1>
              <p className="text-sm text-gray-400">Inventory</p>
            </div>
            <button className="text-white" onClick={onClose}>Close</button>
          </div>
          <nav className="space-y-2">
            <Item to="/" icon={<Home />} label="Dashboard" />
            <Item to="/products" icon={<Box />} label="Products" />
            <Item to="/operations" icon={<Activity />} label="Operations" />
            <Item to="/move-history" icon={<Repeat />} label="Move History" />
            <Item to="/settings" icon={<Settings />} label="Settings" />
          </nav>
        </aside>
      </div>
    </>
  )
}
