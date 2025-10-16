
'use client';

import { motion } from 'framer-motion';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { UserPlus, Link, BarChart2 } from 'lucide-react';

const steps = [
  {
    icon: <UserPlus className="h-8 w-8" />,
    title: 'Create an Account',
    description: 'Teachers, students, and parents register securely to get access.',
  },
  {
    icon: <Link className="h-8 w-8" />,
    title: 'Connect and Manage',
    description: 'Teachers update attendance and grades; parents track progress effortlessly.',
  },
  {
    icon: <BarChart2 className="h-8 w-8" />,
    title: 'Monitor and Grow',
    description: 'Admins get reports and insights to improve overall school performance.',
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-center mb-4">How It Works</h2>
          <p className="text-muted-foreground text-center max-w-xl mx-auto mb-12">
            A simple three-step process to get your entire institution running smoothly on our platform.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.5 }}
            >
              <Card className="text-center h-full">
                <CardHeader>
                  <div className="flex items-center justify-center mb-4">
                    <div className="bg-primary text-primary-foreground p-4 rounded-full">
                      {step.icon}
                    </div>
                  </div>
                  <CardTitle>{step.title}</CardTitle>
                  <CardDescription>{step.description}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
