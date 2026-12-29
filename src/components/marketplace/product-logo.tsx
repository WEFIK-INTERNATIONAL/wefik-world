import { SafeImage } from '@/components/ui/safe-image';

/** A product's own mark on a white app-icon tile. Decorative: the name is always printed next to it. */
export function ProductLogo({ src, size }: { src: string; size: number }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[22%] bg-[var(--logo-tile)] border border-[var(--rail)]"
      style={{ width: size, height: size }}
    >
      <SafeImage src={src} alt="" width={size} height={size} className="w-[76%] h-[76%] object-contain" />
    </span>
  );
}
