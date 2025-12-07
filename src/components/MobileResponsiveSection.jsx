const MobileResponsiveSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="flex justify-center gap-4">
          <div className="w-32 h-64 bg-gray-800 rounded-3xl p-2 border border-gray-700">
            <div className="w-full h-full bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl"></div>
          </div>
          <div className="w-32 h-64 bg-gray-800 rounded-3xl p-2 border border-gray-700">
            <div className="w-full h-full bg-gradient-to-br from-orange-600 to-pink-600 rounded-2xl"></div>
          </div>
          <div className="w-32 h-64 bg-gray-800 rounded-3xl p-2 border border-gray-700">
            <div className="w-full h-full bg-gradient-to-br from-green-600 to-teal-600 rounded-2xl"></div>
          </div>
        </div>
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>
            <h2 className="text-4xl font-bold">100% Mobile first</h2>
          </div>
          <p className="text-gray-400 text-lg mb-4">Looks amazing on every screen.</p>
          <p className="text-gray-500">
            The theme is fully responsive and optimized for all devices. Whether your visitors are on desktop, tablet, or mobile, they'll get the best experience possible.
          </p>
        </div>
      </div>
    </section>
  )
}

export default MobileResponsiveSection

