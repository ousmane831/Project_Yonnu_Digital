import React from 'react';
import { Globe, Code, BarChart3, Megaphone, Share2, Palette } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: <Globe className="w-12 h-12" />,
      title: "Création de sites web",
      description: "Sites vitrine, e-commerce, applications web responsives et optimisées pour le référencement naturel."
    },
    {
      icon: <Code className="w-12 h-12" />,
      title: "Développement de logiciels",
      description: "Solutions sur mesure, applications métier, systèmes de gestion et outils d'automatisation."
    },
    {
      icon: <BarChart3 className="w-12 h-12" />,
      title: "Analyse de données",
      description: "Tableaux de bord, reporting automatisé, business intelligence et aide à la décision."
    },
    {
      icon: <Megaphone className="w-12 h-12" />,
      title: "Marketing digital",
      description: "SEO/SEA, campagnes publicitaires, email marketing et stratégies d'acquisition client."
    },
    {
      icon: <Share2 className="w-12 h-12" />,
      title: "Gestion réseaux sociaux",
      description: "Community management, création de contenu, stratégie social media et engagement communauté."
    },
    {
      icon: <Palette className="w-12 h-12" />,
      title: "Infographie",
      description: "Identité visuelle, logos, supports de communication, design graphique et création artistique."
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#1D4E89] mb-6">
            Nos services experts
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Une gamme complète de solutions digitales pour accompagner 
            votre croissance et optimiser votre présence en ligne.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer transform hover:scale-105"
            >
              <div className="flex justify-center mb-6">
                <div className="p-4 bg-[#1D4E89] text-white rounded-2xl group-hover:bg-[#00A859] transition-colors duration-300">
                  {service.icon}
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-[#1D4E89] mb-4 text-center">
                {service.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed text-center mb-6">
                {service.description}
              </p>
              
              <div className="text-center">
                <button className="text-[#00A859] font-medium hover:text-[#006241] transition-colors duration-300">
                  En savoir plus →
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-[#1D4E89] text-white px-8 py-4 rounded-lg hover:bg-[#006241] transition-all duration-300 font-medium text-lg transform hover:scale-105">
            Demander un devis personnalisé
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;