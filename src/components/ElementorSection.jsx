const ElementorSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Technically speaking,
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-6 text-blue-400">
            We've made Elementor even better
          </h3>
          <p className="text-gray-400 text-lg mb-4">
            Worlds most popular builder used as a core + Premium custom extension
          </p>
          <div className="bg-green-600 inline-block px-6 py-2 rounded-md font-semibold mb-6">
            Included for FREE
          </div>
        </div>
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="aspect-video bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg flex items-center justify-center">
            <div className="text-center text-white">
              <div className="text-2xl font-bold mb-2">WHERE MEASURE</div>
              <div className="text-xl mb-2">Smarter Digital. Stronger Brands.</div>
              <div className="text-sm text-gray-400">Elementor Interface Preview</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ElementorSection

