import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";

export default function EducationAwards() {
  return (
    <section id="education" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <GraduationCap className="w-8 h-8 text-secondary" />
              <h2 className="text-3xl md:text-4xl font-serif text-primary">Education</h2>
            </div>
            
            <div className="space-y-8">
              <div className="border-l-2 border-primary/10 pl-6">
                <h3 className="text-xl font-bold text-foreground mb-1">Master of Business Administration</h3>
                <p className="text-primary font-medium mb-1">Lindenwood University – St. Charles, MO</p>
                <p className="text-sm text-foreground/70">Emphasis in Supply Chain Management</p>
              </div>

              <div className="border-l-2 border-primary/10 pl-6">
                <h3 className="text-xl font-bold text-foreground mb-1">Master of Teaching</h3>
                <p className="text-primary font-medium mb-1">Lindenwood University – St. Charles, MO</p>
                <p className="text-sm text-foreground/70">Secondary Biology</p>
              </div>

              <div className="border-l-2 border-primary/10 pl-6">
                <h3 className="text-xl font-bold text-foreground mb-1">Bachelor of Arts</h3>
                <p className="text-primary font-medium mb-1">University of Missouri – Columbia, MO</p>
                <p className="text-sm text-foreground/70">Biological Science</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <Award className="w-8 h-8 text-secondary" />
              <h2 className="text-3xl md:text-4xl font-serif text-primary">Awards & Recognition</h2>
            </div>

            <div className="space-y-6">
              <div className="bg-primary/5 p-6 border-l-4 border-secondary">
                <span className="text-sm font-bold text-primary/60 tracking-wider">2024</span>
                <h3 className="text-lg font-bold text-primary mt-1">High Performer Award</h3>
                <p className="text-foreground/80 mt-1">ADM Women in Agribusiness</p>
              </div>

              <div className="bg-primary/5 p-6 border-l-4 border-secondary">
                <span className="text-sm font-bold text-primary/60 tracking-wider">2020 & 2022</span>
                <h3 className="text-lg font-bold text-primary mt-1">Product Supply Awards</h3>
                <p className="text-foreground/80 mt-1">Bayer North America</p>
              </div>

              <div className="bg-primary/5 p-6 border-l-4 border-secondary">
                <span className="text-sm font-bold text-primary/60 tracking-wider">2017</span>
                <h3 className="text-lg font-bold text-primary mt-1">Global Consumer Outreach Award</h3>
                <p className="text-foreground/80 mt-1">Monsanto</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
