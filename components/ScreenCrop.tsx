import Image from "next/image";
import styles from "./ScreenCrop.module.css";

interface ScreenCropProps {
  src: string;
  alt: string;
  /** Pixel size of the source image. */
  size: { width: number; height: number };
  /** The region to show, in source pixels. */
  box: { x: number; y: number; width: number; height: number };
  className?: string;
}

/**
 * Shows one region of a screenshot, zoomed to fill its box. Served unoptimized
 * so the zoomed detail stays crisp (the sources are already small WebP files).
 */
export default function ScreenCrop({ src, alt, size, box, className = "" }: ScreenCropProps) {
  return (
    <div
      className={`${styles.crop} ${className}`}
      style={{ aspectRatio: `${box.width} / ${box.height}` }}
    >
      <Image
        src={src}
        alt={alt}
        width={size.width}
        height={size.height}
        unoptimized
        loading="eager"
        style={{
          width: `${(size.width / box.width) * 100}%`,
          transform: `translate(${(-box.x / size.width) * 100}%, ${(-box.y / size.height) * 100}%)`,
        }}
      />
    </div>
  );
}
