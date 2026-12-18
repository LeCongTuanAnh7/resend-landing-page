import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LogoCloud } from './components/LogoCloud';
import { IntegrateSection } from './components/IntegrateSection';
import { DeveloperExperience } from './components/DeveloperExperience';
import { McpSection } from './components/McpSection';
import { VisualEditor } from './components/VisualEditor';
import { GoBeyondEditing } from './components/GoBeyondEditing';
import { ReactEmailSection } from './components/ReactEmailSection';
import { DeliverabilityGrid } from './components/DeliverabilityGrid';
import { FeaturedTestimonial } from './components/FeaturedTestimonial';
import { DashboardShowcase } from './components/DashboardShowcase';
import { TestimonialsMarquee } from './components/TestimonialsMarquee';
import { PricingSection } from './components/PricingSection';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';

function App() {
  const [authMode, setAuthMode] = useState(null);

  return (
    <div className="app-shell">
      <Navbar onOpenAuth={setAuthMode} />
      <main>
        <Hero onOpenAuth={setAuthMode} />
        <LogoCloud />
        <IntegrateSection />
        <DeveloperExperience />
        <McpSection onOpenAuth={setAuthMode} />
        <VisualEditor />
        <GoBeyondEditing />
        <ReactEmailSection onOpenAuth={setAuthMode} />
        <DeliverabilityGrid />
        <FeaturedTestimonial />
        <DashboardShowcase />
        <TestimonialsMarquee />
        <PricingSection onOpenAuth={setAuthMode} />
        <FinalCta onOpenAuth={setAuthMode} />
      </main>
      <Footer />
      <AuthModal
        mode={authMode}
        onClose={() => setAuthMode(null)}
        onSwitchMode={setAuthMode}
      />
    </div>
  );
}

export default App;
