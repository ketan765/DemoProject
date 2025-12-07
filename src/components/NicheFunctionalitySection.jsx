const NicheFunctionalitySection = () => {
  const features = [
    { icon: '📄', title: 'Services Page' },
    { icon: '📋', title: 'Services Post Type' },
    { icon: '💼', title: 'Projects Post Type' },
    { icon: '👥', title: 'Profiles Page' },
    { icon: '👤', title: 'Profiles Post Type' },
    { icon: '✍️', title: "Author's Column Post" },
    { icon: '📅', title: 'Appointment Booking' },
    { icon: '🎨', title: 'Fully Customizable Templates' },
    { icon: '❤️', title: 'A pack of custom icons!' }
  ]

  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="mb-12">
        <div className="flex justify-center mb-6">
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8 py-4 rounded-md font-semibold transition-all flex items-center gap-2 text-lg shadow-lg shadow-blue-500/50">
            Purchase Now
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
        <div className="inline-block bg-gray-800 px-4 py-2 rounded-lg mb-4">
          <span className="text-sm text-gray-400">Key Features</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold mb-8">
          What niche functionality is inside?
        </h2>
      </div>

      <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-6">
        {features.map((feature, index) => (
          <div key={index} className="text-center">
            <div className="w-20 h-20 border-2 border-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4 bg-gray-800">
              <span className="text-3xl">{feature.icon}</span>
            </div>
            <div className="text-sm font-semibold">{feature.title}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default NicheFunctionalitySection

