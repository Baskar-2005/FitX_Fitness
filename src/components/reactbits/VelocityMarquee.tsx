import React from 'react';

interface VelocityMarqueeProps {
  items: string[];
  className?: string;
}

/**
 * React Bits / Magic UI kinetic marquee strip in Volcanic Basalt & Champagne Gold.
 */
export const VelocityMarquee: React.FC<VelocityMarqueeProps> = ({
  items,
  className = '',
}) => {
  const repeated = [...items, ...items, ...items];

  return (
    <div
      className={`relative overflow-hidden border-y border-white/10 bg-[#110F0D] py-3.5 select-none ${className}`}
    >
      <div className="rb-marquee-track flex items-center gap-10 whitespace-nowrap font-num text-xs uppercase tracking-[0.22em] text-[#9E9589]">
        {repeated.map((item, idx) => (
          <React.Fragment key={idx}>
            <span className="text-[#FAF8F5]/90 hover:text-[#E6C378] transition-colors">
              {item}
            </span>
            <span aria-hidden="true" className="text-[#D4A853]">
              ✦
            </span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
