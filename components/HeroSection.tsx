'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { Container, Heading, Text, Section } from './Primitives';
import { Button } from './Button';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: 'easeOut' as any,
    },
  },
};

export function HeroSection() {
  return (
    <Section className="relative overflow-hidden pt-32 lg:pt-40 pb-20 lg:pb-28">
      {/* Animated gradient background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-sky-500 to-blue-600 rounded-full opacity-20 blur-3xl"
          animate={{
            y: [0, 30, 0],
            x: [0, 20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut' as any,
          }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-violet-500 to-purple-600 rounded-full opacity-20 blur-3xl"
          animate={{
            y: [0, -30, 0],
            x: [0, -20, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut' as any,
          }}
        />
      </div>

      {/* Content */}
      <Container className="relative z-10">
        <motion.div
          className="max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center mb-8"
          >
            <div className="glass-effect px-4 py-2">
              <span className="text-sm font-medium text-sky-300">
                ✨ Welcome to the future of SaaS
              </span>
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.div variants={itemVariants} className="text-center mb-6">
            <Heading
              level={1}
              gradient
              className="!text-4xl sm:!text-5xl lg:!text-7xl !leading-tight mb-6"
            >
              Build Tomorrow,
              <br />
              Today
            </Heading>
          </motion.div>

          {/* Subheading */}
          <motion.div variants={itemVariants} className="text-center mb-8">
            <Text
              variant="body"
              muted
              className="text-lg sm:text-xl max-w-2xl mx-auto !text-slate-300"
            >
              Experience next-generation technology that transforms your workflow. Intuitive, powerful, and designed for professionals who demand excellence.
            </Text>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              size="lg"
              variant="primary"
              className="group"
            >
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="secondary"
              className="group"
            >
              <Play className="h-5 w-5" />
              Watch Demo
            </Button>
          </motion.div>

          {/* Testimonial snippet */}
          <motion.div
            variants={itemVariants}
            className="mt-16 flex justify-center"
          >
            <div className="glass-effect px-6 py-4 max-w-md">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-sm text-slate-300 mb-3">
                "Absolutely transformed how we manage our projects. The simplicity is remarkable."
              </p>
              <p className="text-xs text-slate-400">
                Sarah Chen, Product Lead at TechCorp
              </p>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </Section>
  );
}
