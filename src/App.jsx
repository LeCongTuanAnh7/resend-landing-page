import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LogoCloud } from './components/LogoCloud';
import { AuthModal } from './components/AuthModal';

function App() {
  const [authMode, setAuthMode] = useState(null);

  return (
    <div className="app-shell">
      <Navbar onOpenAuth={setAuthMode} />
      <main>
        <Hero onOpenAuth={setAuthMode} />
        <LogoCloud />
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
