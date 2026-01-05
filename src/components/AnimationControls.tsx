import { Play, Pause, RotateCcw, Gauge } from 'lucide-react'

interface AnimationControlsProps {
  selectedAnimation: string
  onAnimationChange: (animation: string) => void
  isPlaying: boolean
  onPlayingToggle: (playing: boolean) => void
  speed: number
  onSpeedChange: (speed: number) => void
}

const AnimationControls = ({ 
  selectedAnimation, 
  onAnimationChange, 
  isPlaying, 
  onPlayingToggle,
  speed,
  onSpeedChange
}: AnimationControlsProps) => {
  const animations = [
    { id: 'typewriter', label: 'Typewriter', description: 'Classic typing effect' },
    { id: 'fade-up', label: 'Fade Up', description: 'Fade in from bottom' },
    { id: 'fade-down', label: 'Fade Down', description: 'Fade in from top' },
    { id: 'slide-left', label: 'Slide Left', description: 'Slide from left' },
    { id: 'slide-right', label: 'Slide Right', description: 'Slide from right' },
    { id: 'zoom', label: 'Zoom In', description: 'Scale up entrance' },
    { id: 'bounce', label: 'Bounce In', description: 'Bouncy entrance' },
    { id: 'rotate', label: 'Rotate In', description: 'Spinning entrance' },
    { id: 'wave', label: 'Wave Text', description: 'Floating wave motion' },
    { id: 'glow', label: 'Glow Pulse', description: 'Pulsing glow effect' },
    { id: 'letter-space', label: 'Letter Spacing', description: 'Dynamic spacing' },
    { id: 'stagger', label: 'Stagger', description: 'Letter by letter reveal' }
  ]

  const speedOptions = [
    { value: 0.5, label: '0.5x' },
    { value: 1, label: '1x' },
    { value: 1.5, label: '1.5x' },
    { value: 2, label: '2x' }
  ]

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200/50 shadow-sm mb-8">
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">
            Animation Effects
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {animations.map((animation) => (
              <button
                key={animation.id}
                onClick={() => onAnimationChange(animation.id)}
                className={`p-3 rounded-lg text-sm font-medium transition-all duration-200 text-center ${
                  selectedAnimation === animation.id
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md shadow-blue-500/25'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-800'
                }`}
              >
                <div className="font-semibold">{animation.label}</div>
                <div className="text-xs opacity-80 mt-1">{animation.description}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:w-64">
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-3">
              Playback Controls
            </h3>
            <div className="flex gap-3">
              <button
                onClick={() => onPlayingToggle(!isPlaying)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  isPlaying
                    ? 'bg-gradient-to-r from-red-500 to-pink-600 text-white shadow-md shadow-red-500/25'
                    : 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-md shadow-green-500/25'
                }`}
              >
                {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                {isPlaying ? 'Pause' : 'Play'}
              </button>
              
              <button
                onClick={() => {
                  onPlayingToggle(false)
                  setTimeout(() => onPlayingToggle(true), 100)
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium bg-gray-500 text-white hover:bg-gray-600 transition-all duration-200"
              >
                <RotateCcw size={16} />
                Reset
              </button>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-3">
              <Gauge size={18} className="text-gray-600" />
              <h4 className="font-semibold text-gray-700">Speed</h4>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {speedOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => onSpeedChange(option.value)}
                  className={`py-2 px-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                    speed === option.value
                      ? 'bg-gradient-to-r from-purple-500 to-violet-600 text-white shadow-md shadow-purple-500/25'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AnimationControls