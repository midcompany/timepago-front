import { Loader2 } from 'lucide-react';
import { tv } from 'tailwind-variants';

const loadingVariants = tv({
  slots: {
    container: 'flex items-center justify-center',
    content: 'text-center space-y-4',
    spinner: 'animate-spin',
    text: 'text-muted-foreground',
  },
  variants: {
    size: {
      sm: {
        spinner: 'h-6 w-6',
        text: 'text-sm',
      },
      md: {
        spinner: 'h-10 w-10',
        text: 'text-base',
      },
      lg: {
        spinner: 'h-12 w-12',
        text: 'text-lg',
      },
    },
    fullScreen: {
      true: {
        container: 'min-h-screen',
      },
      false: {
        container: 'py-8',
      },
    },
  },
  defaultVariants: {
    size: 'md',
    fullScreen: false,
  },
});

interface LoadingStateProps {
  message?: string;
  size?: 'sm' | 'md' | 'lg';
  fullScreen?: boolean;
}

export function LoadingState({ 
  message = 'Carregando...', 
  size = 'md',
  fullScreen = false 
}: LoadingStateProps) {
  const { container, content, spinner, text } = loadingVariants({ size, fullScreen });

  return (
    <div className={container()}>
      <div className={content()}>
        <Loader2 className={spinner()} />
        <p className={text()}>{message}</p>
      </div>
    </div>
  );
}

