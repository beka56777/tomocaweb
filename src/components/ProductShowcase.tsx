import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";

const products = [
  {
    name: "Yirgacheffe Reserve",
    origin: "Yirgacheffe, Ethiopia",
    notes: "Floral, bergamot, honey",
    price: "$24",
    rating: 4.9,
    image: null, // Will be generated
  },
  {
    name: "Sidamo Dark",
    origin: "Sidamo, Ethiopia",
    notes: "Chocolate, berry, wine",
    price: "$22",
    rating: 4.8,
    image: null,
  },
  {
    name: "Harrar Bold",
    origin: "Harrar, Ethiopia",
    notes: "Fruity, wild, complex",
    price: "$26",
    rating: 4.9,
    image: null,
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
      <div className="container max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-16"
        >
          <div>
            <span className="text-sm uppercase tracking-[0.2em] text-primary mb-4 block">
              Our Collection
            </span>
            <h2
              id="products-heading"
              className="text-3xl md:text-5xl font-display font-medium text-foreground"
            >
              Signature Roasts
            </h2>
          </div>
          <Button variant="ghost" className="mt-6 md:mt-0 text-primary hover:text-primary/80">
            View All Products →
          </Button>
        </motion.div>

        {/* Products grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.article
              key={product.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                ease: [0.22, 0.61, 0.36, 1],
                delay: index * 0.15,
              }}
              className="group relative"
            >
              {/* Product image placeholder */}
              <div className="relative aspect-[4/5] mb-6 rounded-lg overflow-hidden bg-secondary">
                {/* Abstract coffee bag illustration */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-44 bg-gradient-to-br from-bean-light to-bean-dark rounded-lg shadow-elevated transform group-hover:scale-105 transition-transform duration-500 ease-smooth">
                    {/* Bag details */}
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 w-16 h-4 bg-bean-highlight/30 rounded-full" />
                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
                      <span className="text-[10px] tracking-widest text-cream/70 uppercase block">
                        TOMOCA
                      </span>
                      <span className="text-xs font-display text-cream/90">
                        {product.origin.split(",")[0]}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Product info */}
              <div className="space-y-2">
                {/* Rating */}
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-primary text-primary" />
                  <span className="text-sm text-foreground">{product.rating}</span>
                </div>

                {/* Name */}
                <h3 className="text-xl font-display font-medium text-foreground group-hover:text-primary transition-colors duration-200">
                  {product.name}
                </h3>

                {/* Origin */}
                <p className="text-sm text-muted-foreground">{product.origin}</p>

                {/* Tasting notes */}
                <p className="text-sm text-muted-foreground italic">
                  {product.notes}
                </p>

                {/* Price and CTA */}
                <div className="flex items-center justify-between pt-4">
                  <span className="text-2xl font-display text-foreground">
                    {product.price}
                  </span>
                  <Button variant="outline" size="sm" className="border-border hover:border-primary hover:bg-primary/10">
                    Add to Cart
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute left-0 bottom-0 w-1/4 h-1/2 bg-primary/3 blur-[100px] pointer-events-none" />
    </section>
  );
}
