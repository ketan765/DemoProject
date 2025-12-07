const InstallationWizardSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
        Install demos in just a single click with Installation Wizard
      </h2>
      <p className="text-gray-400 text-center text-lg mb-12">
        Installation Wizard will walk you through theme and demo content installation, just click "install".
      </p>

      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="aspect-video bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg mb-4 flex items-center justify-center">
            <div className="text-center text-white">
              <div className="text-2xl font-bold mb-2">Build Smarter. Launch Faster.</div>
              <div className="text-sm text-gray-400">Website Preview</div>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-xl font-semibold mb-4">Demo Import:</h3>
          <div className="space-y-3 mb-6">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-5 h-5" />
              <span>Theme Settings</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-5 h-5" />
              <span>Install Files</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-5 h-5" />
              <span>Post Types</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-5 h-5" />
              <span>Widgets</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-5 h-5" />
              <span>Contact Forms</span>
            </label>
          </div>
          <button className="w-full bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-md font-semibold transition-colors">
            Install Demo
          </button>
        </div>
      </div>
    </section>
  )
}

export default InstallationWizardSection

