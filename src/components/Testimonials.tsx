import React from 'react';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Amina Konaté',
      role: 'CEO, TechStart Mali',
      location: 'Bamako, Mali',
      image: 'https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=200',
      rating: 5,
      text: 'InnovAfrique a transformé notre approche du marketing digital. Les formations sont adaptées à notre contexte africain et très pratiques.'
    },
    {
      id: 2,
      name: 'Kwame Asante',
      role: 'Entrepreneur Digital',
      location: 'Accra, Ghana',
      image: 'https://images.pexels.com/photos/3785104/pexels-photo-3785104.jpeg?auto=compress&cs=tinysrgb&w=200',
      rating: 5,
      text: 'Les ressources fintech d\'InnovAfrique m\'ont aidé à comprendre le marché et à développer ma startup. Du contenu de qualité exceptionnelle.'
    },
    {
      id: 3,
      name: 'Fatou Diallo',
      role: 'Consultante en Innovation',
      location: 'Dakar, Sénégal',
      image: 'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=200',
      rating: 5,
      text: 'Une plateforme unique qui valorise l\'expertise africaine. J\'ai trouvé des templates et guides introuvables ailleurs.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Ce que disent nos
            <span className="block bg-gradient-to-r from-blue-700 to-amber-600 bg-clip-text text-transparent">
              Clients Satisfaits
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Des entrepreneurs africains partagent leur expérience avec InnovAfrique
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="group bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-gray-100 hover:border-blue-200"
            >
              {/* Quote Icon */}
              <div className="flex justify-between items-start mb-6">
                <Quote className="w-8 h-8 text-blue-600 group-hover:text-amber-600 transition-colors" />
                <div className="flex space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-current" />
                  ))}
                </div>
              </div>

              {/* Testimonial Text */}
              <blockquote className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </blockquote>

              {/* Author Info */}
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-md"
                  />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/20 to-amber-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div>
                  <div className="font-bold text-gray-900 group-hover:text-blue-700 transition-colors">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                  <div className="text-sm text-amber-600 font-medium">{testimonial.location}</div>
                </div>
              </div>

              {/* Decorative Element */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-amber-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-2xl" />
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <p className="text-gray-500 mb-8 font-medium">Ils nous font confiance</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {['African Union', 'UNECA', 'AfDB', 'Smart Africa', 'TechCrunch Africa'].map((partner) => (
              <div key={partner} className="bg-gray-100 px-6 py-3 rounded-lg font-semibold text-gray-700">
                {partner}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}