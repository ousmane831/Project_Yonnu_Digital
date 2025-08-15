import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logique d'envoi du formulaire
    console.log('Form submitted:', formData);
    alert('Message envoyé ! Nous vous recontacterons rapidement.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#1D4E89] mb-6">
            Contactez-nous
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Prêt à démarrer votre projet digital ? Notre équipe d'experts 
            vous accompagne de A à Z pour concrétiser vos ambitions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Formulaire de contact */}
          <div className="bg-gray-50 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-[#1D4E89] mb-6">
              Envoyez-nous un message
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Nom complet
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00A859] focus:border-transparent transition-all duration-300"
                  placeholder="Votre nom et prénom"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00A859] focus:border-transparent transition-all duration-300"
                  placeholder="votre@email.com"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00A859] focus:border-transparent transition-all duration-300"
                  placeholder="Décrivez votre projet..."
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="w-full bg-[#1D4E89] text-white px-8 py-4 rounded-lg hover:bg-[#006241] transition-all duration-300 flex items-center justify-center gap-2 font-medium text-lg transform hover:scale-105"
              >
                <Send size={20} />
                Envoyer le message
              </button>
            </form>
          </div>

          {/* Informations de contact */}
          <div>
            <h3 className="text-2xl font-bold text-[#1D4E89] mb-6">
              Nos coordonnées
            </h3>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#1D4E89] text-white rounded-lg">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-[#1D4E89] mb-1">Adresse</h4>
                  <p className="text-gray-600">
                    Parcelle Assainie<br />
                    Rufisque, Sénégal
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#00A859] text-white rounded-lg">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-[#1D4E89] mb-1">Téléphone</h4>
                  <p className="text-gray-600">+221 78 466 74 55</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#006241] text-white rounded-lg">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-[#1D4E89] mb-1">Email</h4>
                  <p className="text-gray-600">yonnudigital@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#1D4E89] text-white rounded-lg">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-[#1D4E89] mb-1">Horaires</h4>
                  <p className="text-gray-600">
                    Lun - Ven : 9h00 - 18h00<br />
                    Sam : 9h00 - 12h00
                  </p>
                </div>
              </div>
            </div>

            {/* Carte (placeholder) */}
            <div className="bg-gray-200 h-64 rounded-2xl flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 font-medium">Carte Google Maps</p>
                <p className="text-sm text-gray-400">Rufisque, Sénégal</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;