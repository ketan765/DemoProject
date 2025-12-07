const PerformanceSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="bg-gray-800 rounded-lg p-12 border border-gray-700">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Google PageSpeed Insights Performance Score 80+
        </h2>
        <p className="text-gray-400 text-center text-lg mb-8">
          Get an impressive performance score with:
        </p>
        <ul className="flex flex-wrap justify-center gap-6 mb-12">
          <li className="flex items-center gap-2">
            <span className="text-green-500">✓</span>
            <span>Pre-optimised widgets;</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-500">✓</span>
            <span>Local fonts included;</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-500">✓</span>
            <span>Lazy loading widgets.</span>
          </li>
        </ul>
        <p className="text-gray-500 text-center text-sm mb-8">
          Improve your page load time even further by using WordPress caching plugins and optimising your images.
        </p>
        <div className="flex justify-center">
          <div className="bg-gray-900 rounded-lg p-8 border border-gray-700 max-w-md">
            <div className="text-center mb-4">
              <div className="text-5xl font-bold text-green-500 mb-2">92%</div>
              <div className="text-sm text-gray-400">PageSpeed Score</div>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-3 mb-4">
              <div className="bg-green-500 h-3 rounded-full" style={{ width: '92%' }}></div>
            </div>
            <div className="flex items-center justify-center gap-2 text-yellow-500">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
              </svg>
              <span className="text-sm">Optimized page loading time!</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PerformanceSection

