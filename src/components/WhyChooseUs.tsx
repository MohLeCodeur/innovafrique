import React from 'react';
import { Shield, Globe, Zap, Award } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: Shield,
      title: 'Fiabilité Garantie',
      description: 'Tous nos produits sont créés par des experts africains reconnus et testés par notre communauté.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Globe,
      title: 'Accessibilité Universelle',
      description: 'Contenus optimisés pour tous les appareils et connexions, même dans les zones rurales.',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Zap,
      title: 'Innovation Continue',
      description: 'Technologies de pointe adaptées au contexte africain pour des solutions pragmatiques.',
      color: 'from-amber-500 to-amber-600'
    },
    {
      icon: Award,
      title: 'Excellence Certifiée',
      description: 'Produits primés et reconnus par les institutions panafricaines de développement digital.',
      color: 'from-purple-500 to-purple-600'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Pourquoi Choisir
            <span className="block bg-gradient-to-r from-blue-700 to-amber-600 bg-clip-text text-transparent">
              InnovAfrique ?
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Nous sommes la première marketplace africaine dédiée à l'excellence digitale
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group text-center transform hover:scale-105 transition-all duration-500"
            >
              {/* Icon Container */}
              <div className="relative mb-6">
                <div className={`w-20 h-20 bg-gradient-to-br ${reason.color} rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:shadow-2xl transition-all duration-500 group-hover:rotate-6`}>
                  <reason.icon className="w-10 h-10 text-white" />
                </div>
                {/* Glow Effect */}
                <div className={`absolute inset-0 w-20 h-20 bg-gradient-to-br ${reason.color} rounded-2xl mx-auto opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500`} />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-700 transition-colors">
                {reason.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {reason.description}
              </p>

              {/* Decorative Line */}
              <div className="mt-6 h-1 w-16 bg-gradient-to-r from-blue-500 to-amber-500 rounded-full mx-auto transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Prêt à transformer votre vision en réalité ?
            </h3>
            <p className="text-gray-600 mb-6">
              Rejoignez des milliers d'entrepreneurs africains qui font confiance à InnovAfrique
            </p>
            <button className="bg-gradient-to-r from-blue-600 to-amber-600 hover:from-blue-700 hover:to-amber-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
              Commencer maintenant
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}