const FeatureBar = () => {
  const features = [
    {
      icon: 'P',
      iconBg: 'bg-green-600',
      iconShape: 'rounded',
      title: 'Power Elite Author',
      subtitle: 'Trusted by 100,000+ customers'
    },
    {
      icon: 'E',
      iconBg: 'bg-purple-600',
      iconShape: 'rounded',
      title: 'Elementor Page Builder',
      subtitle: 'Trusted by 5,000,000+ customers'
    },
    {
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      iconBg: 'bg-blue-600',
      iconShape: 'rounded-full',
      title: 'GDPR Compliance',
      subtitle: 'Keep safe for you'
    },
    {
      icon: (
        <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
        </svg>
      ),
      iconBg: 'bg-white',
      iconShape: 'rounded-full',
      title: 'Translation Ready',
      subtitle: 'Compatible with WPML plugin'
    },
    {
      icon: 'RTL',
      iconBg: 'bg-orange-600',
      iconShape: 'rounded',
      title: 'RTL Support',
      subtitle: 'Right-to-Left Language Support'
    }
  ]

  return (
    <div className="bg-gray-800 border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className={`w-10 h-10 ${feature.iconBg} ${feature.iconShape} flex items-center justify-center`}>
                {typeof feature.icon === 'string' ? (
                  <span className="text-white font-bold text-xs">{feature.icon}</span>
                ) : (
                  feature.icon
                )}
              </div>
              <div>
                <div className="font-semibold">{feature.title}</div>
                <div className="text-xs text-gray-400">{feature.subtitle}</div>
              </div>
              {index < features.length - 1 && (
                <div className="hidden md:block w-px h-8 bg-gray-600 ml-4"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default FeatureBar

