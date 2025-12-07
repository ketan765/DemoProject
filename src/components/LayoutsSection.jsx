const LayoutsSection = () => {
  return (
    <section id="layouts" className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
        Customize the Whole Website in Few Clicks With Global Settings
      </h2>
      <p className="text-gray-400 text-center text-lg mb-12">
        Enjoy intuitive interface and flexibility of one of the most user-friendly page builders for WordPress.
      </p>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="aspect-video bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg mb-4 flex items-center justify-center">
            <div className="text-center text-white">
              <div className="text-4xl mb-2">Aa</div>
              <div className="text-sm">Font Selection</div>
            </div>
          </div>
          <h3 className="text-xl font-semibold mb-2">Change fonts</h3>
          <p className="text-sm text-gray-400 mb-2">All in one place</p>
          <p className="text-sm text-gray-500">
            Manage fonts for your whole website globally and use dynamic values or custom where you need to.
          </p>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="aspect-video bg-gradient-to-br from-orange-600 to-pink-600 rounded-lg mb-4 flex items-center justify-center">
            <div className="text-center text-white">
              <div className="w-24 h-24 border-4 border-white rounded-full"></div>
            </div>
          </div>
          <h3 className="text-xl font-semibold mb-2">Change colors</h3>
          <p className="text-sm text-gray-400 mb-2">All in one place</p>
          <p className="text-sm text-gray-500">
            Perfect logic of global theme colors that can be used anywhere, but still are customizable where needed!
          </p>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="aspect-video bg-gradient-to-br from-green-600 to-teal-600 rounded-lg mb-4 flex items-center justify-center">
            <div className="text-center text-white">
              <div className="text-4xl mb-2">⚙️</div>
              <div className="text-sm">Customization</div>
            </div>
          </div>
          <h3 className="text-xl font-semibold mb-2">Customize everything</h3>
          <p className="text-sm text-gray-400 mb-2">When editing an element</p>
          <p className="text-sm text-gray-500">
            Rich editing and customization options let set your imagination free - edit or create new... anything!
          </p>
        </div>
      </div>

      {/* Huge Premade Layouts Gallery */}
      <div className="mt-16">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Huge Premade Layouts Gallery
        </h2>
        <p className="text-gray-400 text-center text-lg mb-12">
          Ready variety of layouts for products pages, services, blog posts and other pages.
        </p>

        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
          <div className="flex-shrink-0 w-80 bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="aspect-video bg-gradient-to-br from-orange-600 to-yellow-600 rounded-lg mb-4"></div>
            <h3 className="font-semibold mb-2">Product Layout 1</h3>
            <p className="text-sm text-gray-400">Warm orange and yellow tones</p>
          </div>
          <div className="flex-shrink-0 w-80 bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="aspect-video bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg mb-4"></div>
            <h3 className="font-semibold mb-2">Product Layout 2</h3>
            <p className="text-sm text-gray-400">Abstract blue and purple graphics</p>
          </div>
          <div className="flex-shrink-0 w-80 bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="aspect-video bg-gradient-to-br from-orange-600 to-brown-600 rounded-lg mb-4"></div>
            <h3 className="font-semibold mb-2">Product Layout 3</h3>
            <p className="text-sm text-gray-400">Orange and brown color schemes</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LayoutsSection

