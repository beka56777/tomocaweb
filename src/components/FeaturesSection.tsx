import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Leaf, Globe, Award, Coffee } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "Single Origin",
    description: "100% Ethiopian Arabica from the highlands of Yirgacheffe and Sidamo, where coffee was first discovered.",
  },
  {
    icon: Globe,
    title: "Direct Trade",
    description: "We work directly with farming cooperatives, ensuring fair prices and sustainable practices.",
  },
  {
    icon: Award,
    title: "Master Roasted",
    description: "Small-batch roasting in Addis Ababa using traditional methods perfected over seven decades.",
  },
  {
    icon: Coffee,
    title: "Fresh Delivered",
    description: "Roasted to order and shipped within 24 hours to preserve peak flavor and aroma.",
  },
];

export function FeaturesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-card"
      aria-labelledby="features-heading"
    >
      <div className="container max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="text-sm uppercase tracking-[0.2em] text-primary mb-4 block">
            Our Promise
          </span>
          <h2
            id="features-heading"
            className="text-3xl md:text-5xl font-display font-medium text-foreground mb-6"
          >
            Crafted with Purpose
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Every bean tells a story of tradition, sustainability, and uncompromising quality.
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                ease: [0.22, 0.61, 0.36, 1],
                delay: index * 0.1,
              }}
              className="group relative p-8 rounded-lg bg-background/50 border border-border/50 hover:border-primary/30 transition-colors duration-300"
            >
              {/* Icon */}
              <div className="mb-6 inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors duration-300">
                <feature.icon className="w-6 h-6" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-display font-medium text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>

              {/* Hover accent */}
              <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative background element */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-2/3 bg-primary/3 blur-[120px] pointer-events-none" />
    </section>
  );
}
