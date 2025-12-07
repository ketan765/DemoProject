import { useState } from 'react'

const HeaderVariationsSection = () => {
  const [hoveredHeader, setHoveredHeader] = useState(null)

  const headers = [
    { 
      name: 'Default Header', 
      type: 'default',
      preview: {
        logo: 'left',
        menu: 'right',
        items: ['Home', 'About', 'Services', 'Contact']
      }
    },
    { 
      name: 'Left Menu Header', 
      type: 'left',
      preview: {
        logo: 'left',
        menu: 'left',
        items: ['Home', 'About', 'Services']
      }
    },
    { 
      name: 'Right Menu Header', 
      type: 'right',
      preview: {
        logo: 'left',
        menu: 'right',
        items: ['Home', 'About', 'Services', 'Blog', 'Contact']
      }
    },
    { 
      name: 'Header with Offcanvas Menu', 
      type: 'offcanvas',
      preview: {
        logo: 'left',
        menu: 'offcanvas',
        items: ['Home', 'About', 'Services', 'Portfolio', 'Blog', 'Contact']
      }
    },
    { 
      name: 'Header with Overlay Menu', 
      type: 'overlay',
      preview: {
        logo: 'left',
        menu: 'overlay',
        items: ['Home', 'About', 'Services', 'Team', 'Contact']
      }
    },
    { 
      name: 'Centered Logo Header', 
      type: 'centered',
      preview: {
        logo: 'center',
        menu: 'center',
        items: ['Home', 'About', 'Services', 'Contact']
      }
    }
  ]

  const renderHeaderPreview = (header) => {
    const { preview } = header
    
    return (
      <div className="w-full bg-gray-800 rounded-lg border border-gray-700 p-4">
        <div className="bg-gray-900 rounded p-4">
          {/* Header Preview */}
          <div className={`flex items-center ${preview.logo === 'center' ? 'flex-col' : 'justify-between'} mb-2`}>
            {preview.logo === 'left' && (
              <div className="w-24 h-6 bg-blue-600 rounded flex items-center justify-center">
                <span className="text-white text-xs font-bold">LOGO</span>
              </div>
            )}
            {preview.logo === 'center' && (
              <div className="w-32 h-8 bg-blue-600 rounded flex items-center justify-center mb-3">
                <span className="text-white text-sm font-bold">LOGO</span>
              </div>
            )}
            
            {preview.menu === 'right' && (
              <div className="flex gap-3">
                {preview.items.map((item, idx) => (
                  <div key={idx} className="px-3 py-1 bg-gray-700 rounded text-xs text-gray-300">
                    {item}
                  </div>
                ))}
              </div>
            )}
            
            {preview.menu === 'left' && (
              <div className="flex gap-3">
                {preview.items.map((item, idx) => (
                  <div key={idx} className="px-3 py-1 bg-gray-700 rounded text-xs text-gray-300">
                    {item}
                  </div>
                ))}
                <div className="ml-auto w-24 h-6 bg-blue-600 rounded flex items-center justify-center">
                  <span className="text-white text-xs font-bold">LOGO</span>
                </div>
              </div>
            )}
            
            {preview.menu === 'offcanvas' && (
              <div className="flex items-center gap-4">
                <div className="w-24 h-6 bg-blue-600 rounded flex items-center justify-center">
                  <span className="text-white text-xs font-bold">LOGO</span>
                </div>
                <div className="w-8 h-8 bg-gray-700 rounded flex items-center justify-center">
                  <div className="space-y-1">
                    <div className="w-4 h-0.5 bg-gray-400"></div>
                    <div className="w-4 h-0.5 bg-gray-400"></div>
                    <div className="w-4 h-0.5 bg-gray-400"></div>
                  </div>
                </div>
              </div>
            )}
            
            {preview.menu === 'overlay' && (
              <div className="flex items-center gap-4">
                <div className="w-24 h-6 bg-blue-600 rounded flex items-center justify-center">
                  <span className="text-white text-xs font-bold">LOGO</span>
                </div>
                <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                </div>
              </div>
            )}
            
            {preview.menu === 'center' && (
              <div className="flex gap-3">
                {preview.items.map((item, idx) => (
                  <div key={idx} className="px-3 py-1 bg-gray-700 rounded text-xs text-gray-300">
                    {item}
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="h-px bg-gray-700"></div>
          
          {/* Content area preview */}
          <div className="mt-4 space-y-2">
            <div className="h-4 bg-gray-700 rounded w-3/4"></div>
            <div className="h-4 bg-gray-700 rounded w-1/2"></div>
            <div className="h-32 bg-gray-700 rounded mt-4"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <section className="relative py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-orange-900/20 via-gray-900 to-gray-900"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <div className="text-center mb-4">
          <span className="inline-block bg-gray-800 px-4 py-1 rounded-lg text-sm text-gray-400">
            Header Customization
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Unlimited Header Variations
        </h2>
        <p className="text-gray-400 text-center text-lg mb-12 max-w-3xl mx-auto">
          The vast array of Header options makes this cutting edge responsive WordPress theme perfect for websites of all kinds.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8">
          {headers.map((header, index) => (
            <div 
              key={index} 
              className="relative group"
              onMouseEnter={() => setHoveredHeader(index)}
              onMouseLeave={() => setHoveredHeader(null)}
            >
              <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 transition-all hover:border-blue-500 cursor-pointer">
                <div className="aspect-video bg-gray-900 rounded mb-4 relative overflow-hidden">
                  {/* Header wireframe based on type */}
                  {header.type === 'default' && (
                    <div className="p-3">
                      <div className="flex items-center justify-between mb-2">
                        <div className="w-16 h-4 bg-gray-700 rounded"></div>
                        <div className="flex gap-2">
                          <div className="w-12 h-4 bg-gray-700 rounded"></div>
                          <div className="w-12 h-4 bg-gray-700 rounded"></div>
                          <div className="w-12 h-4 bg-gray-700 rounded"></div>
                        </div>
                      </div>
                      <div className="h-px bg-gray-700"></div>
                    </div>
                  )}
                  {header.type === 'left' && (
                    <div className="p-3">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-4 bg-gray-700 rounded"></div>
                        <div className="w-16 h-4 bg-gray-700 rounded"></div>
                        <div className="w-16 h-4 bg-gray-700 rounded"></div>
                      </div>
                      <div className="h-px bg-gray-700"></div>
                    </div>
                  )}
                  {header.type === 'right' && (
                    <div className="p-3">
                      <div className="flex items-center justify-end gap-3 mb-2">
                        <div className="w-16 h-4 bg-gray-700 rounded"></div>
                        <div className="w-16 h-4 bg-gray-700 rounded"></div>
                        <div className="w-12 h-4 bg-gray-700 rounded"></div>
                      </div>
                      <div className="h-px bg-gray-700"></div>
                    </div>
                  )}
                  {header.type === 'offcanvas' && (
                    <div className="p-3">
                      <div className="flex items-center justify-between mb-2">
                        <div className="w-16 h-4 bg-gray-700 rounded"></div>
                        <div className="w-6 h-6 bg-gray-700 rounded"></div>
                      </div>
                      <div className="h-px bg-gray-700"></div>
                    </div>
                  )}
                  {header.type === 'overlay' && (
                    <div className="p-3">
                      <div className="flex items-center justify-between mb-2">
                        <div className="w-16 h-4 bg-gray-700 rounded"></div>
                        <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
                      </div>
                      <div className="h-px bg-gray-700"></div>
                    </div>
                  )}
                  {header.type === 'centered' && (
                    <div className="p-3">
                      <div className="flex flex-col items-center mb-2">
                        <div className="w-20 h-6 bg-gray-700 rounded mb-2"></div>
                        <div className="flex gap-3">
                          <div className="w-12 h-4 bg-gray-700 rounded"></div>
                          <div className="w-12 h-4 bg-gray-700 rounded"></div>
                          <div className="w-12 h-4 bg-gray-700 rounded"></div>
                        </div>
                      </div>
                      <div className="h-px bg-gray-700"></div>
                    </div>
                  )}
                </div>
                <div className="text-sm font-semibold text-center">{header.name}</div>
              </div>

              {/* Hover Preview - Shows larger example */}
              {hoveredHeader === index && (
                <div className="absolute top-full left-0 right-0 mt-4 z-50 opacity-0 animate-fade-in">
                  {renderHeaderPreview(header)}
                </div>
              )}
            </div>
          ))}
        </div>
        <p className="text-center text-gray-500 italic">
          and probably any other layout you can imagine...
        </p>
      </div>
    </section>
  )
}

export default HeaderVariationsSection
