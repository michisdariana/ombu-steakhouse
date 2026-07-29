import { type ReactNode } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  threshold?: number;
  variant?: 'fade-up' | 'fade' | 'scale' | 'left' | 'right';
}

export default function RevealOnScroll({
  children,
  className = '',
  delay = 0,
  threshold = 0.08,
  variant = 'fade-up',
}: RevealOnScrollProps) {
  const { ref, isVisible } = useScrollReveal(threshold);

  const getInitialTransform = () => {
    switch (variant) {
      case 'fade':
        return 'translateY(0)';
      case 'scale':
        return 'translateY(20px) scale(0.96)';
      case 'left':
        return 'translateX(-30px)';
      case 'right':
        return 'translateX(30px)';
      default:
        return 'translateY(28px)';
    }
  };

  const getFinalTransform = () => {
    switch (variant) {
      case 'scale':
        return 'translateY(0) scale(1)';
      default:
        return 'translateY(0)';
    }
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? getFinalTransform() : getInitialTransform(),
        transition: `opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}