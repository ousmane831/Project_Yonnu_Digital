import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, Clock, MessageCircle, Calendar, Users, Award } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();

  const phoneNumber = "+221784667455";
  const message = `
Bonjour ! Je souhaiterais discuter de mon projet digital avec Yonnu Digital.
Nom : ${formData.name}
Email : ${formData.email}
Entreprise : ${formData.company}
Téléphone : ${formData.phone}
Service : ${formData.service}
Message : ${formData.message}
  `;

  const whatsappURL = `https://wa.me/${phoneNumber.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
  window.open(whatsappURL, "_blank");

  // Réinitialiser le formulaire
  setFormData({ 
    name: '', 
    email: '', 
    company: '', 
    phone: '', 
    service: '', 
    message: '' 
  });
};


  const services = [
    'Création de site web',
    'Développement logiciel',
    'Marketing digital',
    'Analyse de données',
    'Gestion réseaux sociaux',
    'Infographie',
    'Autre'
  ];
  

  const contactMethods = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Téléphone",
      info: "+221 78 466 74 55",
      description: "Lun-Ven : 9h-18h",
      action: "Appeler maintenant"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      info: "yonnudigital@gmail.com",
      description: "Réponse sous 24h",
      action: "Envoyer un email"
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "WhatsApp",
      info: "+221 78 466 74 55",
      description: "Réponse immédiate",
      action: "Chatter maintenant"
    }
  ];

  const stats = [
    { icon: <Award className="w-8 h-8" />, number: "24h", label: "Délai de réponse" },
    { icon: <Users className="w-8 h-8" />, number: "98%", label: "Clients satisfaits" },
    { icon: <Calendar className="w-8 h-8" />, number: "15min", label: "Appel découverte gratuit" }
  ];

  const faqs = [
    {
      question: "Combien de temps prend un projet web ?",
      answer: "Un site vitrine prend généralement 2-4 semaines, un e-commerce 4-8 semaines selon la complexité."
    },
    {
      question: "Proposez-vous la maintenance ?",
      answer: "Oui, nous proposons des contrats de maintenance incluant mises à jour, sauvegardes et support technique."
    },
    {
      question: "Travaillez-vous avec des petites entreprises ?",
      answer: "Absolument ! Nous sommes spécialisés dans l'accompagnement des PME et proposons des solutions adaptées à tous les budgets."
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1D4E89] to-[#006241] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Contactez-Nous
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Prêt à démarrer votre projet digital ? Notre équipe d'experts 
              vous accompagne de A à Z pour concrétiser vos ambitions.
            </p>
            
            {/* Stats rapides */}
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

      {/* Contact Methods */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
          {contactMethods.map((method, index) => (
              <div
                key={index}
                className="text-center p-6 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-[#1D4E89] text-white rounded-lg">
                    {method.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-[#1D4E89] mb-2">{method.title}</h3>
                <div className="text-lg font-medium text-gray-800 mb-1">{method.info}</div>
                <div className="text-sm text-gray-600 mb-4">{method.description}</div>
                <button
                  className="text-[#00A859] font-medium hover:text-[#006241] transition-colors duration-300"
                  onClick={() => {
                    const info = method.info.replace(/\s+/g, '');
                    if (method.title === "Téléphone") {
                      const telURL = `tel:${info}`;
                      // Vérifie si tel est supporté
                      if (/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)) {
                        window.location.href = telURL;
                      } else {
                        alert(`Veuillez appeler ce numéro : ${info}`);
                      }
                    } else if (method.title === "Email") {
                      const mailURL = `mailto:${method.info}`;
                      // Essaye d'ouvrir le mailto
                      try {
                        window.location.href = mailURL;
                      } catch {
                        alert(`Veuillez envoyer un email à : ${method.info}`);
                      }
                    } else if (method.title === "WhatsApp") {
                      const phone = info.replace(/\D/g, '');
                      window.open(`https://wa.me/${phone}?text=${encodeURIComponent("Bonjour ! Je souhaiterais discuter de mon projet digital avec Yonnu Digital.")}`, '_blank');
                    }
                  }}
                >
                  {method.action} →
                </button>
              </div>
            ))}


          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Formulaire de contact */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h2 className="text-3xl font-bold text-[#1D4E89] mb-6">
                Parlez-nous de votre projet
              </h2>
              <p className="text-gray-600 mb-8">
                Remplissez ce formulaire détaillé pour que nous puissions mieux 
                comprendre vos besoins et vous proposer la solution idéale.
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Nom complet *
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
                      Email *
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
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                      Entreprise
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00A859] focus:border-transparent transition-all duration-300"
                      placeholder="Nom de votre entreprise"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00A859] focus:border-transparent transition-all duration-300"
                      placeholder="+221 7X XXX XX XX"
                    />
                  </div>
                </div>

                <div  className="grid md:grid-cols-1 gap-4 w-full">
                  <div className="w-full">
                    <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2 w-100">
                      Service souhaité *
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00A859] focus:border-transparent transition-all duration-300"
                    >
                      <option value="">Sélectionnez un service</option>
                      {services.map((service, index) => (
                        <option key={index} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>
                  
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Décrivez votre projet *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00A859] focus:border-transparent transition-all duration-300"
                    placeholder="Décrivez vos besoins, objectifs, contraintes, délais souhaités..."
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-[#1D4E89] text-white px-8 py-4 rounded-lg hover:bg-[#006241] transition-all duration-300 flex items-center justify-center gap-2 font-medium text-lg transform hover:scale-105"
                >
                  <Send size={20} />
                  Envoyer ma demande
                </button>
                
                <p className="text-sm text-gray-500 text-center">
                  * Champs obligatoires. Nous vous répondrons sous 24h.
                </p>
              </form>
            </div>

            {/* Informations et FAQ */}
            <div className="space-y-8">
              {/* Informations de contact */}
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <h3 className="text-2xl font-bold text-[#1D4E89] mb-6">
                  Nos coordonnées
                </h3>
                
                <div className="space-y-6">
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
                    <div className="p-3 bg-[#00A859] text-white rounded-lg">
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
              </div>

              {/* FAQ */}
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <h3 className="text-2xl font-bold text-[#1D4E89] mb-6">
                  Questions Fréquentes
                </h3>
                
                <div className="space-y-6">
                  {faqs.map((faq, index) => (
                    <div key={index}>
                      <h4 className="font-bold text-[#1D4E89] mb-2">
                        {faq.question}
                      </h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Carte */}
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
    </div>
  );
};

export default Contact;