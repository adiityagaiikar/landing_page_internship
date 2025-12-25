'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { Container, Heading, Text, Section } from './Primitives';

const testimonials = [
  {
    rating: 5,
    text: 'This platform has completely transformed how we manage our workflow. The intuitive interface and powerful features make it impossible to imagine working without it now.',
    author: 'Sarah Chen',
    role: 'Product Lead',
    company: 'TechVision',
    initials: 'SC',
  },
  {
    rating: 5,
    text: 'We\'ve seen a 40% increase in productivity since implementing this solution. The support team is exceptional and always ready to help.',
    author: 'Marcus Rodriguez',
    role: 'Engineering Director',
    company: 'InnovateCo',
    initials: 'MR',
  },
  {
    rating: 5,
    text: 'Hands down the best investment we made this year. The ROI has exceeded expectations, and our team absolutely loves using it.',
    author: 'Emily Watson',
    role: 'CEO',
    company: 'FutureScale',
    initials: 'EW',
  },
  {
    rating: 5,
    text: 'The level of customization and flexibility is remarkable. It adapts perfectly to our unique workflow without any issues.',
    author: 'David Park',
    role: 'Operations Manager',
    company: 'DataFlow',
    initials: 'DP',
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

export function TestimonialsSection() {
  return (
    <Section className="relative py-20 lg:py-28">
      <Container>
        {/* Section header */}
        <div className="text-center mb-16">
          <Text variant="small" muted className="!text-sky-300 font-semibold uppercase tracking-wider mb-4">
            Success Stories
          </Text>
          <Heading level={2}>Loved by our customers</Heading>
          <Text muted className="mt-4 max-w-2xl mx-auto">
            Real feedback from real users who are transforming their businesses with our platform.
          </Text>
        </div>

        {/* Testimonials grid */}
        <motion.div
          className="grid md:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{
                y: -8,
                transition: { duration: 0.3 },
              }}
              className="group glass-effect p-8 hover:bg-white/10 transition-all duration-300 flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  </motion.div>
                ))}
              </div>

              {/* Quote */}
              <p className="text-slate-100 text-lg mb-6 flex-grow">
                "{testimonial.text}"
              </p>

              {/* Author info */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">{testimonial.initials}</span>
                </div>
                <div>
                  <p className="font-semibold text-slate-100">{testimonial.author}</p>
                  <p className="text-sm text-slate-400">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
