const TemplateBuildersSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="mb-12 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Build templates for any layout, any design
        </h2>
        <p className="text-gray-400 text-lg">
          Enjoy intuitive interface and flexibility of one of the most user-friendly page builders for WordPress.
        </p>
      </div>

      <div className="space-y-16">
        {/* Header & Footer Template Builder */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold mb-4">Header & Footer Template Builder</h3>
            <p className="text-gray-400 mb-6">
              Use the powerful Header & Footer builder to create new headers, or create your own with a smart builder and all the needed widgets.
            </p>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="aspect-video bg-gray-900 rounded-lg mb-4 relative overflow-hidden">
              <div className="absolute inset-4 bg-gray-800 rounded border border-gray-700 p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-white font-semibold">Softy Solutions</div>
                  <div className="flex gap-4 text-sm text-gray-400">
                    <span>Home</span>
                    <span>About</span>
                    <span>Services</span>
                    <span>Pages</span>
                    <span>Blog</span>
                    <span>Contact</span>
                  </div>
                </div>
                <div className="h-full bg-gray-700 rounded"></div>
              </div>
            </div>
            <div className="grid grid-cols-6 gap-2">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="aspect-square bg-gray-700 rounded border border-gray-600"></div>
              ))}
            </div>
          </div>
        </div>

        {/* Single & Archive Template Builder */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="aspect-video bg-gray-900 rounded-lg mb-4 relative overflow-hidden">
                <div className="absolute inset-4 bg-gray-800 rounded border border-gray-700 p-4">
                  <div className="text-white font-bold mb-2">The Hidden Bias in AI-Driven Marketing</div>
                  <div className="h-32 bg-gray-700 rounded mb-2"></div>
                  <div className="space-y-2">
                    <div className="h-2 bg-gray-700 rounded w-full"></div>
                    <div className="h-2 bg-gray-700 rounded w-3/4"></div>
                    <div className="h-2 bg-gray-700 rounded w-5/6"></div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="aspect-square bg-gray-700 rounded border border-gray-600"></div>
                ))}
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h3 className="text-3xl font-bold mb-4">Single & Archive Template Builder</h3>
            <p className="text-gray-400 mb-6">
              Build versatile layouts for your singles and archives - for any post types, or just use the premade ones, because they are so great!
            </p>
          </div>
        </div>

        {/* Entry Template Builder */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold mb-4">Entry Template Builder</h3>
            <p className="text-gray-400 mb-6">
              You get full control over your blog page and blog block with can-do-anything post entry builder. And even more can be used for any post types, not only blog.
            </p>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="aspect-video bg-gray-900 rounded-lg mb-4 relative overflow-hidden">
              <div className="absolute inset-4 bg-gray-800 rounded border border-gray-700 p-4">
                <div className="text-white font-bold mb-4">3 Campaigns That Bombed And Why We're Proud</div>
                <div className="grid grid-cols-3 gap-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="bg-gray-700 rounded p-2">
                      <div className="aspect-video bg-gray-600 rounded mb-2"></div>
                      <div className="h-2 bg-gray-600 rounded w-full mb-1"></div>
                      <div className="h-2 bg-gray-600 rounded w-2/3"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-6 gap-2">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="aspect-square bg-gray-700 rounded border border-gray-600"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TemplateBuildersSection

