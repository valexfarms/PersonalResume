import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5 lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-5xl font-serif mb-6">About Valerie</h2>
              <div className="w-16 h-1 bg-secondary mb-8"></div>
            </motion.div>
          </div>
          
          <div className="md:col-span-7 lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl xl:text-2xl leading-relaxed text-primary-foreground/90 font-light"
            >
              <p>
                Operations and product leader with 10+ years running complex, multi-site supply chains — and a self-taught builder who goes from idea to live product using AI.
              </p>
              <p className="mt-6">
                Expertise in make-vs-buy decisions, ERP-integrated analytics, cross-functional leadership, and translating operational complexity into systems that scale. Equally comfortable owning a $25M manufacturing budget or shipping a working prototype solo.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
