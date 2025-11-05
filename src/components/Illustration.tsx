import { tv } from 'tailwind-variants';

const illustrationVariants = tv({
  base: 'w-full h-auto',
  variants: {
    size: {
      sm: 'max-w-xs',
      md: 'max-w-sm',
      lg: 'max-w-md',
      xl: 'max-w-lg',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

interface IllustrationProps {
  src: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export function Illustration({ src, alt, size = 'md', className = '' }: IllustrationProps) {
  return (
    <img 
      src={src} 
      alt={alt} 
      className={`${illustrationVariants({ size })} ${className}`}
      loading="lazy"
    />
  );
}

