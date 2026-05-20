import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section 
      id="hero" 
      className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden"
    >
      {/* Background Image / Pattern */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background/80 z-10" />
        <img 
          src="/hero-bg.png" 
          alt="Abstract background" 
          className="w-full h-full object-cover opacity-30 mix-blend-multiply"
        />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="text-secondary font-semibold tracking-wider uppercase mb-6 text-sm md:text-base">
              Operations & Supply Chain Executive
            </p>
          </motion.div>
          
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-serif text-primary leading-[1.1] mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          >
            Building systems.<br />
            <span className="italic text-primary/80">Leading people.</span><br />
            Delivering results.
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="flex flex-wrap gap-4"
          >
            <a 
              href="https://www.linkedin.com/in/valerie-bayes"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-primary text-primary-foreground font-medium rounded-none hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
              data-testid="link-linkedin-hero"
            >
              View LinkedIn
            </a>
            <a 
              href="#experience"
              className="px-8 py-4 bg-transparent border border-primary text-primary font-medium rounded-none hover:bg-primary/5 transition-colors inline-flex items-center gap-2"
              data-testid="link-experience-hero"
            >
              Explore Experience
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-primary/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <a href="#about" aria-label="Scroll down">
          <ArrowDown className="w-6 h-6 animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
}
