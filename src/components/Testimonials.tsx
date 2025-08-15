import React from 'react';
import { Star, Users, Trophy, Clock } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: "Marie Dubois",
      company: "Restaurant Le Gourmet",
      text: "Yonnu Digital a transformé notre présence en ligne. Leur site web nous a apporté 40% de clients supplémentaires en 6 mois.",
      rating: 5
    },
    {
      name: "Jean-Pierre Martin",
      company: "Garage Martin & Fils",
      text: "Service exceptionnel ! L'équipe nous a accompagnés avec professionnalisme. Nos réservations en ligne ont explosé.",
      rating: 5
    },
    {
      name: "Sophie Laurent",
      company: "Boutique Élégance",
      text: "Leur expertise en e-commerce nous a permis de doubler nos ventes en ligne. Une équipe réactive et compétente.",
      rating: 5
    }
  ];

  const stats = [
    {
      icon: <Trophy className="w-8 h-8 text-[#00A859]" />,
      number: "+10",
      label: "Projets réalisés"
    },
    {
      icon: <Users className="w-8 h-8 text-[#00A859]" />,
      number: "+15",
      label: "Clients satisfaits"
    },
    {
      icon: <Clock className="w-8 h-8 text-[#00A859]" />,
      number: "5",
      label: "Années d'expérience"
    }
  ];

  return (
    <section id="temoignages" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#1D4E89] mb-6">
            Ils nous font confiance
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez les témoignages de nos clients et les résultats 
            concrets que nous avons obtenus ensemble.
          </p>
        </div>

        {/* Statistiques */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-6">
              <div className="flex justify-center mb-4">
                {stat.icon}
              </div>
              <div className="text-4xl font-bold text-[#1D4E89] mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Témoignages */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-gray-50 p-8 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300"
            >
              <div className="flex justify-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <p className="text-gray-600 mb-6 italic leading-relaxed">
                "{testimonial.text}"
              </p>
              
              <div className="text-center border-t pt-4">
                <div className="font-bold text-[#1D4E89]">
                  {testimonial.name}
                </div>
                <div className="text-sm text-gray-500">
                  {testimonial.company}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-[#00A859] text-white px-8 py-4 rounded-lg hover:bg-[#006241] transition-all duration-300 font-medium text-lg transform hover:scale-105">
            Rejoignez nos clients satisfaits
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;