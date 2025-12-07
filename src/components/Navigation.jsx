import { useState } from 'react'

const Navigation = ({ onNavigate }) => {
  const [activeNav, setActiveNav] = useState('demos')

  const navItems = [
    { id: 'demos', label: 'Demos' },
    { id: 'features', label: 'Features' },
    { id: 'posttype', label: 'Post Types' },
    { id: 'layouts', label: 'Layouts' },
    { id: 'plugins', label: 'Plugins' }
  ]

  const handleClick = (itemId) => {
    setActiveNav(itemId)
    if (onNavigate) {
      onNavigate(itemId)
    }
  }

  return (
    <nav className="bg-gray-900 border-b border-gray-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleClick(item.id)}
                className={`px-4 py-2 rounded-md transition-all ${
                  activeNav === item.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:text-white hover:bg-gray-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-6 py-2 rounded-md font-semibold transition-all flex items-center gap-2">
            Purchase Now
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navigation

