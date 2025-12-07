const ExtendedFunctionalitySection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Extended functionality
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            70+ custom widgets in addition to 50+ core widgets.
          </p>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>15 Social media widgets</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>5 video & audio widgets</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>WooCommerce widgets</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>10 team & member components</span>
                </li>
              </ul>
            </div>
            <div>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>10 post building widgets</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Off-canvas block</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Templates for anything</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Blog widgets - any layout</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="aspect-video bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg flex items-center justify-center">
            <div className="text-center text-white">
              <div className="text-2xl font-bold mb-2">Elementor Interface</div>
              <div className="text-sm text-gray-400">Builder Preview</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ExtendedFunctionalitySection

