const PostTypesSection = () => {
  const projectCards = [
    {
      title: 'NovaHire - AI Recruitment Platform',
      bg: 'from-blue-600 to-teal-600'
    },
    {
      title: 'RealTime - Smart Store Analytics',
      bg: 'from-purple-600 to-pink-600'
    }
  ]

  return (
    <section id="posttype" className="max-w-7xl mx-auto px-4 py-16">
      <div className="mb-12">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Dynamic & fully customizable post types</h2>
        <p className="text-gray-400 text-lg">Blog Posts, Profiles, Projects along with Services templates - all set up for you!</p>
      </div>

      {/* Project Post Type */}
      <div className="mb-16">
        <div className="grid md:grid-cols-2 gap-8 items-center mb-8">
          <div>
            <h3 className="text-3xl font-bold mb-4">Project Post Type</h3>
            <p className="text-gray-400">
              Showcase your completed projects and case studies with a clean, modern Project Post Type designed to highlight your agency's expertise.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {projectCards.map((card, index) => (
              <div key={index} className={`bg-gradient-to-br ${card.bg} rounded-lg p-6 aspect-square flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 opacity-20">
                  <div className="w-full h-full bg-white rounded-full blur-3xl"></div>
                </div>
                <div className="text-center text-white relative z-10">
                  <div className="text-lg font-semibold">{card.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services Post Type */}
      <div className="mb-16">
        <div className="grid md:grid-cols-2 gap-8 items-center mb-8">
          <div>
            <h3 className="text-3xl font-bold mb-4">Services Post Type</h3>
            <p className="text-gray-400">
              Present your IT solutions and digital services in a structured and engaging layout that helps clients quickly understand your offer.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {/* Left Card - Profile with Skills */}
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mx-auto mb-4"></div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Web Design</span>
                    <span>85%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>UI/UX Design</span>
                    <span>90%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{ width: '90%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Middle Card - Detailed Profile */}
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full"></div>
                <div>
                  <div className="font-semibold">Ethan White</div>
                  <div className="text-xs text-gray-400">Team Member</div>
                </div>
              </div>
              <div className="space-y-3 text-sm">
                <div>
                  <div className="text-gray-400 mb-1">Short Biography</div>
                  <div className="text-xs">Experienced developer...</div>
                </div>
                <div>
                  <div className="text-gray-400 mb-1">Education & Experience</div>
                  <div className="text-xs">10+ years in tech...</div>
                </div>
                <div>
                  <div className="text-gray-400 mb-1">Working Shifts</div>
                  <div className="grid grid-cols-3 gap-1">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="w-full h-6 bg-gray-700 rounded"></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Card - Profile with Skills */}
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-500 rounded-full mx-auto mb-4"></div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Digital Marketing</span>
                    <span>75%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>SEO Optimization</span>
                    <span>80%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '80%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Profiles Post Type */}
      <div>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-3xl font-bold mb-4">Profiles Post Type</h3>
            <p className="text-gray-400">
              Introduce your team with detailed Profiles showcasing skills, experience, and expertise to build trust with potential clients.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mx-auto mb-4"></div>
              <div className="text-center">
                <div className="font-semibold mb-2">Anna Roe</div>
                <div className="text-sm text-gray-400">Team Member</div>
              </div>
            </div>
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="aspect-video bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg mb-4"></div>
              <div className="text-sm font-semibold mb-2">The Hidden Bias in AI-Driven Marketing</div>
              <div className="text-xs text-gray-400 space-y-1">
                <div>Introduction</div>
                <div>Key Takeaways</div>
                <div>Conclusion</div>
              </div>
            </div>
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="aspect-video bg-gradient-to-br from-orange-600 to-red-600 rounded-lg mb-4"></div>
              <div className="text-sm font-semibold mb-2">Why Your Logo Doesn't Matter (And What Does)</div>
              <div className="text-xs text-gray-400">Blog Post Preview</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PostTypesSection
