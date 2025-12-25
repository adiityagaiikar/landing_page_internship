'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Zap,
  Shield,
  Rocket,
  BarChart3,
  Lock,
  Users,
} from 'lucide-react';
import { Container, Heading, Text, Section } from './Primitives';

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Experience sub-second response times and blazing-fast performance that never slows you down.',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-grade encryption and compliance with global security standards to protect your data.',
  },
  {
    icon: Rocket,
    title: 'Scale Effortlessly',
    description: 'Handle millions of requests without breaking a sweat with our auto-scaling infrastructure.',
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Deep insights and real-time dashboards to understand your business performance.',
  },
  {
    icon: Lock,
    title: 'Privacy First',
    description: 'Your data is yours. We never sell or share your information with third parties.',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Built-in tools for seamless collaboration with your entire team in real-time.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut' as any,
    },
  },
};

export function FeaturesSection() {
  return (
    <Section className="relative py-20 lg:py-28">
      <Container>
        {/* Section header */}
        <div className="text-center mb-16">
          <Text variant="small" muted className="!text-sky-300 font-semibold uppercase tracking-wider mb-4">
            Powerful Features
          </Text>
          <Heading level={2}>Everything you need, nothing you don't</Heading>
          <Text muted className="mt-4 max-w-2xl mx-auto">
            A complete toolkit designed to help you achieve more with less effort. Simple yet powerful.
          </Text>
        </div>

        {/* Features grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={cardVariants}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.3 },
                }}
                className="group glass-effect p-8 hover:bg-white/10 transition-all duration-300"
              >
                {/* Icon */}
                <div className="mb-6 inline-flex p-3 bg-gradient-to-br from-sky-500/20 to-blue-600/20 rounded-lg group-hover:from-sky-500/30 group-hover:to-blue-600/30 transition-all duration-300">
                  <Icon className="h-6 w-6 text-sky-400" />
                </div>

                {/* Title */}
                <Heading
                  level={4}
                  className="!text-xl mb-3 group-hover:text-sky-300 transition-colors"
                >
                  {feature.title}
                </Heading>

                {/* Description */}
                <Text muted variant="small">
                  {feature.description}
                </Text>

                {/* Accent line */}
                <div className="mt-4 h-0.5 w-0 bg-gradient-to-r from-sky-500 to-blue-600 group-hover:w-12 transition-all duration-300" />
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </Section>
  );
}
