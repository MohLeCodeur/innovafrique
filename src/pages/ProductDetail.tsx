import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Star, 
  ShoppingCart, 
  Heart, 
  Share2, 
  Download,
  Clock,
  Users,
  CheckCircle,
  ArrowLeft
} from 'lucide-react';
import { Product } from '../types/Product';

interface ProductDetailProps {
  addToCart: (productId: string) => void;
}

export default function ProductDetail({ addToCart }: ProductDetailProps) {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    if (!id) return;
    
    const fetchProduct = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`http://localhost/innovafrique-backend/api/products.php?id=${id}`);
        const data = await response.json();
        if (response.ok) {
          setProduct(data);
          // Fetch related products after getting the main product's category
          fetchRelatedProducts(data.category, data.id);
        } else {
          setProduct(null);
        }
      } catch (error) {
        console.error("Erreur de chargement du produit:", error);
        setProduct(null);
      } finally {
        setIsLoading(false);
      }
    };

    const fetchRelatedProducts = async (categoryId: string, currentProductId: string) => {
      try {
        const response = await fetch(`http://localhost/innovafrique-backend/api/products.php?category=${categoryId}`);
        const data = await response.json();
        if(response.ok) {
          // Filter out the current product and take the first 3
          setRelatedProducts(data.filter((p: Product) => p.id !== currentProductId).slice(0, 3));
        }
      } catch (error) {
        console.error("Erreur de chargement des produits similaires:", error);
      }
    };

    fetchProduct();
  }, [id]);
  
  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Chargement...</div>
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        {/* ... (JSX pour produit non trouvé identique) ... */}
      </div>
    );
  }

  // ... (le reste du composant reste identique au vôtre, il utilisera simplement la variable `product` de l'état)

  return (
    <div className="min-h-screen bg-gray-50 pt-8">
      {/* ... (tout le JSX de votre composant original est ici) ... */}
    </div>
  );
}