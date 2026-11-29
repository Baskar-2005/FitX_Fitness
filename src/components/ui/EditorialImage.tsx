import React, { useState } from 'react';
import { Compass } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  figureCaption?: string;
  figureNumber?: string;
  priority?: boolean;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  className = '',
  containerClassName = '',
  figureCaption,
  figureNumber,
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`group relative overflow-hidden ${containerClassName}`}>
      {!hasError && src ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover transition-transform duration-700 ease-out ${className}`}
        />
      ) : (
        <div className="w-full h-full min-h-[260px] bg-gradient-to-br from-[#090807] via-[#110F0D] to-[#1F1B17] flex flex-col items-center justify-center p-8 text-center border border-white/10">
          <Compass className="w-8 h-8 text-[#E6C378] mb-3 stroke-[1.25]" />
          <p className="font-num text-xs uppercase tracking-[0.18em] text-white">
            FIT X ARCHITECTURAL PLATE
          </p>
          <p className="text-xs text-[#9E9589] mt-1 max-w-xs">{alt}</p>
        </div>
      )}
      {(figureNumber || figureCaption) && (
        <figcaption className="mt-2.5 flex items-baseline justify-between gap-4 text-xs text-[#9E9589]">
          {figureNumber && (
            <span className="font-num uppercase tracking-[0.14em] text-[#E6C378] shrink-0">
              {figureNumber}
            </span>
          )}
          {figureCaption && (
            <span className="font-editorial italic text-[#D6CFC2] text-right">
              {figureCaption}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
};
