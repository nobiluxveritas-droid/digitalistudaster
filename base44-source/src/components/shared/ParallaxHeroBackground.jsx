import React from 'react';
import { useParallax } from '../../hooks/useParallax';

/**
 * Full-bleed parallax background for hero sections.
 * The image is 125% tall (centered with -12.5% top) so it can shift
 * up to ~12.5% of its height without showing gaps.
 *
 * Text and CTAs stay in a separate z-layer - they never move.
 *
 * @param {string} src - Image URL
 * @param {string} alt - Alt text (usually empty for decorative)
 * @param {number} speed - Parallax intensity (default 0.08 = subtle)
 * @param {object} overlayStyle - Style for the overlay div (gradient, etc.)
 * @param {object} imgStyle - Extra styles for the image
 * @param {string} imgClassName - Extra classes for the image
 */
export default function ParallaxHeroBackground({
  src,
  alt = '',
  speed = 0.08,
  overlayStyle = null,
  imgStyle = {},
  imgClassName = '',
}) {
  const ref = useParallax(speed);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <img
        ref={ref}
        src={src}
        alt={alt}
        className={`w-full h-[125%] object-cover will-change-transform ${imgClassName}`}
        style={{ position: 'absolute', top: '-12.5%', left: 0, ...imgStyle }}
      />
      {overlayStyle && (
        <div className="absolute inset-0" style={overlayStyle} />
      )}
    </div>
  );
}