const CrossCompatibilitySection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-8">
        <div className="text-sm text-gray-400 mb-4">Unlimited possibilities</div>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Full Cross-Compatibility of Content and Templates!
        </h2>
        <p className="text-gray-400 text-lg mb-8">
          Do you want to have all our templates at once on one site or you'd like to swap parts of the content? All of this is possible with our universal constructor.
        </p>
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="text-left">
            <div className="text-sm text-gray-400 mb-1">Give it a try!</div>
            <div className="text-2xl">→</div>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-md font-semibold text-lg transition-colors flex items-center gap-2">
            → Purchase Now
          </button>
        </div>
      </div>

      {/* Refund Policy */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-lg p-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="flex items-center gap-4">
            <div className="text-5xl">$</div>
            <div>
              <div className="text-2xl font-bold mb-2">72 Hours to Decide if You Like It</div>
            </div>
          </div>
          <div className="bg-orange-700/50 rounded-lg p-6">
            <p className="text-lg">
              Not what you expected? We offer quick and easy refunds within 72 hours. If we can't help, we'll refund you.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CrossCompatibilitySection

