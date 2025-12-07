const MasterpieceSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg p-12 text-center">
          <div className="text-6xl font-bold mb-4">MS</div>
          <div className="text-2xl font-bold mb-2">Masterpiece</div>
          <div className="text-sm opacity-90">cmsmasters ELEMENTOR ADDON</div>
        </div>
        <div>
          <h2 className="text-4xl font-bold mb-4">Custom elementor extension</h2>
          <p className="text-gray-400 text-lg mb-6">CmsMasters addon bundled for FREE</p>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <span className="text-green-500 text-xl">✓</span>
              <span>Header and footer builder with unlimited layout options</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-500 text-xl">✓</span>
              <span>Archives builder - any imaginable design is possible</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-500 text-xl">✓</span>
              <span>Endless layouts and design options for any Post Types</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-500 text-xl">✓</span>
              <span>Blog Entry template builder</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default MasterpieceSection

