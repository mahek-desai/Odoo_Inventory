import React, { useEffect, useRef } from 'react'

export default function FloatingParticles({ density = 80, colors = ['#7c3aed', '#06b6d4', '#ec4899', '#f59e0b'] }){
  const ref = useRef(null)

  useEffect(()=>{
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    const container = ref.current
    let width = container.clientWidth
    let height = container.clientHeight
    canvas.width = width
    canvas.height = height
    canvas.style.position = 'absolute'
    canvas.style.inset = '0'
    canvas.style.zIndex = '0'
    canvas.style.pointerEvents = 'none'
    container.appendChild(canvas)

    const particles = []
    const count = Math.max(30, Math.floor(density))
    for(let i=0;i<count;i++){
      particles.push({
        x: Math.random()*width,
        y: Math.random()*height,
        r: 1+Math.random()*3,
        vx: (Math.random()-0.5)*0.2,
        vy: -0.2 - Math.random()*0.6,
        c: colors[Math.floor(Math.random()*colors.length)]
      })
    }

    let raf = null
    function resize(){
      width = container.clientWidth
      height = container.clientHeight
      canvas.width = width
      canvas.height = height
    }

    function draw(){
      ctx.clearRect(0,0,width,height)
      particles.forEach(p=>{
        p.x += p.vx
        p.y += p.vy
        if (p.y < -50 || p.x < -50 || p.x > width+50) {
          p.x = Math.random()*width
          p.y = height + Math.random()*60
        }
        ctx.beginPath()
        ctx.fillStyle = p.c
        ctx.shadowColor = p.c
        ctx.shadowBlur = 12
        ctx.globalAlpha = 0.85
        ctx.arc(p.x, p.y, p.r, 0, Math.PI*2)
        ctx.fill()
        ctx.closePath()
        ctx.globalAlpha = 1
        ctx.shadowBlur = 0
      })
      raf = requestAnimationFrame(draw)
    }

    window.addEventListener('resize', resize)
    draw()

    return ()=>{
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas)
    }
  },[density, colors])

  return <div ref={ref} className="floating-particles" aria-hidden />
}
