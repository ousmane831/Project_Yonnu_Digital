import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import logo from '../assets/logo.png'; 

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const navItems = [
    { path: '/', label: 'Accueil' },
    { path: '/services', label: 'Services' },
    { path: '/portfolio', label: 'Réalisations' },
    { path: '/about', label: 'À propos' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
        <header className="bg-white shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <img
              src={logo}
              alt="Yonnu Digital"
              className="w-20 h-20 mr-2 transition-transform duration-500 group-hover:scale-110"
            />
          </Link>

          {/* Navigation Desktop */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative font-medium transition-all duration-300 transform hover:translate-y-[-2px] ${
                  isActive(item.path)
                    ? 'text-[#00A859] border-b-2 border-[#00A859] pb-1'
                    : 'text-[#1E1E1E] hover:text-[#00A859]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA Button Desktop */}
          <div className="hidden md:flex">
            <a
              href="https://wa.me/221784667455?text=Bonjour,%20je%20souhaite%20demander%20un%20devis"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1D4E89] text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2 transform transition-all duration-300 hover:scale-110 hover:bg-[#006241] hover:shadow-lg"
            >
              <Phone size={18} />
              Demandez un devis
            </a>
          </div>

          {/* Menu Burger Mobile */}
          <button
            className="md:hidden text-[#1D4E89] transition-transform duration-300 hover:scale-110"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Menu Mobile */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-200 mt-4 animate-slideDown">
            <nav className="flex flex-col space-y-4 pt-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`font-medium transition-all duration-300 transform hover:translate-x-1 ${
                    isActive(item.path)
                      ? 'text-[#00A859] font-bold'
                      : 'text-[#1E1E1E] hover:text-[#00A859]'
                  }`}
                  onClick={toggleMenu}
                >
                  {item.label}
                </Link>
              ))}
              <a
              href="https://wa.me/221784667455?text=Bonjour,%20je%20souhaite%20demander%20un%20devis"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1D4E89] text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2 transform transition-all duration-300 hover:scale-110 hover:bg-[#006241] hover:shadow-lg"
            >
              <Phone size={18} />
              Demandez un devis
            </a>
            </nav>
          </div>
        )}
      </div>
    </header>

  );
};

export default Header;