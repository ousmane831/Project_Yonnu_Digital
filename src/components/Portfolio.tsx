import React, { useState } from 'react';
import { ExternalLink, Filter } from 'lucide-react';

const Portfolio: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: "Site E-commerce Boutique Mode",
      category: "website",
      image: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=600",
      description: "Site e-commerce complet avec système de paiement intégré"
    },
    {
      id: 2,
      title: "Application de Gestion Restaurant",
      category: "software",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600",
      description: "Logiciel de gestion des commandes et stocks"
    },
    {
      id: 3,
      title: "Identité Visuelle Startup",
      category: "design",
      image: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=600",
      description: "Logo, charte graphique et supports de communication"
    },
    {
      id: 4,
      title: "Site Vitrine Cabinet Médical",
      category: "website",
      image: "https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=600",
      description: "Site professionnel avec prise de rendez-vous en ligne"
    },
    {
      id: 5,
      title: "CRM Entreprise BTP",
      category: "software",
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600",
      description: "Système de gestion clientèle sur mesure"
    },
    {
      id: 6,
      title: "Campagne Marketing Digital",
      category: "design",
      image: "https://images.pexels.com/photos/267389/pexels-photo-267389.jpeg?auto=compress&cs=tinysrgb&w=600",
      description: "Création visuelle pour campagne publicitaire"
    }
  ];

  const filters = [
    { key: 'all', label: 'Tous les projets' },
    { key: 'website', label: 'Sites web' },
    { key: 'software', label: 'Logiciels' },
    { key: 'design', label: 'Design' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#1D4E89] mb-6">
            Notre portfolio
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez quelques-unes de nos réalisations et laissez-vous 
            inspirer par la diversité de nos projets.
          </p>
        </div>

        {/* Filtres */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeFilter === filter.key
                  ? 'bg-[#1D4E89] text-white'
                  : 'bg-white text-[#1D4E89] hover:bg-[#1D4E89] hover:text-white'
              }`}
            >
              <Filter className="w-4 h-4 inline mr-2" />
              {filter.label}
            </button>
          ))}
        </div>

        {/* Grille des projets */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-[#1D4E89]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <ExternalLink className="w-12 h-12 text-white" />
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#1D4E89] mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-[#00A859] text-white px-8 py-4 rounded-lg hover:bg-[#006241] transition-all duration-300 font-medium text-lg transform hover:scale-105">
            Voir tous nos projets
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;