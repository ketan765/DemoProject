const PluginsSection = () => {
  const plugins = [
    'Interactive Page Builder',
    'Elementor Addon',
    'Custom Font Upload',
    'ACF Pro',
    'Slider Revolution',
    'Elementor Pro',
    'Rank Math SEO',
    'Loco Translate',
    'WooCommerce',
    'Contact Form 7',
    'WPML',
    'Renovator',
    'High-Icons',
    'Mailchimp',
    'Autoptimize',
    'WP Super Cache',
    'Yoast SEO',
    'Upload Plus',
    'Google Maps',
    'Block Master Ticker',
    'Sponshness'
  ]

  return (
    <section id="plugins" className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Top Notch Plugins Included and Supported</h2>
        <p className="text-gray-400 text-lg">Not just a theme, but a full pack of premium plugins inside!</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 mb-16">
        {plugins.map((plugin, index) => (
          <div key={index} className="bg-gray-800 rounded-lg p-6 border border-gray-700 text-center hover:border-blue-500 transition-colors">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg mx-auto mb-4 flex items-center justify-center">
              <span className="text-white font-bold text-xl">{plugin.charAt(0)}</span>
            </div>
            <div className="text-sm font-semibold">{plugin}</div>
          </div>
        ))}
      </div>

      {/* Save Money Section */}
      <div className="bg-gray-800 rounded-lg p-8 mb-16">
        <h3 className="text-3xl font-bold text-center mb-8">Save money with already included plugins</h3>
        <div className="flex flex-wrap items-center justify-center gap-4 text-2xl">
          <div className="bg-gray-700 px-6 py-4 rounded-lg">
            <div className="text-sm text-gray-400 mb-1">Softy Solutions Theme</div>
            <div className="font-bold">$69</div>
          </div>
          <div className="text-3xl">+</div>
          <div className="bg-gray-700 px-6 py-4 rounded-lg">
            <div className="text-sm text-gray-400 mb-1">CMDMasters Elementor Addon</div>
            <div className="font-bold">FREE</div>
          </div>
          <div className="text-3xl">+</div>
          <div className="bg-gray-700 px-6 py-4 rounded-lg">
            <div className="text-sm text-gray-400 mb-1">Slider Revolution Plugin</div>
            <div className="font-bold">FREE</div>
          </div>
          <div className="text-3xl">=</div>
          <div className="bg-green-600 px-6 py-4 rounded-lg">
            <div className="text-sm mb-1 line-through opacity-75">$148+</div>
            <div className="font-bold text-3xl">$69</div>
          </div>
        </div>
      </div>

      {/* What else is inside */}
      <div className="mb-16">
        <h2 className="text-4xl font-bold text-center mb-12">What else is inside?</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h3 className="text-xl font-semibold mb-4 text-purple-400">WIDGETS</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> 50+ basic elementor widgets
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> 70+ custom elementor widgets
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> 21 WooCommerce Shop widgets
              </li>
            </ul>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h3 className="text-xl font-semibold mb-4 text-purple-400">PLUGINS</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> Premium Elementor Addon included for free!
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> Custom Post Type UI Integration
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> Slider Revolution premium plugin included for free
              </li>
            </ul>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h3 className="text-xl font-semibold mb-4 text-blue-400">SMART SYSTEMS</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> Smart System: Installation Wizard
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> Smart System: Header & Footer Builder
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> Smart System: Global Colors & Fonts
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> Smart System: Templates!
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Get Started Section */}
      <div className="bg-gradient-to-r from-blue-900 to-purple-900 rounded-lg p-12 text-center">
        <h3 className="text-3xl font-bold mb-6">Get started with Softy Solutions</h3>
        <ul className="flex flex-wrap justify-center gap-8 mb-8">
          <li className="flex items-center gap-2">
            <span className="text-green-500 text-2xl">✓</span>
            <span>Super friendly support</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-500 text-2xl">✓</span>
            <span>Lifetime updates</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-500 text-2xl">✓</span>
            <span>Online documentation</span>
          </li>
        </ul>
        <button className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-md font-semibold text-lg transition-colors">
          Purchase Now
        </button>
      </div>
    </section>
  )
}

export default PluginsSection

