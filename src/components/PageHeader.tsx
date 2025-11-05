import { tv } from 'tailwind-variants';

const pageHeaderVariants = tv({
  slots: {
    container: 'space-y-1',
    title: 'text-3xl font-bold tracking-tight',
    description: 'text-muted-foreground',
  },
});

interface PageHeaderProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
}

export function PageHeader({ title, description, icon }: PageHeaderProps) {
  const { container, title: titleClass, description: descClass } = pageHeaderVariants();

  return (
    <div className={container()}>
      <h2 className={titleClass()}>
        {icon && <span className="inline-flex items-center gap-2">{icon}</span>}
        {title}
      </h2>
      {description && <p className={descClass()}>{description}</p>}
    </div>
  );
}

