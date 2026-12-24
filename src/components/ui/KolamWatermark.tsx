import Image from 'next/image';

interface KolamWatermarkProps {
  className?: string;
}

/**
 * Low-opacity single architectural Tamil kolam and palm watermark SVG.
 * Purely decorative background motif for heritage and menu headings.
 */
export function KolamWatermark({ className = '' }: KolamWatermarkProps) {
  return (
    <Image
      src="/brand/kolam-watermark.svg"
      alt=""
      width={600}
      height={600}
      unoptimized
      loading="lazy"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`.trim()}
    />
  );
}
