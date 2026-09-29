import React from 'react';
import { useParallax } from '../../hooks/useParallax';

/**
 * Parallax image for contained image blocks (not full-bleed heroes).
 * The container clips overflow; the image is 125% tall and shifts subtly on scroll.
 *
 * @param {string} src - Image URL
 * @param {string} alt - Alt text
 * @param {number} speed - Parallax intensity (default 0.1)
 * @param {string} className - Classes for the container
 * @param {string} imgClassName - Extra classes for the image
 * @param {object} style - Style for the container
 * @param {React.ReactNode} children - Optional overlay content (badges, gradients)
 */
export default function ParallaxImage({
  src,
  alt = '',
  speed = 0.1,
  className = '',
  imgClassName = '',
  style = {},
  children = null,
}) {
  const ref = useParallax(speed);

  return (
    <div className={`relative overflow-hidden ${className}`} style={style}>
      <img
        ref={ref}
        src={src}
        alt={alt}
        className={`absolute left-0 w-full h-[125%] object-cover will-change-transform ${imgClassName}`}
        style={{ top: '-12.5%' }}
      />
      {children}
    </div>
  );
}