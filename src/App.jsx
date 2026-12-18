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
      </main>
      <AuthModal
        mode={authMode}
        onClose={() => setAuthMode(null)}
        onSwitchMode={setAuthMode}
      />
    </div>
  );
}

export default App;
