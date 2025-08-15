import React from 'react';
import { Globe, Code, BarChart3, Megaphone, Share2, Palette, ArrowRight, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  const services = [
    {
      icon: <Globe className="w-12 h-12" />,
      title: "Création de sites web",
      description: "Sites vitrine, e-commerce, applications web responsives et optimisées pour le référencement naturel.",
      features: ["Design responsive", "Optimisation SEO", "Performance optimisée", "Sécurité renforcée"],
      // price: "À partir de 1 500€"
    },
    {
      icon: <Code className="w-12 h-12" />,
      title: "Développement de logiciels",
      description: "Solutions sur mesure, applications métier, systèmes de gestion et outils d'automatisation.",
      features: ["Architecture moderne", "Interface intuitive", "Intégrations API", "Maintenance incluse"],
      // price: "Sur devis"
    },
    {
      icon: <BarChart3 className="w-12 h-12" />,
      title: "Analyse de données",
      description: "Tableaux de bord, reporting automatisé, business intelligence et aide à la décision.",
      features: ["Dashboards interactifs", "Rapports automatisés", "Visualisations avancées", "Insights métier"],
      // price: "À partir de 800€"
    },
    {
      icon: <Megaphone className="w-12 h-12" />,
      title: "Marketing digital",
      description: "SEO/SEA, campagnes publicitaires, email marketing et stratégies d'acquisition client.",
      features: ["Stratégie personnalisée", "Campagnes optimisées", "Suivi ROI", "Reporting détaillé"],
      // price: "À partir de 500€/mois"
    },
    {
      icon: <Share2 className="w-12 h-12" />,
      title: "Gestion réseaux sociaux",
      description: "Community management, création de contenu, stratégie social media et engagement communauté.",
      features: ["Contenu créatif", "Planning éditorial", "Engagement communauté", "Analytics détaillées"],
      // price: "À partir de 400€/mois"
    },
    {
      icon: <Palette className="w-12 h-12" />,
      title: "Infographie",
      description: "Identité visuelle, logos, supports de communication, design graphique et création artistique.",
      features: ["Identité visuelle", "Supports print/web", "Illustrations custom", "Charte graphique"],
      // price: "À partir de 300€"
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Analyse & Audit",
      description: "Nous analysons vos besoins et votre situation actuelle pour définir la meilleure stratégie."
    },
    {
      step: "02",
      title: "Stratégie & Conception",
      description: "Élaboration d'une stratégie sur mesure et conception des solutions adaptées à vos objectifs."
    },
    {
      step: "03",
      title: "Développement & Création",
      description: "Mise en œuvre des solutions avec un suivi régulier et des points d'étape fréquents."
    },
    {
      step: "04",
      title: "Lancement & Suivi",
      description: "Déploiement des solutions et accompagnement continu pour optimiser les performances."
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1D4E89] to-[#006241] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Nos Services Experts
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Une gamme complète de solutions digitales pour accompagner 
              votre croissance et optimiser votre présence en ligne.
            </p>
            <Link
              to="/contact"
              className="bg-white text-[#1D4E89] px-8 py-4 rounded-lg hover:bg-gray-100 transition-all duration-300 font-medium text-lg transform hover:scale-105 inline-flex items-center gap-2"
            >
              Demander un devis gratuit
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-gray-50 p-8 rounded-2xl hover:bg-white hover:shadow-2xl transition-all duration-300 group cursor-pointer transform hover:scale-105"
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

                <div className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#00A859]" />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* <div className="text-center border-t pt-4">
                  <div className="text-lg font-bold text-[#1D4E89] mb-2">
                    {service.price}
                  </div>
                  <button className="text-[#00A859] font-medium hover:text-[#006241] transition-colors duration-300">
                    En savoir plus →
                  </button>
                </div> */}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-[#1D4E89] mb-6">Notre Processus de Travail</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Une méthodologie éprouvée pour garantir le succès de vos projets digitaux.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {processSteps.map((step, index) => (
              <div key={index} className="p-6 border rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
                <div className="w-16 h-16 bg-[#1D4E89] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold text-[#1D4E89] mb-4">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#1D4E89] text-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6">Prêt à démarrer votre projet ?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Contactez-nous dès aujourd'hui pour discuter de vos besoins et obtenir un devis personnalisé gratuit.
          </p>
          <Link
            to="/contact"
            className="bg-[#00A859] text-white px-8 py-4 rounded-lg hover:bg-[#006241] transition-all duration-300 font-medium text-lg inline-flex items-center gap-2 transform hover:scale-105"
          >
            Demander un devis
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;