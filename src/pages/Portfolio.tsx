import React, { useState } from 'react';
import { ExternalLink, Filter, Calendar, Users, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import KhIqmatouImage from '../assets/shifa.jpg';
import SmkImage from '../assets/smk.jpg';
import PriveeImage from '../assets/privee.jpg';
import WellyImage from '../assets/welly.jpg';

const Portfolio: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: "Site web Cabinet Médical",
      category: "website",
      image: KhIqmatouImage,
      description: "Site web complet avec système de prise de rendez-vous en ligne",
      client: "Cabinet Dr. Ndao",
      date: "2025",
      technologies: ["React", "Tailwind CSS"],
      results: "+100% prise de rendez-vous en ligne"
    },
    {
      id: 2,
      title: "Plateforme de gestion de paiements",
      category: "software",
      image: PriveeImage,
      description: "Logiciel de gestion des paiements mensuel et annuel pour les ecoles privées",
      client: "Yaye Bineta",
      date: "2025",
      technologies:  ["React", "Django", "PostgreSQL"],
      results: "-30% de temps de gestion"
    },
    // {
    //   id: 3,
    //   title: "Identité Visuelle Startup Tech",
    //   category: "design",
    //   image: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=600",
    //   description: "Logo, charte graphique complète et supports de communication",
    //   client: "TechStart Innovation",
    //   date: "2023",
    //   technologies: ["Adobe Creative Suite", "Figma", "Branding"],
    //   results: "+200% de reconnaissance de marque"
    // },
    {
      id: 4,
      title: "Site E-commerce du Boutique Smk",
      category: "website",
      image: SmkImage,
      description: "Site e-commerce complet avec intégration d'api whatshapp et gestion des stocks",
      client: "Sokhna Mai Kabir",
      date: "2025",
      technologies: ["React", "Django", "PostgreSQL"],
      results: "+80% de nouveaux ventes en ligne"
    },
    
    {
      id: 6,
      title: "Campagne Marketing Digital",
      category: "marketing",
      image: "https://images.pexels.com/photos/267389/pexels-photo-267389.jpeg?auto=compress&cs=tinysrgb&w=600",
      description: "Stratégie complète SEO/SEA avec création de contenu et gestion réseaux sociaux",
      client: "Fatima Collection",
      date: "2025",
      technologies: ["Google Ads", "Facebook Ads", "Analytics", "Content Marketing"],
      results: "+300% de leads qualifiés"
    },
    
    {
      id: 9,
      title: "Branding Complet Restaurant",
      category: "design",
      image: WellyImage,
      description: "Identité visuelle complète : logo, Affiches et supports de communication",
      client: "Welly Restaurant",
      date: "2025",
      technologies: ["Illustrator", "Photoshop"],
      results: "+50% de fréquentation"
    }
  ];

  const filters = [
    { key: 'all', label: 'Tous les projets', count: projects.length },
    { key: 'website', label: 'Sites web', count: projects.filter(p => p.category === 'website').length },
    { key: 'software', label: 'Logiciels', count: projects.filter(p => p.category === 'software').length },
    { key: 'design', label: 'Design', count: projects.filter(p => p.category === 'design').length },
    { key: 'marketing', label: 'Marketing', count: projects.filter(p => p.category === 'marketing').length }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const stats = [
    { icon: <Award className="w-8 h-8" />, number: "5+", label: "Projets réalisés" },
    { icon: <Users className="w-8 h-8" />, number: "5+", label: "Clients satisfaits" },
    { icon: <Calendar className="w-8 h-8" />, number: "3", label: "Mois d'expérience" }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1D4E89] to-[#006241] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Notre Portfolio
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Découvrez nos réalisations et laissez-vous inspirer par la diversité 
              de nos projets et les résultats obtenus pour nos clients.
            </p>
            
            {/* Stats */}
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-4 text-[#00A859]">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold mb-2">{stat.number}</div>
                  <div className="opacity-90">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Filtres */}
      <section className="py-12 bg-white sticky top-20 z-30 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                  activeFilter === filter.key
                    ? 'bg-[#1D4E89] text-white shadow-lg'
                    : 'bg-gray-100 text-[#1D4E89] hover:bg-[#1D4E89] hover:text-white'
                }`}
              >
                <Filter className="w-4 h-4" />
                {filter.label}
                <span className="bg-white/20 px-2 py-1 rounded-full text-xs">
                  {filter.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grille des projets */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                  <div className="absolute top-4 right-4">
                    <span className="bg-[#00A859] text-white px-3 py-1 rounded-full text-sm font-medium">
                      {project.date}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#1D4E89] mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {project.description}
                  </p>
                  
                  <div className="mb-4">
                    <div className="text-sm text-gray-500 mb-1">Client:</div>
                    <div className="font-medium text-[#1D4E89]">{project.client}</div>
                  </div>
                  
                  <div className="mb-4">
                    <div className="text-sm text-gray-500 mb-2">Technologies:</div>
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.map((tech, idx) => (
                        <span key={idx} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="border-t pt-4">
                    <div className="text-sm text-gray-500 mb-1">Résultat:</div>
                    <div className="font-bold text-[#00A859]">{project.results}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#1D4E89] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Votre projet sera le prochain ?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Rejoignez nos clients satisfaits et donnez vie à vos ambitions digitales 
            avec des solutions sur mesure et performantes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-[#00A859] text-white px-8 py-4 rounded-lg hover:bg-[#006241] transition-all duration-300 font-medium text-lg transform hover:scale-105 inline-flex items-center gap-2 justify-center"
            >
              Démarrer mon projet
              <ExternalLink size={20} />
            </Link>
            <Link
              to="/services"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-[#1D4E89] transition-all duration-300 font-medium text-lg transform hover:scale-105 inline-block"
            >
              Découvrir nos services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;