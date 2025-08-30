import React from 'react';
import { 
  Book, 
  GraduationCap, 
  Download, 
  Headphones, 
  Layout, 
  Video,
  ArrowRight
} from 'lucide-react';

// Gardons les détails UI (icônes, descriptions) côté front
const categoryDetails = {
  ebooks: { icon: Book, description: "Livres numériques sur l'entrepreneuriat et l'innovation africaine" },
  formations: { icon: GraduationCap, description: "Cours en ligne pour développer vos compétences digitales" },
  ressources: { icon: Download, description: "Templates, guides et outils téléchargeables" },
  audio: { icon: Headphones, description: "Podcasts et formations audio exclusives" },
  templates: { icon: Layout, description: "Modèles professionnels pour vos projets" },
  webinaires: { icon: Video, description: "Conférences en ligne avec experts africains" }
};

// Type pour les catégories récupérées
type ApiCategory = {
  id: string;
  name: string;
};

export default function ProductCategories() {
  const [categories, setCategories] = React.useState<ApiCategory[]>([]);

  React.useEffect(() => {
    fetch('http://localhost/innovafrique-backend/api/categories.php')
      .then(response => response.json())
      .then(data => setCategories(data))
      .catch(error => console.error("Erreur de chargement des catégories:", error));
  }, []);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Explorez nos
            <span className="block bg-gradient-to-r from-blue-700 to-amber-600 bg-clip-text text-transparent">
              Catégories de Produits
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Des solutions digitales innovantes créées par et pour l'écosystème entrepreneurial africain
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => {
            const details = categoryDetails[category.id as keyof typeof categoryDetails];
            if (!details) return null;
            const IconComponent = details.icon;

            return (
              <div
                key={category.id}
                className="group relative bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl border border-gray-100 hover:border-blue-200 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl cursor-pointer"
              >
                {/* ... (le reste du JSX reste identique) ... */}
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center mb-6 group-hover:from-blue-700 group-hover:to-amber-600 transition-all duration-500 shadow-lg">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-700 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {details.description}
                  </p>
                  <div className="flex items-center text-blue-600 font-semibold group-hover:text-amber-600 transition-colors">
                    <span>Explorer</span>
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
                <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-blue-200/20 to-amber-200/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}