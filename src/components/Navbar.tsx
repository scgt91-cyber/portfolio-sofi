import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Magnetic from './ui/Magnetic';

type ViewState = 'home' | 'bio' | 'project' | 'ai-pipeline' | 'lexicon';

interface NavbarProps {
  onNavigate: (view: ViewState, hash?: string) => void;
  currentView?: ViewState;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentView }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleMobileNavigate = (view: ViewState, hash?: string) => {
    onNavigate(view, hash);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-[110] px-6 md:px-12 py-6 flex justify-between items-center bg-[#f4efe7]/90 backdrop-blur-sm border-b border-primary/20 transition-all duration-300">
          <Magnetic strength={0.2}>
            <div 
                className="font-bold text-2xl tracking-tighter text-primary cursor-pointer relative z-[60] group flex items-center"
                onClick={() => handleMobileNavigate('home')}
            >
                <div className="w-4 h-4 bg-[var(--riso-red)] rounded-full mr-2 hidden group-hover:block absolute -left-6 border-2 border-primary shadow-[2px_2px_0_var(--primary-hex)]"></div>
                SOFI<span className="text-primary opacity-50">.</span>
            </div>
          </Magnetic>

          <div className="hidden md:flex gap-12 font-bold text-sm text-primary/80 tracking-widest uppercase">
              <Magnetic strength={0.3}>
                <button 
                    title="BIO_DATA"
                    onClick={() => onNavigate('bio')} 
                    className={`hover:text-primary transition-all duration-300 relative before:content-[''] before:absolute before:-bottom-2 before:left-0 before:w-0 before:h-1 before:bg-[var(--riso-green)] before:transition-all hover:before:w-full ${currentView === 'bio' ? 'text-primary before:w-full' : ''}`}
                >
                    BIO_DATA
                </button>
              </Magnetic>
              <Magnetic strength={0.3}>
                <button 
                    title="PROYECTOS"
                    onClick={() => onNavigate('home', 'projects')} 
                    className="hover:text-primary transition-all duration-300 relative before:content-[''] before:absolute before:-bottom-2 before:left-0 before:w-0 before:h-1 before:bg-[var(--riso-blue)] before:transition-all hover:before:w-full"
                >
                    PROYECTOS
                </button>
              </Magnetic>
              <Magnetic strength={0.3}>
                <button 
                    title="CONTACTO"
                    onClick={() => onNavigate('home', 'contact')} 
                    className="hover:text-primary transition-all duration-300 relative before:content-[''] before:absolute before:-bottom-2 before:left-0 before:w-0 before:h-1 before:bg-[var(--riso-yellow)] before:transition-all hover:before:w-full"
                >
                    CONTACTO
                </button>
              </Magnetic>
          </div>

          {/* Mobile Hamburger Button */}
          <button 
              className="md:hidden relative z-[60] text-primary p-2 hover:bg-primary/10 rounded-full transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
          >
              {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-[#f4efe7] z-[100] flex flex-col items-center justify-center gap-8 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] md:hidden ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <button 
              onClick={() => handleMobileNavigate('home')} 
              className="text-4xl sm:text-5xl font-bold tracking-tighter uppercase text-primary hover:opacity-80 transition-colors"
          >
              INICIO
          </button>
          <button 
              onClick={() => handleMobileNavigate('bio')} 
              className={`text-4xl sm:text-5xl font-bold tracking-tighter uppercase transition-colors ${currentView === 'bio' ? 'text-primary' : 'text-primary/80 hover:text-primary'}`}
          >
              BIO_DATA
          </button>
          <button 
              onClick={() => handleMobileNavigate('home', 'projects')} 
              className="text-4xl sm:text-5xl font-bold tracking-tighter uppercase text-primary hover:opacity-80 transition-colors"
          >
              PROYECTOS
          </button>
          <button 
              onClick={() => handleMobileNavigate('home', 'contact')} 
              className="text-4xl sm:text-5xl font-bold tracking-tighter uppercase text-primary hover:opacity-80 transition-colors"
          >
              CONTACTO
          </button>

          <div className="absolute bottom-12 text-sm font-mono text-primary/60 border-t border-primary/20 pt-6 w-1/2 text-center">
              SYSTEM_NAV_V2.0
          </div>
      </div>
    </>
  );
};

export default Navbar;