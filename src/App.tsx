import { useState } from 'react'
import TextAnimationShowcase from './components/TextAnimationShowcase'
import AnimationControls from './components/AnimationControls'
import TypingDemo from './components/TypingDemo'

function App() {
  const [selectedAnimation, setSelectedAnimation] = useState('typewriter')
  const [isPlaying, setIsPlaying] = useState(true)
  const [speed, setSpeed] = useState(1)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-100 to-slate-200">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Text Reveal & Typing Studio
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Explore stunning text animations, typing effects, and reveal patterns for engaging user interfaces
          </p>
          
          <AnimationControls
            selectedAnimation={selectedAnimation}
            onAnimationChange={setSelectedAnimation}
            isPlaying={isPlaying}
            onPlayingToggle={setIsPlaying}
            speed={speed}
            onSpeedChange={setSpeed}
          />
        </header>
        
        <div className="grid gap-8">
          <TypingDemo 
            selectedAnimation={selectedAnimation}
            isPlaying={isPlaying}
            speed={speed}
          />
          
          <TextAnimationShowcase 
            selectedAnimation={selectedAnimation}
            isPlaying={isPlaying}
            speed={speed}
          />
        </div>
      </div>
    </div>
  )
}

export default App