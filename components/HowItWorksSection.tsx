'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Container, Heading, Text, Section } from './Primitives';

const steps = [
  {
    number: 1,
    title: 'Sign Up in Seconds',
    description: 'Create your account and get started immediately. No credit card required.',
    details: ['Email or social login', 'Instant setup', 'Mobile-first design'],
  },
  {
    number: 2,
    title: 'Configure Your Workspace',
    description: 'Customize settings and invite your team members with just a few clicks.',
    details: ['Team management', 'Permission controls', 'Custom branding'],
  },
  {
    number: 3,
    title: 'Start Building',
    description: 'Access all features and start leveraging the power of our platform.',
    details: ['Full feature access', '24/7 support', 'Real-time collaboration'],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.2,
    },
  },
};

const stepVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut' as any,
    },
  },
};

export function HowItWorksSection() {
  return (
    <Section className="relative py-20 lg:py-28">
      <Container>
        {/* Section header */}
        <div className="text-center mb-16">
          <Text variant="small" muted className="!text-sky-300 font-semibold uppercase tracking-wider mb-4">
            Getting Started
          </Text>
          <Heading level={2}>Simple, straightforward process</Heading>
          <Text muted className="mt-4 max-w-2xl mx-auto">
            Get up and running in minutes with our intuitive onboarding flow designed for everyone.
          </Text>
        </div>

        {/* Steps */}
        <motion.div
          className="grid lg:grid-cols-3 gap-8 lg:gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              variants={stepVariants}
              whileHover={{ scale: 1.02 }}
              className="relative"
            >
              {/* Card */}
              <div className="glass-effect p-8 h-full flex flex-col hover:bg-white/10 transition-all duration-300">
                {/* Step number */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="relative">
                    <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-blue-600 rounded-full flex items-center justify-center">
                      <span className="text-lg font-bold text-white">{step.number}</span>
                    </div>
                    {index < steps.length - 1 && (
                      <motion.div
                        className="absolute top-1/2 -right-12 w-8 h-0.5 bg-gradient-to-r from-sky-500 to-transparent hidden lg:block"
                        animate={{ scaleX: [0, 1, 1] }}
                        transition={{
                          delay: 0.3,
                          duration: 0.6,
                        }}
                      />
                    )}
                  </div>
                </div>

                {/* Title */}
                <Heading
                  level={4}
                  className="!text-xl mb-3 text-left"
                >
                  {step.title}
                </Heading>

                {/* Description */}
                <Text muted variant="small" className="mb-6 flex-grow">
                  {step.description}
                </Text>

                {/* Details list */}
                <ul className="space-y-2">
                  {step.details.map((detail) => (
                    <li key={detail} className="flex items-center gap-2 text-sm text-slate-300">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Arrow indicator for mobile */}
              {index < steps.length - 1 && (
                <div className="lg:hidden flex justify-center my-4">
                  <ArrowRight className="h-5 w-5 text-slate-500 transform rotate-90" />
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
