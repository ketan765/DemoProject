import { useState, useEffect } from 'react'

const HeroSection = () => {
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setShowCursor(prev => !prev)
    }, 530)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Abstract background with glowing effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
        {/* Swirling lines effect */}
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <path d="M0,400 Q300,200 600,400 T1200,400" stroke="url(#gradient1)" strokeWidth="2" fill="none" />
          <path d="M0,300 Q400,500 800,300 T1200,300" stroke="url(#gradient2)" strokeWidth="2" fill="none" />
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.5" />
            </linearGradient>
            <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#f97316" stopOpacity="0.5" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Create your{' '}
          <span className="relative inline-block">
            <span className="text-yellow-400 underline decoration-yellow-400">IT</span>
            {showCursor && (
              <span className="absolute -right-2 top-0 w-1 h-8 bg-yellow-400 animate-pulse">|</span>
            )}
          </span>
          {' '}website with Softy Solutions
        </h1>
        <p className="text-gray-400 text-xl mb-8">
          Elementor based Web Agency & Technology Services WordPress theme.
        </p>
        <div className="flex gap-4 justify-center">
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8 py-4 rounded-md font-semibold transition-all flex items-center gap-2 text-lg shadow-lg shadow-blue-500/50">
            → Purchase Now
          </button>
          <button className="bg-transparent hover:bg-gray-800 border-2 border-gray-700 text-white px-8 py-4 rounded-md font-semibold transition-all flex items-center gap-2 text-lg">
            → Preview Demo
          </button>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
