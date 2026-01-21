import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import NavLinks from './NavLinks';
import MobileMenu from './MobileMenu';

const Navbar = ({ scrollToSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-3 left-1/2 transform -translate-x-1/2 w-[95%] z-50 
                    bg-white/20 backdrop-blur-lg border border-white/30 shadow-lg rounded-4xl
                    transition-all duration-300 ease-in-out hover:bg-white/30 hover:shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Logo />

          {/* Desktop Nav Links */}
          <NavLinks
            scrollToSection={scrollToSection}
            className="hidden md:flex space-x-8"
          />

          {/* Get Started Button */}
          <button
            onClick={() => scrollToSection('upload')}
            className="hidden md:block bg-linear-to-r from-green-600 to-emerald-500 
                       text-white font-semibold px-6 py-2 rounded-full shadow-md 
                       hover:scale-105 hover:shadow-lg hover:from-green-700 hover:to-emerald-600 
                       transition-all duration-300 ease-in-out cursor-pointer"
          >
            Get Started
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-green-800 hover:text-green-600 transition-all duration-300"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 cursor-pointer transition-transform duration-300 rotate-90" />
            ) : (
              <Menu className="w-6 h-6 cursor-pointer transition-transform duration-300" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <MobileMenu
            scrollToSection={scrollToSection}
            setIsMenuOpen={setIsMenuOpen}
          />
        )}
      </div>
    </nav>
  );
};

// Logo Component
export const Logo = () => (
  <div className="flex items-center space-x-3 group">
    <img
      src="BioSight.png"
      alt="logo"
      className="w-9 h-9 rounded-full group-hover:scale-110 transition-transform duration-300"
    />
    <span className="text-2xl font-extrabold bg-linear-to-r from-green-700 to-emerald-500 
                     bg-clip-text text-transparent tracking-wide 
                     group-hover:from-green-800 group-hover:to-emerald-600 transition-all duration-300">
      PHYTO CURE
    </span>
  </div>
);

export default Navbar;
