import { useEffect, useRef } from 'react'
import { startGame, stopGame } from '@/game/boot'

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    startGame(canvas)
    return () => stopGame()
  }, [])

  return (
    <div id="game-root" style={{ position: 'fixed', inset: 0, overflow: 'hidden', background: '#05080e' }}>
      <canvas id="game-canvas" ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block', touchAction: 'none' }} />
      <div id="ui-overlay" style={{ position: 'absolute', inset: 0 }} />
    </div>
  )
}
