'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container, Heading, Text, Section } from './Primitives';

const companies = [
  { name: 'TechVision', initials: 'TV' },
  { name: 'InnovateCo', initials: 'IC' },
  { name: 'FutureScale', initials: 'FS' },
  { name: 'DataFlow', initials: 'DF' },
  { name: 'CloudSync', initials: 'CS' },
  { name: 'NextLevel', initials: 'NL' },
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

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
    },
  },
};

export function SocialProofSection() {
  return (
    <Section className="relative py-16 lg:py-20">
      <Container>
        <div className="text-center mb-12">
          <Text variant="small" muted className="!text-sky-300 font-semibold uppercase tracking-wider mb-4">
            Trusted by industry leaders
          </Text>
          <Heading level={3} className="!text-2xl sm:!text-3xl">
            Used by thousands of companies worldwide
          </Heading>
        </div>

        {/* Company logos grid */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {companies.map((company) => (
            <motion.div
              key={company.name}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="glass-effect p-6 flex items-center justify-center cursor-pointer"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">{company.initials}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-slate-300 text-lg">
            Join over <span className="font-semibold text-sky-300">50,000+</span> professionals and teams who are already using our platform to accelerate their growth and scale their operations.
          </p>
        </motion.div>
      </Container>
    </Section>
  );
}
