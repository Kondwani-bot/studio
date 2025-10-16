
'use client';

import { motion } from 'framer-motion';
import { ArrowDown, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import StarBorder from '../ui/star-border';

export default function HeroSection({ onGetStartedClick }: { onGetStartedClick: () => void }) {
  return (
    <section className="relative h-screen w-full flex items-center justify-center bg-background overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-50"></div>
       <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
      <div className="relative z-10 text-center px-4">
         <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="inline-block p-4 bg-primary/10 rounded-full mb-6"
        >
          <div className="p-3 bg-primary/20 rounded-full">
            <GraduationCap className="h-8 w-8 text-primary" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-4xl md:text-6xl font-bold tracking-tighter mb-4"
        >
          EduCentral
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-8"
        >
          Simplifying Education Through Technology. A smarter way to manage learning, attendance, and communication.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <StarBorder>
            <Button size="lg" onClick={onGetStartedClick}>
              Get Started
              <ArrowDown className="ml-2 h-5 w-5" />
            </Button>
          </StarBorder>
        </motion.div>
      </div>
    </section>
  );
}

const GridPattern = () => (
    <svg aria-hidden="true" className="absolute inset-0 h-full w-full fill-background/5 stroke-foreground/5 [mask-image:radial-gradient(400px_at_50%_300px,white,transparent)]">
        <defs><pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse" x="50%" y="100%" patternContentUnits="userSpaceOnUse"><path d="M0 32V.5H32" fill="none"></path></pattern></defs>
        <rect width="100%" height="100%" fill="url(#grid)"></rect>
    </svg>
)
