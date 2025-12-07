const Footer = () => {
  return (
    <footer className="bg-gray-800 border-t border-gray-700 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center gap-2 text-gray-400">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <span>When Questions? Feel free to ask here!</span>
        </div>
      </div>
      
      {/* Cookie Consent Banner */}
      <div className="bg-gray-700 border-t border-gray-600">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-semibold mb-1">Your privacy matters.</div>
              <div className="text-sm text-gray-400">
                We use cookies to enhance your experience, analyze traffic, and serve personalized content. Accept all to consent per our Cookie and Privacy policies.
              </div>
            </div>
            <div className="flex gap-3">
              <button className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-md text-sm font-semibold transition-colors">
                Accept all
              </button>
              <button className="bg-gray-600 hover:bg-gray-500 px-4 py-2 rounded-md text-sm font-semibold transition-colors">
                Manage preferences
              </button>
              <button className="bg-gray-600 hover:bg-gray-500 px-4 py-2 rounded-md text-sm font-semibold transition-colors">
                Reject all
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

