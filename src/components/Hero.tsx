import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="accueil" className="bg-gradient-to-br from-gray-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Contenu texte */}
          <div>
            <h1 className="text-4xl lg:text-6xl font-bold text-[#1D4E89] mb-6 leading-tight">
              Votre chemin vers le
              <span className="text-[#006241] block">succès numérique</span>
            </h1>
            
            <p className="text-xl text-[#1E1E1E] mb-8 leading-relaxed">
              Transformez votre entreprise avec nos solutions digitales sur mesure. 
              De la création de sites web au marketing digital, nous accompagnons 
              les PME dans leur révolution numérique.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-[#1D4E89] text-white px-8 py-4 rounded-lg hover:bg-[#006241] transition-all duration-300 flex items-center gap-2 justify-center font-medium text-lg transform hover:scale-105">
                <ArrowRight size={20} />
                Contactez-nous
              </button>
              
              <button className="bg-[#00A859] text-white px-8 py-4 rounded-lg hover:bg-[#006241] transition-all duration-300 flex items-center gap-2 justify-center font-medium text-lg transform hover:scale-105">
                <MessageCircle size={20} />
                WhatsApp
              </button>
            </div>
            
            {/* Statistiques rapides */}
            <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#1D4E89] mb-2">+10</div>
                <div className="text-sm text-gray-600">Projets réalisés</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#1D4E89] mb-2">+15</div>
                <div className="text-sm text-gray-600">Clients satisfaits</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#1D4E89] mb-2">5</div>
                <div className="text-sm text-gray-600">Années d'expérience</div>
              </div>
            </div>
          </div>
          
          {/* Image Hero */}
          <div className="relative">
            <div className="bg-gradient-to-br from-[#1D4E89] to-[#006241] rounded-2xl p-8 text-white">
              <div className="text-center">
                <div className="w-full h-64 bg-white/10 rounded-xl flex items-center justify-center mb-6">
                  <img 
                    src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600" 
                    alt="Transformation digitale" 
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
                <h3 className="text-2xl font-bold mb-4">Votre partenaire digital</h3>
                <p className="text-white/90">
                  Une approche personnalisée pour chaque projet, 
                  des solutions innovantes et un accompagnement sur mesure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;