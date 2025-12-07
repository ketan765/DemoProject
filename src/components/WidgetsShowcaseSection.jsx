const WidgetsShowcaseSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="grid md:grid-cols-2 gap-12 mb-16">
        {/* Marquee Widget */}
        <div className="text-center">
          <div className="w-20 h-20 bg-orange-600 rounded-lg flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">📜</span>
          </div>
          <h3 className="text-3xl font-bold mb-4">Marquee Widget</h3>
          <p className="text-gray-400 mb-6">
            Add eye-catching scrolling text with customizable speed and direction. Perfect for announcements, headlines, or dynamic accents.
          </p>
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="overflow-hidden">
              <div className="flex animate-scroll gap-8 whitespace-nowrap">
                <span className="text-gray-400">Add Eye-Catching Scrolling Text</span>
                <span className="text-gray-400">Add Eye-Catching Scrolling Text</span>
                <span className="text-gray-400">Add Eye-Catching Scrolling Text</span>
                <span className="text-gray-400">Add Eye-Catching Scrolling Text</span>
              </div>
            </div>
          </div>
        </div>

        {/* Before After Widget */}
        <div className="text-center">
          <div className="w-20 h-20 bg-purple-600 rounded-lg flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">🔄</span>
          </div>
          <h3 className="text-3xl font-bold mb-2">Before After</h3>
          <h4 className="text-xl font-semibold mb-4 text-gray-400">Image Comparison Widget</h4>
          <p className="text-gray-400 mb-6">
            Showcase your expertise by comparing two images using the before after widget. See the transformation in a glance, whether it's medical procedures, photos and more.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <div className="aspect-square bg-gradient-to-br from-gray-600 to-gray-800 rounded-lg mb-2"></div>
              <div className="text-xs text-gray-400">Before/After</div>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <div className="aspect-square bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg mb-2"></div>
              <div className="text-xs text-gray-400">Comparison</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WidgetsShowcaseSection

