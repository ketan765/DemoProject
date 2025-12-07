const Header = () => {
  return (
    <>
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center">
          <div className="flex items-center gap-2 text-white font-semibold">
            <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            envato market
          </div>
          <button className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded-md font-semibold transition-colors">
            Buy now
          </button>
        </div>
      </div>
      {/* Logo and Main Navigation */}
      <div className="bg-gray-900 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <div>
              <span className="text-white font-bold text-xl">Softy</span>
              <span className="text-white text-xl ml-1">Solutions</span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Header

