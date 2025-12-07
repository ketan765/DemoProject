const BlogLayoutsSection = () => {
  return (
    <section id="features" className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
        And even more useful blocks ready to use!
      </h2>
      <p className="text-gray-400 text-center text-lg mb-4">
        Ready variety of layouts for your blog posts and other pages.
      </p>
      <p className="text-gray-500 text-center text-sm mb-12">
        Huge Premade Layouts Gallery
      </p>

      {/* Horizontal Animation Section */}
      <div className="relative overflow-hidden py-8">
        <div className="flex animate-scroll gap-8">
          {[...Array(15)].map((_, i) => (
            <div
              key={`first-${i}`}
              className="flex-shrink-0 w-80 bg-gray-800 rounded-lg p-6 border border-gray-700"
            >
              <div className="aspect-video bg-gradient-to-br from-purple-900 via-blue-900 to-teal-900 rounded-lg mb-4 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-white text-center">
                    <div className="text-2xl font-bold mb-2">Blog Layout {i + 1}</div>
                    <div className="text-sm opacity-75">Modern Design</div>
                  </div>
                </div>
              </div>
              <h3 className="font-semibold mb-2">Blog Layout {i + 1}</h3>
              <p className="text-sm text-gray-400">Modern and clean design for your content</p>
            </div>
          ))}
          {/* Duplicate for seamless loop */}
          {[...Array(15)].map((_, i) => (
            <div
              key={`second-${i}`}
              className="flex-shrink-0 w-80 bg-gray-800 rounded-lg p-6 border border-gray-700"
            >
              <div className="aspect-video bg-gradient-to-br from-purple-900 via-blue-900 to-teal-900 rounded-lg mb-4 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-white text-center">
                    <div className="text-2xl font-bold mb-2">Blog Layout {i + 1}</div>
                    <div className="text-sm opacity-75">Modern Design</div>
                  </div>
                </div>
              </div>
              <h3 className="font-semibold mb-2">Blog Layout {i + 1}</h3>
              <p className="text-sm text-gray-400">Modern and clean design for your content</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BlogLayoutsSection

