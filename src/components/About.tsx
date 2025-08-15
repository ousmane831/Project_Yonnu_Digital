import React from 'react';
import { Target, Lightbulb, Shield } from 'lucide-react';

const About: React.FC = () => {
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

  return (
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
      </div>
    </section>
  );
};

export default About;