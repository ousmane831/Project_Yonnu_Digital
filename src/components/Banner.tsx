import React, { useState, useEffect } from 'react';
import { X, Star, Zap, Shield, Award } from 'lucide-react';

const Banner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [currentMessage, setCurrentMessage] = useState(0);

  const messages = [
    {
      icon: <Star className="w-5 h-5" />,
      text: "🎉 Offre spéciale : -20% sur votre premier projet digital !",
      cta: "Profiter maintenant"
    },
    {
      icon: <Zap className="w-5 h-5" />,
      text: "⚡ Nouveau : Audit gratuit de votre présence digitale",
      cta: "Demander l'audit"
    },
    {
      icon: <Shield className="w-5 h-5" />,
      text: "🛡️ Garantie satisfaction 100% - Votre succès, notre engagement",
      cta: "En savoir plus"
    },
    {
      icon: <Award className="w-5 h-5" />,
      text: "🏆 +50 projets réalisés avec succès - Rejoignez nos clients satisfaits",
      cta: "Voir portfolio"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % messages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [messages.length]);

  if (!isVisible) return null;

  return (
    <div className="bg-gradient-to-r from-[#1D4E89] via-[#006241] to-[#00A859] text-white py-3 relative overflow-hidden">
      {/* Animation de fond */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white to-transparent transform -skew-x-12 animate-pulse"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 flex-1">
            <div className="flex items-center space-x-2 text-yellow-300">
              {messages[currentMessage].icon}
            </div>
            
            <div className="flex-1">
              <p className="text-sm md:text-base font-medium text-center md:text-left animate-fade-in">
                {messages[currentMessage].text}
              </p>
            </div>
            
            <button className="hidden md:block bg-white text-[#1D4E89] px-4 py-2 rounded-lg text-sm font-bold hover:bg-yellow-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
              {messages[currentMessage].cta}
            </button>
          </div>
          
          <button
            onClick={() => setIsVisible(false)}
            className="ml-4 p-1 hover:bg-white/20 rounded-full transition-colors duration-300"
            aria-label="Fermer la bannière"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        
        {/* Indicateurs de progression */}
        <div className="flex justify-center mt-2 space-x-1">
          {messages.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-1 rounded-full transition-all duration-300 ${
                index === currentMessage ? 'bg-yellow-300' : 'bg-white/30'
              }`}
            />
          ))}
        </div>
      </div>
      
      {/* Mobile CTA */}
      <div className="md:hidden mt-2 text-center">
        <button className="bg-white text-[#1D4E89] px-6 py-2 rounded-lg text-sm font-bold hover:bg-yellow-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
          {messages[currentMessage].cta}
        </button>
      </div>
    </div>
  );
};

export default Banner;