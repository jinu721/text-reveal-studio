import { useState, useEffect } from 'react'
import { Eye, Code, Palette } from 'lucide-react'

interface TextAnimationShowcaseProps {
  selectedAnimation: string
  isPlaying: boolean
  speed: number
}

const TextAnimationShowcase = ({ selectedAnimation, isPlaying, speed }: TextAnimationShowcaseProps) => {
  const [key, setKey] = useState(0)

  useEffect(() => {
    if (isPlaying) {
      setKey(prev => prev + 1)
    }
  }, [selectedAnimation, isPlaying, speed])

  const showcaseItems = [
    {
      title: "Heading Animation",
      text: "Beautiful Typography",
      className: "text-4xl font-bold text-gray-800"
    },
    {
      title: "Subtitle Effect",
      text: "Engaging User Experience",
      className: "text-2xl font-semibold text-gray-600"
    },
    {
      title: "Body Text Reveal",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      className: "text-lg text-gray-700 leading-relaxed"
    },
    {
      title: "Call to Action",
      text: "Get Started Today",
      className: "text-xl font-bold text-white bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-3 rounded-lg inline-block"
    },
    {
      title: "Quote Animation",
      text: "\"Design is not just what it looks like and feels like. Design is how it works.\"",
      className: "text-lg italic text-gray-600 border-l-4 border-blue-500 pl-4"
    },
    {
      title: "Feature List",
      text: "✓ Fast Performance ✓ Easy Integration ✓ Customizable",
      className: "text-base text-gray-700 font-medium"
    }
  ]

  const getAnimationClass = () => {
    if (!isPlaying) return ''
    
    const speedClass = speed !== 1 ? `[animation-duration:${1/speed}s]` : ''
    
    switch (selectedAnimation) {
      case 'typewriter':
        return `animate-typewriter ${speedClass}`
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

  const renderStaggeredText = (text: string, baseDelay = 0) => {
    if (selectedAnimation !== 'stagger') return text

    return text.split('').map((char, index) => (
      <span
        key={`${key}-${index}`}
        className="inline-block animate-fade-in-up"
        style={{
          animationDelay: `${(baseDelay + index * 30) / speed}ms`,
          animationDuration: `${400 / speed}ms`
        }}
      >
        {char === ' ' ? '\u00A0' : char}
      </span>
    ))
  }

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-xl p-8 border border-gray-200/50 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <Eye className="w-6 h-6 text-purple-600" />
        <h2 className="text-2xl font-bold text-gray-800">
          Animation Showcase
        </h2>
      </div>
      
      <div className="grid gap-8">
        {showcaseItems.map((item, index) => (
          <div key={index} className="space-y-3">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
              {item.title}
            </h3>
            
            <div className="bg-white rounded-lg p-6 border border-gray-200/50 shadow-sm">
              <div 
                key={`${key}-${index}`}
                className={`${item.className} ${getAnimationClass()}`}
                style={selectedAnimation === 'stagger' ? { animationDelay: `${(index * 200) / speed}ms` } : {}}
              >
                {selectedAnimation === 'stagger' 
                  ? renderStaggeredText(item.text, index * 200)
                  : item.text
                }
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-orange-50 to-red-100 rounded-lg p-4 border border-orange-200/50">
          <Code className="w-6 h-6 text-orange-600 mb-2" />
          <h3 className="font-semibold text-gray-800 mb-2">Easy Implementation</h3>
          <p className="text-sm text-gray-600">
            Simple CSS classes and React components for quick integration
          </p>
        </div>

        <div className="bg-gradient-to-br from-cyan-50 to-blue-100 rounded-lg p-4 border border-cyan-200/50">
          <Palette className="w-6 h-6 text-cyan-600 mb-2" />
          <h3 className="font-semibold text-gray-800 mb-2">Design Flexibility</h3>
          <p className="text-sm text-gray-600">
            Works with any typography style, color scheme, and layout
          </p>
        </div>

        <div className="bg-gradient-to-br from-violet-50 to-purple-100 rounded-lg p-4 border border-violet-200/50">
          <Eye className="w-6 h-6 text-violet-600 mb-2" />
          <h3 className="font-semibold text-gray-800 mb-2">Visual Impact</h3>
          <p className="text-sm text-gray-600">
            Capture attention and guide user focus with purposeful animations
          </p>
        </div>
      </div>
    </div>
  )
}

export default TextAnimationShowcase