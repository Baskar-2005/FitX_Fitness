import React from 'react';

interface ShinyTextProps {
  text: string;
  disabled?: boolean;
  speed?: number;
  className?: string;
  variant?: 'silver' | 'gold' | 'champagne' | 'cobalt';
}

/**
 * @react-bits/ShinyText-JS-CSS
 * High-contrast metallic shimmer sweep across text (Brushed Champagne Gold & Warm Platinum).
 */
export const ShinyText: React.FC<ShinyTextProps> = ({
  text,
  disabled = false,
  speed = 4,
  className = '',
  variant = 'silver',
}) => {
  const animationDuration = `${speed}s`;

  const variantClass =
    variant === 'gold' || variant === 'cobalt'
      ? 'rb-shiny-text-gold'
      : variant === 'champagne'
        ? 'rb-shiny-text-champagne'
        : 'rb-shiny-text-silver';

  return (
    <span
      className={`inline-block ${variantClass} ${disabled ? '' : 'rb-shiny-animate'} ${className}`}
      style={{ animationDuration }}
    >
      {text}
    </span>
  );
};
