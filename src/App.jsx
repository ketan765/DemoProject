import Header from './components/Header'
import FeatureBar from './components/FeatureBar'
import Navigation from './components/Navigation'
import HeroSection from './components/HeroSection'
import DemoSection from './components/DemoSection'
import BlogLayoutsSection from './components/BlogLayoutsSection'
import PostTypesSection from './components/PostTypesSection'
import LayoutsSection from './components/LayoutsSection'
import PluginsSection from './components/PluginsSection'
import InstallationWizardSection from './components/InstallationWizardSection'
import ExtendedFunctionalitySection from './components/ExtendedFunctionalitySection'
import MobileResponsiveSection from './components/MobileResponsiveSection'
import MasterpieceSection from './components/MasterpieceSection'
import PerformanceSection from './components/PerformanceSection'
import PowerfulThemeSection from './components/PowerfulThemeSection'
import ElementorSection from './components/ElementorSection'
import CrossCompatibilitySection from './components/CrossCompatibilitySection'
import NicheFunctionalitySection from './components/NicheFunctionalitySection'
import WidgetsShowcaseSection from './components/WidgetsShowcaseSection'
import TemplateBuildersSection from './components/TemplateBuildersSection'
import HeaderVariationsSection from './components/HeaderVariationsSection'
import Footer from './components/Footer'

function App() {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      <FeatureBar />
      <Navigation onNavigate={scrollToSection} />
      <HeroSection />
      <DemoSection />
      <NicheFunctionalitySection />
      <BlogLayoutsSection />
      <WidgetsShowcaseSection />
      <PostTypesSection />
      <PowerfulThemeSection />
      <ElementorSection />
      <LayoutsSection />
      <TemplateBuildersSection />
      <HeaderVariationsSection />
      <MasterpieceSection />
      <ExtendedFunctionalitySection />
      <MobileResponsiveSection />
      <InstallationWizardSection />
      <PluginsSection />
      <CrossCompatibilitySection />
      <PerformanceSection />
      <Footer />
    </div>
  )
}

export default App
