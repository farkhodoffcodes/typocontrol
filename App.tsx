import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Gallery } from './components/Gallery';
import { Specs } from './components/Specs';
import { Support } from './components/Support';
import { Contact } from './components/Contact';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'features':
        return <Features />;
      case 'gallery':
        return <Gallery />;
      case 'specs':
        return <Specs />;
      case 'support':
        return <Support />;
      case 'contact':
        return <Contact />;
      case 'home':
      default:
        return <Hero />;
    }
  };

  return (
    <div className="min-h-screen w-full bg-black text-white overflow-x-hidden selection:bg-white/20 selection:text-white">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="w-full">
        {renderPage()}
      </main>
    </div>
  );
};

export default App;