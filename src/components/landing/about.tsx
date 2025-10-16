
'use client';

import { motion } from 'framer-motion';

export default function AboutSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.5 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-lg text-muted-foreground">
            Our mission is to empower schools with digital tools that simplify management and enhance learning. We believe every student deserves access to efficient, transparent, and connected education.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
