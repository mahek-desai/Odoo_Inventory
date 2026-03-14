import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Products from './pages/Products'
import Operations from './pages/Operations'
import MoveHistory from './pages/MoveHistory'
import Settings from './pages/Settings'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import FloatingParticles from './components/FloatingParticles'
import { motion, AnimatePresence } from 'framer-motion'

export default function App() {
  const [mobileOpen, setMobileOpen] = React.useState(false)
  return (
    <div className="min-h-screen flex relative">
      <div className="bg-particles" />
      <FloatingParticles density={120} colors={["#7c3aed","#06b6d4","#ec4899","#f59e0b"]} />
      <Sidebar mobileOpen={mobileOpen} onClose={()=>setMobileOpen(false)} />
      <div className="flex-1">
        <Navbar onToggleMobile={()=>setMobileOpen(v=>!v)} />
        <main className="p-6 max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/products" element={<Products />} />
                <Route path="/operations" element={<Operations />} />
                <Route path="/move-history" element={<MoveHistory />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
