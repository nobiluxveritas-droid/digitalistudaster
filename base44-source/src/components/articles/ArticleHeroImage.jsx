import React from 'react';
import ScrollParallaxImage from './ScrollParallaxImage';

/**
 * Cikk hero-kép komponens.
 * Nagyobb, lassabb parallax mozgás: max 40-60px asztalon, 20-25px mobilon.
 * Csak a képréteg mozog — a cím, kategória, leírás és olvasási idő érintetlen.
 * eager betöltés (fetchpriority high).
 */
export default function ArticleHeroImage({
  src,
  alt,
  aspectRatio = '16:9',
  className = '',
}) {
  return (
    <ScrollParallaxImage
      src={src}
      alt={alt}
      aspectRatio={aspectRatio}
      maxOffset={50}
      maxOffsetMobile={25}
      scale={1.1}
      scaleMobile={1.05}
      overflowPercent={130}
      eager
      className={className}
    />
  );
}