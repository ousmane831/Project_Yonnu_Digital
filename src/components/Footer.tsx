import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram, ArrowUp } from 'lucide-react';
import logo from '../assets/logo1.png'; 

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { path: '/', label: 'Accueil' },
    { path: '/services', label: 'Services' },
    { path: '/portfolio', label: 'Portfolio' },
    { path: '/about', label: 'À propos' },
    { path: '/contact', label: 'Contact' }
  ];

  const services = [
    'Sites web',
    'Développement',
    'Marketing digital',
    'Analyse données',
    'Infographie'
  ];

  return (
    <footer className="bg-[#1E1E1E] text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo et description */}
          <div className="md:col-span-2">
            <Link to="/" className="inline-block">
              <img
              src={logo}
              alt="Yonnu Digital"
              className="w-20 h-30 mr-2 transition-transform duration-500 group-hover:scale-110"
              />
            </Link>
            <p className="text-lg text-[#00A859] mb-4 font-medium">
              "Votre chemin vers le succès numérique"
            </p>
            <p className="text-gray-400 leading-relaxed mb-6">
              Nous transformons les défis numériques en opportunités de croissance. 
              Avec plus de 3 mois d'expérience, nous accompagnons les PME 
              dans leur révolution digitale.
            </p>
            
            {/* Réseaux sociaux */}
            <div className="flex space-x-4">
              <a href="#" className="p-3 bg-[#1D4E89] hover:bg-[#00A859] rounded-lg transition-colors duration-300">
                <Facebook size={20} />
              </a>
              <a href="#" className="p-3 bg-[#1D4E89] hover:bg-[#00A859] rounded-lg transition-colors duration-300">
                <Twitter size={20} />
              </a>
              <a href="#" className="p-3 bg-[#1D4E89] hover:bg-[#00A859] rounded-lg transition-colors duration-300">
                <Linkedin size={20} />
              </a>
              <a href="#" className="p-3 bg-[#1D4E89] hover:bg-[#00A859] rounded-lg transition-colors duration-300">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Navigation rapide */}
          <div>
            <h4 className="text-xl font-bold mb-6">Navigation</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="text-gray-400 hover:text-[#00A859] transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xl font-bold mb-6">Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <span className="text-gray-400">{service}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Ligne de séparation */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 mb-4 md:mb-0">
              © 2025 Yonnu Digital. Tous droits réservés.
            </div>
            
            <div className="flex items-center space-x-6">
              <a href="#" className="text-gray-400 hover:text-[#00A859] transition-colors duration-300">
                Mentions légales
              </a>
              <a href="#" className="text-gray-400 hover:text-[#00A859] transition-colors duration-300">
                Politique de confidentialité
              </a>
              
              <button
                onClick={scrollToTop}
                className="p-2 bg-[#1D4E89] hover:bg-[#00A859] rounded-lg transition-colors duration-300"
                aria-label="Retour en haut"
              >
                <ArrowUp size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;