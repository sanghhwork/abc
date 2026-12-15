import { useState } from 'react';

interface BotanicalImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function BotanicalImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
}: BotanicalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-secondary-container/70 via-surface-container to-primary-fixed/50 text-primary p-6 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-4xl text-primary/70 mb-2">
          eco
        </span>
        <span className="font-headline text-lg font-semibold text-primary">
          {fallbackLabel ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
