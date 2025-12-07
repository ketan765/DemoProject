import { useState } from 'react'

const DemoSection = () => {
  const [darkHome, setDarkHome] = useState('one')
  const [lightHome, setLightHome] = useState('one')

  const demos = {
    dark: {
      one: {
        title: 'Build Smarter. Launch Faster.',
        price: '$49.99',
        bg: 'from-gray-800 to-gray-900'
      },
      two: {
        title: 'Smarter Digital. Stronger Brands.',
        price: null,
        bg: 'from-gray-800 to-gray-900'
      }
    },
    light: {
      one: {
        title: 'Build Smarter. Launch Faster.',
        price: '$49.99',
        bg: 'from-gray-100 to-gray-200'
      },
      two: {
        title: 'Smarter Digital. Stronger Brands.',
        price: null,
        bg: 'from-gray-100 to-gray-200'
      }
    }
  }

  const DemoCard = ({ type, selectedHome, onHomeChange }) => {
    const isDark = type === 'dark'
    const demoOne = demos[type].one
    const demoTwo = demos[type].two
    
    return (
      <div className={`${isDark ? 'bg-gray-800' : 'bg-gray-100'} rounded-lg p-6`}>
        <h2 className={`text-3xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          {type === 'dark' ? 'Dark Demo' : 'Light Demo'}
        </h2>
        
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => onHomeChange('one')}
            className={`px-4 py-2 rounded-md transition-all ${
              selectedHome === 'one'
                ? 'bg-blue-600 text-white'
                : isDark
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Home One
          </button>
          <button
            onClick={() => onHomeChange('two')}
            className={`px-4 py-2 rounded-md transition-all ${
              selectedHome === 'two'
                ? 'bg-blue-600 text-white'
                : isDark
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Home Two
          </button>
        </div>

        {/* Show both previews stacked */}
        <div className="space-y-4">
          {/* Home One Preview */}
          <div className={`${isDark ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-300'} rounded-lg p-6 border`}>
            <div className={`aspect-video bg-gradient-to-br ${demoOne.bg} rounded-lg mb-4 flex items-center justify-center relative`}>
              <div className={`text-center ${isDark ? 'text-white' : 'text-gray-900'}`}>
                <div className="text-2xl font-bold mb-2">{demoOne.title}</div>
                {demoOne.price && (
                  <div className={`text-xl font-semibold ${isDark ? 'text-green-500' : 'text-green-600'}`}>
                    {demoOne.price}
                  </div>
                )}
              </div>
              {/* QR Code placeholder */}
              <div className="absolute bottom-2 right-2 w-16 h-16 bg-white/20 rounded border-2 border-white/30"></div>
            </div>
            <div className={`flex justify-between items-center ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              <span>Home One</span>
              <a href="#" className={`${isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-500'}`}>
                → View Demo
              </a>
            </div>
          </div>

          {/* Home Two Preview */}
          <div className={`${isDark ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-300'} rounded-lg p-6 border`}>
            <div className={`aspect-video bg-gradient-to-br ${demoTwo.bg} rounded-lg mb-4 flex items-center justify-center relative`}>
              <div className={`text-center ${isDark ? 'text-white' : 'text-gray-900'}`}>
                <div className="text-2xl font-bold mb-2">{demoTwo.title}</div>
                {demoTwo.price && (
                  <div className={`text-xl font-semibold ${isDark ? 'text-green-500' : 'text-green-600'}`}>
                    {demoTwo.price}
                  </div>
                )}
              </div>
              {/* QR Code placeholder */}
              <div className="absolute bottom-2 right-2 w-16 h-16 bg-white/20 rounded border-2 border-white/30"></div>
            </div>
            <div className={`flex justify-between items-center ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              <span>Home Two</span>
              <a href="#" className={`${isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-500'}`}>
                → View Demo
              </a>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <section id="demos" className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8">
        <DemoCard type="dark" selectedHome={darkHome} onHomeChange={setDarkHome} />
        <DemoCard type="light" selectedHome={lightHome} onHomeChange={setLightHome} />
      </div>
    </section>
  )
}

export default DemoSection
