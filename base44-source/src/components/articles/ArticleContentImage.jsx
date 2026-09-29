import React from 'react';
import ScrollParallaxImage from './ScrollParallaxImage';

/**
 * Cikken belüli kép komponens váltakozó parallax mintával.
 *
 * Váltakozó rendszer (index alapján):
 * - 1. kép (index % 3 === 0): teljes parallax, maxOffset 60px, scale 1.08
 * - 2. kép (index % 3 === 1): kisebb amplitúdó, maxOffset 35px, scale 1.06
 * - 3. kép (index % 3 === 2): finom mozgás, maxOffset 20px, scale 1.04
 *
 * Infografikák (isInfographic): csak 15px finom mozgás, minimális nagyítás,
 * kevesebb overflow az álló képek levágásának elkerülésére.
 */
const PATTERNS = [
  { maxOffset: 60, scale: 1.08 },   // 1. kép: teljes
  { maxOffset: 35, scale: 1.06 },   // 2. kép: kisebb, lassabb
  { maxOffset: 20, scale: 1.04 },    // 3. kép: finom
];

export default function ArticleContentImage({
  src,
  alt,
  aspectRatio = '4:3',
  index = 0,
  isInfographic = false,
  eager = false,
  className = '',
}) {
  if (isInfographic) {
    return (
      <ScrollParallaxImage
        src={src}
        alt={alt}
        aspectRatio={aspectRatio}
        maxOffset={15}
        maxOffsetMobile={12}
        scale={1.02}
        scaleMobile={1.02}
        overflowPercent={108}
        eager={eager}
        className={className}
      />
    );
  }

  const pattern = PATTERNS[index % 3] || PATTERNS[2];

  return (
    <ScrollParallaxImage
      src={src}
      alt={alt}
      aspectRatio={aspectRatio}
      maxOffset={pattern.maxOffset}
      maxOffsetMobile={Math.round(pattern.maxOffset * 0.45)}
      scale={pattern.scale}
      scaleMobile={Math.min(pattern.scale, 1.04)}
      overflowPercent={120}
      eager={eager}
      className={className}
    />
  );
}