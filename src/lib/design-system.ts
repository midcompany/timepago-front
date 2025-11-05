import { tv } from 'tailwind-variants';

// Design tokens
export const spacing = {
  page: 'px-4 sm:px-6 lg:px-8',
  section: 'space-y-6',
  container: 'max-w-7xl mx-auto',
  containerSm: 'max-w-md mx-auto',
} as const;

// Page variants
export const pageVariants = tv({
  base: 'min-h-screen',
  variants: {
    variant: {
      default: 'bg-background',
      auth: 'bg-background flex items-center justify-center',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

// Card variants
export const cardVariants = tv({
  base: 'rounded-lg border bg-card text-card-foreground shadow-sm',
  variants: {
    variant: {
      default: '',
      elevated: 'shadow-md',
      admin: 'border-l-4 border-l-destructive',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

// Form variants
export const formVariants = tv({
  base: 'space-y-6',
  variants: {
    size: {
      default: 'w-full',
      sm: 'max-w-sm',
      md: 'max-w-md',
      lg: 'max-w-lg',
    },
  },
  defaultVariants: {
    size: 'default',
  },
});

// Input group variants
export const inputGroupVariants = tv({
  base: 'space-y-2',
});

// Nav variants
export const navVariants = tv({
  base: 'border-b h-16',
  variants: {
    variant: {
      default: 'bg-card',
      admin: 'bg-card border-destructive/20',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

// Badge variants
export const badgeVariants = tv({
  base: 'inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold',
  variants: {
    variant: {
      default: 'bg-primary/10 text-primary',
      admin: 'bg-destructive/10 text-destructive',
      success: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

// Alert variants
export const alertVariants = tv({
  base: 'rounded-lg p-4',
  variants: {
    variant: {
      error: 'bg-destructive/15 text-destructive',
      success: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400',
      warning: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400',
      info: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400',
    },
  },
  defaultVariants: {
    variant: 'info',
  },
});

// Typography variants
export const typographyVariants = tv({
  variants: {
    variant: {
      h1: 'scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl',
      h2: 'scroll-m-20 text-3xl font-semibold tracking-tight',
      h3: 'scroll-m-20 text-2xl font-semibold tracking-tight',
      h4: 'scroll-m-20 text-xl font-semibold tracking-tight',
      p: 'leading-7',
      lead: 'text-xl text-muted-foreground',
      large: 'text-lg font-semibold',
      small: 'text-sm font-medium leading-none',
      muted: 'text-sm text-muted-foreground',
    },
  },
});

