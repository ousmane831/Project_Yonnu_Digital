import React from 'react';
import { Target, Users, Award, Clock, Heart, Zap, Shield, Lightbulb, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  const values = [
    {
      icon: <Heart className="w-8 h-8 text-[#00A859]" />,
      title: "Passion",
      description: "Nous sommes passionnés par le digital et mettons cette énergie au service de vos projets."
    },
    {
      icon: <Zap className="w-8 h-8 text-[#00A859]" />,
      title: "Innovation",
      description: "Nous restons à la pointe des technologies pour vous offrir les solutions les plus modernes."
    },
    {
      icon: <Shield className="w-8 h-8 text-[#00A859]" />,
      title: "Fiabilité",
      description: "Nos solutions sont robustes, sécurisées et conçues pour durer dans le temps."
    },
    {
      icon: <Users className="w-8 h-8 text-[#00A859]" />,
      title: "Proximité",
      description: "Un accompagnement personnalisé et une relation de confiance avec chaque client."
    }
  ];

  const team = [
    {
      name: "Alexandre Martin",
      role: "Fondateur & Directeur Technique",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Expert en développement web avec 8 ans d'expérience dans la transformation digitale des PME."
    },
    {
      name: "Sophie Dubois",
      role: "Directrice Marketing Digital",
      image: "https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Spécialiste en stratégies digitales et growth hacking, passionnée par l'acquisition client."
    },
    {
      name: "Thomas Laurent",
      role: "Lead Developer",
      image: "https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Développeur full-stack expert en technologies modernes et architectures scalables."
    },
    {
      name: "Marie Rousseau",
      role: "Designer UX/UI",
      image: "https://images.pexels.com/photos/3756681/pexels-photo-3756681.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Créatrice d'expériences utilisateur exceptionnelles et d'interfaces intuitives."
    }
  ];

  const stats = [
    { icon: <Award className="w-8 h-8" />, number: "50+", label: "Projets réalisés", color: "text-[#00A859]" },
    { icon: <Users className="w-8 h-8" />, number: "30+", label: "Clients satisfaits", color: "text-[#1D4E89]" },
    { icon: <Clock className="w-8 h-8" />, number: "5", label: "Années d'expérience", color: "text-[#006241]" },
    { icon: <Target className="w-8 h-8" />, number: "98%", label: "Taux de satisfaction", color: "text-[#00A859]" }
  ];

  const milestones = [
    {
      year: "2019",
      title: "Création de Yonnu Digital",
      description: "Lancement de l'entreprise avec une vision claire : démocratiser le digital pour les PME."
    },
    {
      year: "2020",
      title: "Premiers grands succès",
      description: "Réalisation de 15 projets majeurs et constitution d'une équipe d'experts."
    },
    {
      year: "2022",
      title: "Expansion des services",
      description: "Ajout du marketing digital et de l'analyse de données à notre offre."
    },
    {
      year: "2024",
      title: "50+ projets réalisés",
      description: "Franchissement du cap des 50 projets avec un taux de satisfaction de 98%."
    }
  ];

  const advantages = [
    "Équipe d'experts passionnés et expérimentés",
    "Accompagnement personnalisé de A à Z",
    "Solutions sur mesure adaptées à vos besoins",
    "Technologies modernes et performantes",
    "Support technique et maintenance inclus",
    "Tarifs transparents et compétitifs",
    "Délais respectés et qualité garantie",
    "Formation et transfert de compétences"
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1D4E89] to-[#006241] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              À Propos de Nous
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Découvrez l'histoire, les valeurs et l'équipe qui font de Yonnu Digital 
              votre partenaire de confiance pour la transformation digitale.
            </p>
          </div>
        </div>
      </section>

      {/* Notre Histoire */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[#1D4E89] mb-6">
                Notre Histoire
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Fondée en 2019, Yonnu Digital est née d'une conviction forte : 
                toutes les entreprises, quelle que soit leur taille, méritent d'avoir 
                accès aux meilleures solutions digitales pour prospérer.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Depuis nos débuts, nous avons accompagné plus de 30 entreprises 
                dans leur transformation numérique, en mettant toujours l'humain 
                au cœur de nos préoccupations.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-gray-50 rounded-xl">
                    <div className={`flex justify-center mb-2 ${stat.color}`}>
                      {stat.icon}
                    </div>
                    <div className="text-2xl font-bold text-[#1D4E89] mb-1">
                      {stat.number}
                    </div>
                    <div className="text-sm text-gray-600">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Équipe Yonnu Digital" 
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-[#00A859] text-white p-6 rounded-xl shadow-xl">
                <div className="text-2xl font-bold">5 ans</div>
                <div className="text-sm opacity-90">d'expertise</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nos Valeurs */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#1D4E89] mb-6">
              Nos Valeurs
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Les principes qui guident notre action et définissent notre approche 
              unique de la transformation digitale.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="text-center p-8 bg-white rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex justify-center mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-[#1D4E89] mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#1D4E89] mb-6">
              Notre Parcours
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Les étapes clés qui ont marqué l'évolution de Yonnu Digital 
              et notre croissance continue.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-[#1D4E89]"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                      <div className="text-2xl font-bold text-[#00A859] mb-2">
                        {milestone.year}
                      </div>
                      <h3 className="text-xl font-bold text-[#1D4E89] mb-3">
                        {milestone.title}
                      </h3>
                      <p className="text-gray-600">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                  
                  <div className="w-4 h-4 bg-[#00A859] rounded-full border-4 border-white shadow-lg z-10"></div>
                  
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Notre Équipe */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#1D4E89] mb-6">
              Notre Équipe
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Rencontrez les experts passionnés qui donnent vie à vos projets digitaux 
              avec créativité et expertise technique.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#1D4E89] mb-2">
                    {member.name}
                  </h3>
                  <div className="text-[#00A859] font-medium mb-3">
                    {member.role}
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {member.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pourquoi nous choisir */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[#1D4E89] mb-6">
                Pourquoi Choisir Yonnu Digital ?
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Notre approche unique combine expertise technique, créativité 
                et accompagnement personnalisé pour garantir le succès de vos projets.
              </p>
              
              <div className="space-y-4">
                {advantages.map((advantage, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#00A859] flex-shrink-0" />
                    <span className="text-gray-700">{advantage}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-[#1D4E89] to-[#006241] rounded-2xl p-8 text-white">
                <Lightbulb className="w-16 h-16 text-[#00A859] mb-6" />
                <h3 className="text-2xl font-bold mb-4">
                  Notre Mission
                </h3>
                <p className="text-white/90 leading-relaxed mb-6">
                  Démocratiser l'accès aux technologies digitales pour permettre 
                  à chaque entreprise de prospérer dans l'économie numérique.
                </p>
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-3xl font-bold text-[#00A859] mb-1">98%</div>
                  <div className="text-sm opacity-90">Taux de satisfaction client</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#1D4E89] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Prêt à Nous Rejoindre ?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Faites confiance à notre expertise pour transformer vos défis digitaux 
            en opportunités de croissance exceptionnelles.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-[#00A859] text-white px-8 py-4 rounded-lg hover:bg-[#006241] transition-all duration-300 font-medium text-lg transform hover:scale-105 inline-flex items-center gap-2 justify-center"
            >
              Commencer mon projet
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/portfolio"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-[#1D4E89] transition-all duration-300 font-medium text-lg transform hover:scale-105 inline-block"
            >
              Voir nos réalisations
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;