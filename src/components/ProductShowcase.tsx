import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Star, ShoppingBag } from "lucide-react";
import { CoffeeSplash } from "./CoffeeSplash";
import { SectionBeans } from "./SectionBeans";

 const products = [
   {
     name: "Yirgacheffe Reserve",
     origin: "Yirgacheffe, Ethiopia",
     notes: "Floral, bergamot, jasmine",
     price: "$24",
     rating: 4.9,
     color: "from-amber-900/80 to-amber-950",
     description: "The crown jewel of Ethiopian coffee with unmistakable floral and citrus character.",
   },
   {
     name: "Sidamo Heritage",
     origin: "Sidamo/Sidama, Ethiopia",
     notes: "Berry, citrus, wine",
     price: "$22",
     rating: 4.8,
     color: "from-stone-800/80 to-stone-950",
     description: "Complex coffees with a perfect balance of fruit and wine notes from Sidama region.",
   },
   {
     name: "Harrar Wild",
     origin: "Harrar, Ethiopia",
     notes: "Blueberry, wine, spice",
     price: "$26",
     rating: 4.9,
     color: "from-orange-900/80 to-orange-950",
     description: "Ethiopia's most distinctive natural-processed coffee with intense fruit-forward flavors.",
   },
   {
     name: "Guji Selection",
     origin: "Guji, Ethiopia",
     notes: "Stone fruit, floral, tea-like",
     price: "$25",
     rating: 4.9,
     color: "from-rose-900/80 to-rose-950",
     description: "An emerging star with remarkable complexity and intense fruit character from ancient forests.",
   },
   {
     name: "Limu Classic",
     origin: "Limu, Ethiopia",
     notes: "Wine, spice, sweet",
     price: "$21",
     rating: 4.7,
     color: "from-emerald-900/80 to-emerald-950",
     description: "Well-balanced profile with gentle complexity and subtle sweetness from western forests.",
   },
   {
     name: "Djimma Blend",
     origin: "Djimma/Djamma, Ethiopia",
     notes: "Mild, nutty, chocolate",
     price: "$19",
     rating: 4.6,
     color: "from-yellow-900/80 to-yellow-950",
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
      {/* 3D Coffee splash effects */}
      <CoffeeSplash variant="left" intensity="medium" />
      
      {/* Decorative beans in arc pattern */}
      <SectionBeans pattern="arc" count={14} />

      {/* Enhanced ambient lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_hsl(38_72%_52%/0.08)_0%,_transparent_50%)]" />

      <div className="container max-w-6xl mx-auto px-6 relative z-10">
        {/* Section header with enhanced styling */}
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

        {/* Products grid with 3D card effects */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.article
              key={product.name}
              initial={{ opacity: 0, y: 60, rotateY: -10 }}
              animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
              transition={{
                duration: 0.8,
                ease: [0.22, 0.61, 0.36, 1],
                delay: index * 0.15,
              }}
              className="group relative perspective-1000"
            >
              {/* Product image with 3D depth */}
              <div className="relative aspect-[4/5] mb-6 rounded-2xl overflow-hidden">
                {/* Gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${product.color}`} />
                
                {/* 3D Coffee bag illustration */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div 
                    className="relative"
                    whileHover={{ scale: 1.05, rotateY: 5 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  >
                    {/* Bag shadow */}
                    <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-28 h-8 bg-black/40 rounded-full blur-xl" />
                    
                    {/* Coffee bag */}
                    <div className="w-36 h-48 bg-gradient-to-br from-bean-light via-bean-medium to-bean-dark rounded-xl shadow-elevated transform-gpu relative overflow-hidden">
                      {/* Bag fold */}
                      <div className="absolute top-0 left-0 right-0 h-8 bg-bean-highlight/30 rounded-t-xl" />
                      <div className="absolute top-6 left-1/2 -translate-x-1/2 w-20 h-3 bg-bean-dark/50 rounded-full" />
                      
                      {/* Label */}
                      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-espresso/90 to-transparent">
                        <span className="text-[10px] tracking-[0.2em] text-cream/60 uppercase block mb-1">
                          TOMOCA
                        </span>
                        <span className="text-sm font-display text-cream/90 block leading-tight">
                          {product.origin.split(",")[0]}
                        </span>
                      </div>

                      {/* Shine effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                  </motion.div>
                </div>

                {/* Floating particles */}
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 rounded-full bg-primary/40"
                    style={{
                      left: `${20 + i * 30}%`,
                      top: `${30 + i * 20}%`,
                    }}
                    animate={{
                      y: [0, -10, 0],
                      opacity: [0.4, 0.8, 0.4],
                    }}
                    transition={{
                      duration: 2 + i * 0.5,
                      repeat: Infinity,
                      delay: i * 0.3,
                    }}
                  />
                ))}

                {/* Hover overlay */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
              </div>

              {/* Product info */}
              <div className="space-y-3">
                {/* Rating */}
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-primary text-primary" />
                  <span className="text-sm text-foreground font-medium">{product.rating}</span>
                  <span className="text-xs text-muted-foreground ml-1">(128 reviews)</span>
                </div>

                {/* Name */}
                <h3 className="text-xl font-display font-medium text-foreground group-hover:text-primary transition-colors duration-200">
                  {product.name}
                </h3>

                {/* Origin */}
                <p className="text-sm text-muted-foreground">{product.origin}</p>

                {/* Tasting notes with tags */}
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

                {/* Price and CTA */}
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

      {/* Decorative elements */}
      <div className="absolute right-0 top-0 w-1/3 h-1/2 bg-gold/5 blur-[120px] pointer-events-none" />
      <div className="absolute left-0 bottom-0 w-1/4 h-1/2 bg-primary/5 blur-[100px] pointer-events-none" />
    </section>
  );
}
