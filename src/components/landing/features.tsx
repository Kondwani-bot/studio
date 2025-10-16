
'use client';

import { motion } from 'framer-motion';
import { AreaChart, Briefcase, Lock, Smartphone } from 'lucide-react';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
  {
    icon: <Briefcase />,
    title: 'All-in-One Management',
    description: 'Manage attendance, grades, fees, and communication from one place.',
  },
  {
    icon: <AreaChart />,
    title: 'Real-Time Analytics',
    description: 'Track performance and attendance with instant insights.',
  },
  {
    icon: <Smartphone />,
    title: 'Accessible Anywhere',
    description: 'Works seamlessly on mobile, tablet, and desktop devices.',
  },
  {
    icon: <Lock />,
    title: 'Secure & Reliable',
    description: 'Protects student data with encrypted cloud storage.',
  },
];

export default function FeaturesSection() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={containerVariants}
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="text-center h-full hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit mb-4">
                    {feature.icon}
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
