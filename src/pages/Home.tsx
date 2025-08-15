import React from 'react';
import { ArrowRight, MessageCircle, Target, Lightbulb, Shield, Star, Users, Trophy, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const features = [
    {
      icon: <Target className="w-12 h-12 text-[#00A859]" />,
      title: "Qui nous sommes",
      description: "Équipe passionnée d'experts en transformation digitale, nous accompagnons les PME dans leur évolution technologique avec des solutions sur mesure et innovantes."
    },
    {
      icon: <Lightbulb className="w-12 h-12 text-[#00A859]" />,
      title: "Ce que nous faisons",
      description: "Création de sites web, développement logiciel, marketing digital, analyse de données. Nous couvrons tous vos besoins numériques pour booster votre croissance."
    },
    {
      icon: <Shield className="w-12 h-12 text-[#00A859]" />,
      title: "Pourquoi nous choisir",
      description: "Proximité, réactivité et efficacité. Nos solutions personnalisées garantissent un ROI optimal et un accompagnement continu pour votre réussite digitale."
    }
  ];

  const testimonials = [
    {
      name: "Docteur Ndiaye",
      company: "Cabinet Médical",
      text: "Yonnu Digital a transformé notre présence en ligne. Leur site web nous a apporté 20% de clients supplémentaires en 2 mois.",
      rating: 5
    },
    {
      name: "Welly",
      company: "Restaurant Welly",
      text: "Service exceptionnel ! L'équipe nous a accompagnés avec professionnalisme. Nos réservations en ligne ont explosé.",
      rating: 5
    },
    {
      name: "Sofa prestige",
      company: "Boutique Élégance",
      text: "Leur expertise en e-commerce nous a permis de doubler nos ventes en ligne. Une équipe réactive et compétente.",
      rating: 5
    }
  ];

  const stats = [
    {
      icon: <Trophy className="w-8 h-8 text-[#00A859]" />,
      number: "+5",
      label: "Projets réalisés"
    },
    {
      icon: <Users className="w-8 h-8 text-[#00A859]" />,
      number: "+5",
      label: "Clients satisfaits"
    },
    {
      icon: <Clock className="w-8 h-8 text-[#00A859]" />,
      number: "3",
      label: "Mois d'expérience"
    }
  ];

  return (
    <div>
        {/* Section Hero */}
        <section className="relative overflow-hidden py-20">
        {/* Arrière-plan animé */}
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-gradient-to-r from-[#e6f4f1] via-[#f0f7ff] to-[#e6f4f1] animate-gradientMove"></div>
        </div>

        {/* Contenu */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-[#1D4E89] mb-6 leading-tight">
            Votre chemin vers le
            <span className="text-[#006241] block">succès numérique</span>
          </h1>
          
          <p className="text-xl text-[#1E1E1E] mb-8 leading-relaxed">
            Transformez votre entreprise avec nos solutions digitales sur mesure. 
            De la création de sites web au marketing digital, nous accompagnons 
            les PME dans leur révolution numérique.
          </p>
          
          {/* Boutons centrés */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-[#1D4E89] text-white px-8 py-4 rounded-lg hover:bg-[#006241] transition-all duration-300 flex items-center gap-2 justify-center font-medium text-lg transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <ArrowRight size={20} />
              Contactez-nous
            </Link>
            
            <button className="bg-[#00A859] text-white px-8 py-4 rounded-lg hover:bg-[#006241] transition-all duration-300 flex items-center gap-2 justify-center font-medium text-lg transform hover:scale-105 shadow-lg hover:shadow-xl">
              <a 
                href={`https://wa.me/221784667455?text=Bonjour ! Je souhaiterais discuter de mon projet digital avec Yonnu Digital.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2"
              >
                <MessageCircle size={20} />
                <span>WhatsApp</span>
              </a>
            </button>
          </div>
          
          {/* Statistiques centrées */}
          <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-gray-200 max-w-2xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-[#1D4E89] mb-2">{stat.number}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Section À propos */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#1D4E89] mb-6">
              Votre succès, notre mission
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez comment nous transformons les défis numériques 
              en opportunités de croissance pour votre entreprise.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="text-center p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex justify-center mb-6">
                  {feature.icon}
                </div>
                
                <h3 className="text-2xl font-bold text-[#1D4E89] mb-4">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/about"
              className="bg-[#00A859] text-white px-8 py-4 rounded-lg hover:bg-[#006241] transition-all duration-300 font-medium text-lg transform hover:scale-105 inline-block"
            >
              En savoir plus sur nous
            </Link>
          </div>
        </div>
      </section>

      {/* Section Témoignages */}
      <section className="py-20 bg-gray-50">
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

          {/* Témoignages */}
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl hover:shadow-xl transition-all duration-300"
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
            <Link
              to="/contact"
              className="bg-[#1D4E89] text-white px-8 py-4 rounded-lg hover:bg-[#006241] transition-all duration-300 font-medium text-lg transform hover:scale-105 inline-block"
            >
              Rejoignez nos clients satisfaits
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;