import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 md:px-12 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-serif mb-6 text-white">Let's Connect</h2>
          <p className="text-lg text-primary-foreground/80 font-light mb-12 max-w-2xl mx-auto">
            Currently open to new executive opportunities in operations, supply chain, and strategic leadership.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-8 mb-16"
        >
          <a 
            href="mailto:vnbayes@gmail.com"
            className="flex flex-col items-center p-8 bg-white/5 hover:bg-white/10 transition-colors border border-white/10 group"
            data-testid="link-email"
          >
            <Mail className="w-8 h-8 text-secondary mb-4 group-hover:scale-110 transition-transform" />
            <span className="font-medium text-white">Email</span>
            <span className="text-sm text-white/70 mt-1">vnbayes@gmail.com</span>
          </a>

          <a 
            href="tel:+13143691794"
            className="flex flex-col items-center p-8 bg-white/5 hover:bg-white/10 transition-colors border border-white/10 group"
            data-testid="link-phone"
          >
            <Phone className="w-8 h-8 text-secondary mb-4 group-hover:scale-110 transition-transform" />
            <span className="font-medium text-white">Phone</span>
            <span className="text-sm text-white/70 mt-1">(314) 369-1794</span>
          </a>

          <div className="flex flex-col items-center p-8 bg-white/5 border border-white/10">
            <MapPin className="w-8 h-8 text-secondary mb-4" />
            <span className="font-medium text-white">Location</span>
            <span className="text-sm text-white/70 mt-1">St. Louis, MO 63367</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <a 
            href="https://www.linkedin.com/in/valerie-bayes"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-secondary text-primary font-bold text-lg hover:bg-secondary/90 transition-colors"
            data-testid="link-linkedin-cta"
          >
            <Linkedin className="w-5 h-5" />
            Connect on LinkedIn
          </a>
        </motion.div>
      </div>
      
      <div className="mt-24 pt-8 border-t border-white/10 text-center text-sm text-white/40">
        <p>© {new Date().getFullYear()} Valerie N. Bayes. All rights reserved.</p>
      </div>
    </section>
  );
}
