import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Star, ShoppingBag } from "lucide-react";
import { CoffeeSplash } from "./CoffeeSplash";
import { SectionBeans } from "./SectionBeans";
import tomocaBeansCloseup from "@/assets/tomoca-beans-closeup.png";
import tomoca100gDouble from "@/assets/tomoca-100g-double.png";
import tomoca375g from "@/assets/tomoca-375g.png";
import tomoca500g from "@/assets/tomoca-500g.png";

const products = [
  {
    name: "Yirgacheffe Reserve",
    origin: "Yirgacheffe, Ethiopia",
    notes: "Floral, bergamot, jasmine",
    price: "$24",
    rating: 4.9,
    image: tomoca375g,
    description: "The crown jewel of Ethiopian coffee with unmistakable floral and citrus character.",
  },
  {
    name: "Sidamo Heritage",
    origin: "Sidamo/Sidama, Ethiopia",
    notes: "Berry, citrus, wine",
    price: "$22",
    rating: 4.8,
    image: tomoca500g,
    description: "Complex coffees with a perfect balance of fruit and wine notes from Sidama region.",
  },
  {
    name: "Harrar Wild",
    origin: "Harrar, Ethiopia",
    notes: "Blueberry, wine, spice",
    price: "$26",
    rating: 4.9,
    image: tomocaBeansCloseup,
    description: "Ethiopia's most distinctive natural-processed coffee with intense fruit-forward flavors.",
  },
  {
    name: "Guji Selection",
    origin: "Guji, Ethiopia",
    notes: "Stone fruit, floral, tea-like",
    price: "$25",
    rating: 4.9,
    image: tomoca100gDouble,
    description: "An emerging star with remarkable complexity and intense fruit character from ancient forests.",
  },
  {
    name: "Limu Classic",
    origin: "Limu, Ethiopia",
    notes: "Wine, spice, sweet",
    price: "$21",
    rating: 4.7,
    image: tomoca375g,
    description: "Well-balanced profile with gentle complexity and subtle sweetness from western forests.",
  },
  {
    name: "Djimma Blend",
    origin: "Djimma/Djamma, Ethiopia",
    notes: "Mild, nutty, chocolate",
    price: "$19",
    rating: 4.6,
    image: tomoca500g,
    description: "Ethiopia's heartland coffee with characteristic mild, balanced profile and low acidity.",
  },
];

export function ProductShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-background overflow-hidden"
      aria-labelledby="products-heading"
    >
      <CoffeeSplash variant="left" intensity="medium" />
      <SectionBeans pattern="arc" count={14} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_hsl(38_72%_52%/0.08)_0%,_transparent_50%)]" />

      <div className="container max-w-6xl mx-auto px-6 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-16"
        >
          <div>
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-primary mb-4"
            >
              <span className="w-8 h-px bg-primary" />
              Our Collection
            </motion.span>
            <h2
              id="products-heading"
              className="text-3xl md:text-5xl font-display font-medium text-foreground"
            >
              Signature <span className="text-gradient-gold">Roasts</span>
            </h2>
          </div>
          <Button 
            variant="ghost" 
            className="mt-6 md:mt-0 text-primary hover:text-primary/80 group"
          >
            View All Products 
            <motion.span
              className="inline-block ml-1"
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </Button>
        </motion.div>

        {/* Products grid with real product images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.article
              key={product.name}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                ease: [0.22, 0.61, 0.36, 1],
                delay: index * 0.15,
              }}
              className="group relative"
            >
              {/* Product image */}
              <div className="relative aspect-[4/5] mb-6 rounded-2xl overflow-hidden bg-espresso/90">
                <motion.img
                  src={product.image}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-contain p-4 drop-shadow-2xl"
                  whileHover={{ scale: 1.08, rotate: 2 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                />
                {/* Ambient glow behind product */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_hsl(38_72%_52%/0.15)_0%,_transparent_70%)]" />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Product info */}
              <div className="space-y-3">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-primary text-primary" />
                  <span className="text-sm text-foreground font-medium">{product.rating}</span>
                  <span className="text-xs text-muted-foreground ml-1">(128 reviews)</span>
                </div>
                <h3 className="text-xl font-display font-medium text-foreground group-hover:text-primary transition-colors duration-200">
                  {product.name}
                </h3>
                <p className="text-sm text-muted-foreground">{product.origin}</p>
                <div className="flex flex-wrap gap-2">
                  {product.notes.split(", ").map((note) => (
                    <span 
                      key={note}
                      className="text-xs px-2 py-1 rounded-full bg-secondary/50 text-muted-foreground"
                    >
                      {note}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-4">
                  <span className="text-2xl font-display text-foreground">
                    {product.price}
                  </span>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="border-border hover:border-primary hover:bg-primary/10 group/btn"
                  >
                    <ShoppingBag className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                    Add to Cart
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <div className="absolute right-0 top-0 w-1/3 h-1/2 bg-gold/5 blur-[120px] pointer-events-none" />
      <div className="absolute left-0 bottom-0 w-1/4 h-1/2 bg-primary/5 blur-[100px] pointer-events-none" />
    </section>
  );
}
