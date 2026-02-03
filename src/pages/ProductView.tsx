import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { ArrowLeft, ShoppingCart, Coffee, Leaf, MapPin, Flame } from "lucide-react";
import { SectionBeans } from "@/components/SectionBeans";
import { useToast } from "@/hooks/use-toast";

interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  category: string | null;
  origin: string | null;
  roast_level: string | null;
  weight_grams: number | null;
  is_featured: boolean | null;
}

export default function ProductView() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { toast } = useToast();

  useEffect(() => {
    if (id) fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (!error && data) {
      setProduct(data);
    }
    setLoading(false);
  };

  const handleAddToCart = () => {
    toast({
      title: "Added to cart",
      description: `${quantity}x ${product?.name} added to your cart`,
    });
  };

  if (loading) {
    return (
      <Layout showGlobalBeans={true} beanCount={8}>
        <div className="min-h-screen flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout showGlobalBeans={true} beanCount={8}>
        <div className="min-h-screen flex flex-col items-center justify-center">
          <h1 className="font-display text-3xl mb-4">Product Not Found</h1>
          <Link to="/shop">
            <Button variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Shop
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout showGlobalBeans={true} beanCount={10}>
      <section className="pt-28 pb-20 px-4">
        <div className="container mx-auto">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Link 
              to="/shop" 
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Collection</span>
            </Link>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
              className="relative"
            >
              <div className="aspect-square bg-card/30 backdrop-blur-sm border border-border rounded-3xl overflow-hidden relative">
                <SectionBeans pattern="cluster" count={6} className="opacity-20" />
                
                {product.image_url ? (
                  <img 
                    src={product.image_url} 
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-bean-light/20 to-bean-dark/40">
                    <div className="w-48 h-64 relative">
                      <svg viewBox="0 0 80 100" className="w-full h-full drop-shadow-2xl">
                        <defs>
                          <linearGradient id="product-bag" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="hsl(var(--bean-light))" />
                            <stop offset="100%" stopColor="hsl(var(--bean-dark))" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M10 25 L10 90 Q10 95 15 95 L65 95 Q70 95 70 90 L70 25 Q70 20 65 20 L55 20 L55 15 Q55 5 40 5 Q25 5 25 15 L25 20 L15 20 Q10 20 10 25"
                          fill="url(#product-bag)"
                        />
                        <circle cx="40" cy="55" r="18" fill="hsl(var(--gold))" opacity="0.4" />
                        <text x="40" y="60" textAnchor="middle" fill="hsl(var(--primary-foreground))" fontSize="8" fontFamily="serif">
                          TOMOCA
                        </text>
                      </svg>
                    </div>
                  </div>
                )}
                
                {product.is_featured && (
                  <div className="absolute top-6 left-6 bg-primary text-primary-foreground text-sm font-medium px-4 py-2 rounded-full">
                    Featured Roast
                  </div>
                )}
              </div>
            </motion.div>

            {/* Product Details */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 0.61, 0.36, 1] }}
              className="flex flex-col"
            >
              <div className="flex items-center gap-3 mb-4">
                {product.origin && (
                  <span className="bg-secondary/50 text-sm px-3 py-1 rounded-full flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {product.origin}
                  </span>
                )}
                {product.roast_level && (
                  <span className="bg-secondary/50 text-sm px-3 py-1 rounded-full flex items-center gap-1">
                    <Flame className="w-3 h-3" /> {product.roast_level} Roast
                  </span>
                )}
              </div>

              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl mb-4">
                {product.name}
              </h1>

              <p className="text-2xl text-primary font-semibold mb-6">
                ${product.price.toFixed(2)}
                <span className="text-muted-foreground text-base font-normal ml-2">
                  / {product.weight_grams || 250}g
                </span>
              </p>

              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Features */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-card/30 border border-border rounded-xl p-4 flex items-center gap-3">
                  <Coffee className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Type</p>
                    <p className="font-medium capitalize">{product.category || "Coffee"}</p>
                  </div>
                </div>
                <div className="bg-card/30 border border-border rounded-xl p-4 flex items-center gap-3">
                  <Leaf className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Origin</p>
                    <p className="font-medium">{product.origin || "Blend"}</p>
                  </div>
                </div>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center border border-border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 flex items-center justify-center text-lg hover:bg-secondary/50 transition-colors"
                  >
                    −
                  </button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 flex items-center justify-center text-lg hover:bg-secondary/50 transition-colors"
                  >
                    +
                  </button>
                </div>

                <Button 
                  onClick={handleAddToCart}
                  className="flex-1 h-12 gold-gradient text-primary-foreground font-medium group"
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Add to Cart
                </Button>
              </div>

              {/* Trust Badges */}
              <div className="border-t border-border pt-6">
                <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full" />
                    Free shipping over $50
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full" />
                    Freshly roasted to order
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full" />
                    Satisfaction guaranteed
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
