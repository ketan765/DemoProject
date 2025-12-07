const PowerfulThemeSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>
      <div className="relative z-10 text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-4">
          Powerful Theme, Thoroughly Designed to the Finest Details
        </h2>
        <p className="text-gray-400 text-xl">
          Not just some dummy templates, but fully functional ready-to-go websites!
        </p>
      </div>
    </section>
  )
}

export default PowerfulThemeSection

