import React from 'react';
import { cn } from '@/lib/utils';

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, size = 'lg', children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'w-full px-4 sm:px-6 lg:px-8 mx-auto',
        {
          'max-w-2xl': size === 'sm',
          'max-w-4xl': size === 'md',
          'max-w-6xl': size === 'lg',
          'max-w-7xl': size === 'xl',
        },
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
);

Container.displayName = 'Container';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  variant?: 'default' | 'dark' | 'gradient';
}

export const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ className, variant = 'default', children, ...props }, ref) => (
    <section
      ref={ref}
      className={cn(
        'py-20 lg:py-28 w-full',
        {
          'bg-slate-950': variant === 'default',
          'bg-slate-900': variant === 'dark',
          'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950': variant === 'gradient',
        },
        className
      )}
      {...props}
    >
      {children}
    </section>
  )
);

Section.displayName = 'Section';

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  gradient?: boolean;
  align?: 'left' | 'center' | 'right';
}

export const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, level = 1, gradient = false, align = 'center', children, ...props }, ref) => {
    const baseClasses = cn(
      'font-display font-bold tracking-tight',
      {
        'text-4xl sm:text-5xl lg:text-6xl': level === 1,
        'text-3xl sm:text-4xl lg:text-5xl': level === 2,
        'text-2xl sm:text-3xl lg:text-4xl': level === 3,
        'text-xl sm:text-2xl lg:text-3xl': level === 4,
        'text-lg sm:text-xl lg:text-2xl': level === 5,
        'text-base sm:text-lg lg:text-xl': level === 6,
        'gradient-text': gradient,
        'text-center': align === 'center',
        'text-left': align === 'left',
        'text-right': align === 'right',
      },
      className
    );

    const Component = `h${level}` as const;

    return React.createElement(
      Component,
      {
        ref,
        className: baseClasses,
        ...props,
      },
      children
    );
  }
);

Heading.displayName = 'Heading';

interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  children: React.ReactNode;
  variant?: 'body' | 'small' | 'xs';
  muted?: boolean;
}

export const Text = React.forwardRef<HTMLParagraphElement, TextProps>(
  ({ className, variant = 'body', muted = false, children, ...props }, ref) => (
    <p
      ref={ref}
      className={cn(
        'leading-relaxed',
        {
          'text-lg': variant === 'body',
          'text-sm': variant === 'small',
          'text-xs': variant === 'xs',
          'text-slate-400': muted,
          'text-slate-100': !muted,
        },
        className
      )}
      {...props}
    >
      {children}
    </p>
  )
);

Text.displayName = 'Text';
