import { useState, useEffect } from 'react'
import { Type, Zap, Sparkles } from 'lucide-react'

interface TypingDemoProps {
  selectedAnimation: string
  isPlaying: boolean
  speed: number
}

const TypingDemo = ({ selectedAnimation, isPlaying, speed }: TypingDemoProps) => {
  const [displayText, setDisplayText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showCursor, setShowCursor] = useState(true)

  const demoTexts = [
    "Welcome to the Text Animation Studio",
    "Create stunning typing effects",
    "Engage users with smooth animations",
    "Build beautiful user interfaces"
  ]

  const [currentTextIndex, setCurrentTextIndex] = useState(0)
  const currentText = demoTexts[currentTextIndex]

  useEffect(() => {
    if (!isPlaying) return

    if (selectedAnimation === 'typewriter' || selectedAnimation === 'stagger') {
      const interval = setInterval(() => {
        if (currentIndex < currentText.length) {
          setDisplayText(currentText.slice(0, currentIndex + 1))
          setCurrentIndex(prev => prev + 1)
        } else {
          setTimeout(() => {
            setCurrentIndex(0)
            setDisplayText('')
            setCurrentTextIndex(prev => (prev + 1) % demoTexts.length)
          }, 2000 / speed)
        }
      }, (100 / speed))

      return () => clearInterval(interval)
    } else {
      setDisplayText(currentText)
    }
  }, [currentIndex, currentText, isPlaying, selectedAnimation, speed, currentTextIndex])

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev)
    }, 500)
    return () => clearInterval(cursorInterval)
  }, [])

  useEffect(() => {
    if (selectedAnimation !== 'typewriter' && selectedAnimation !== 'stagger') {
      setCurrentIndex(0)
      setDisplayText('')
      setTimeout(() => setDisplayText(currentText), 100)
    }
  }, [selectedAnimation, currentText])

  const getAnimationClass = () => {
    if (!isPlaying) return ''
    
    const speedClass = speed !== 1 ? `[animation-duration:${1/speed}s]` : ''
    
    switch (selectedAnimation) {
      case 'fade-up':
        return `animate-fade-in-up ${speedClass}`
      case 'fade-down':
        return `animate-fade-in-down ${speedClass}`
      case 'slide-left':
        return `animate-slide-in-left ${speedClass}`
      case 'slide-right':
        return `animate-slide-in-right ${speedClass}`
      case 'zoom':
        return `animate-zoom-in ${speedClass}`
      case 'bounce':
        return `animate-bounce-in ${speedClass}`
      case 'rotate':
        return `animate-rotate-in ${speedClass}`
      case 'wave':
        return `animate-wave-text ${speedClass}`
      case 'glow':
        return `animate-glow-pulse ${speedClass}`
      case 'letter-space':
        return `animate-letter-spacing ${speedClass}`
      default:
        return ''
    }
  }

  const renderStaggeredText = () => {
    if (selectedAnimation !== 'stagger') return displayText

    return displayText.split('').map((char, index) => (
      <span
        key={index}
        className="inline-block animate-fade-in-up"
        style={{
          animationDelay: `${(index * 50) / speed}ms`,
          animationDuration: `${600 / speed}ms`
        }}
      >
        {char === ' ' ? '\u00A0' : char}
      </span>
    ))
  }

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-xl p-8 border border-gray-200/50 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <Type className="w-6 h-6 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-800">
          Live Typing Demo
        </h2>
      </div>
      
      <div className="bg-gradient-to-r from-gray-900 to-slate-800 rounded-lg p-8 mb-6">
        <div className="font-mono text-2xl md:text-3xl text-green-400 min-h-[3rem] flex items-center">
          <span className={getAnimationClass()}>
            {selectedAnimation === 'stagger' ? renderStaggeredText() : displayText}
          </span>
          {(selectedAnimation === 'typewriter' || selectedAnimation === 'stagger') && (
            <span className={`ml-1 ${showCursor ? 'opacity-100' : 'opacity-0'} transition-opacity`}>
              |
            </span>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg p-4 border border-blue-200/50">
          <Zap className="w-6 h-6 text-blue-600 mb-2" />
          <h3 className="font-semibold text-gray-800 mb-2">Performance</h3>
          <p className="text-sm text-gray-600">
            Optimized animations using CSS transforms and hardware acceleration
          </p>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-teal-100 rounded-lg p-4 border border-emerald-200/50">
          <Sparkles className="w-6 h-6 text-emerald-600 mb-2" />
          <h3 className="font-semibold text-gray-800 mb-2">Customizable</h3>
          <p className="text-sm text-gray-600">
            Adjust speed, timing, and animation styles to match your design
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-100 rounded-lg p-4 border border-purple-200/50">
          <Type className="w-6 h-6 text-purple-600 mb-2" />
          <h3 className="font-semibold text-gray-800 mb-2">Accessible</h3>
          <p className="text-sm text-gray-600">
            Respects user preferences for reduced motion and screen readers
          </p>
        </div>
      </div>
    </div>
  )
}

export default TypingDemo