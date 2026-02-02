import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export function StorySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-secondary overflow-hidden"
      aria-labelledby="story-heading"
    >
      <div className="container max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-lg overflow-hidden bg-background relative">
              {/* Stylized heritage image placeholder */}
              <div className="absolute inset-0 bg-gradient-to-br from-bean-medium to-espresso">
                <div className="absolute inset-0 flex flex-col items-center justify-center text-cream/20">
                  <span className="text-8xl font-display">1953</span>
                  <span className="text-sm tracking-[0.3em] uppercase mt-4">
                    Addis Ababa
                  </span>
                </div>
              </div>

              {/* Decorative frame */}
              <div className="absolute inset-4 border border-cream/20 rounded pointer-events-none" />
            </div>

            {/* Floating accent */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 0.61, 0.36, 1] }}
              className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-2xl"
            />
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1], delay: 0.2 }}
          >
            <span className="text-sm uppercase tracking-[0.2em] text-primary mb-4 block">
              Our Heritage
            </span>
            <h2
              id="story-heading"
              className="text-3xl md:text-4xl lg:text-5xl font-display font-medium text-foreground mb-6 leading-tight"
            >
              Seven Decades of
              <br />
              <span className="text-gradient-gold">Coffee Excellence</span>
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                In 1953, in the bustling heart of Addis Ababa, TOMOCA opened its doors
                with a simple mission: to share the extraordinary coffee of our homeland
                with the world.
              </p>
              <p>
                Ethiopia is the birthplace of coffee—where the coffee plant was first
                discovered in the ancient forests of Kaffa. Our beans carry this legacy,
                grown in the same soil that gave birth to the world's most beloved beverage.
              </p>
              <p>
                Today, we continue our founders' tradition, carefully selecting and
                roasting each batch to honor the farmers, the land, and the centuries
                of coffee culture that came before us.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-10 pt-10 border-t border-border/50">
              {[
                { value: "70+", label: "Years" },
                { value: "3", label: "Regions" },
                { value: "100%", label: "Ethiopian" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="text-center"
                >
                  <span className="text-3xl md:text-4xl font-display text-primary">
                    {stat.value}
                  </span>
                  <span className="block text-sm text-muted-foreground mt-1 uppercase tracking-wider">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
