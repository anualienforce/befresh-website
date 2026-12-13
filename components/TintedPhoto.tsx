import Image from "next/image";
import styles from "./TintedPhoto.module.css";

interface TintedPhotoProps {
  src: string;
  /** CSS object-position, to choose which part of the photo shows. */
  position?: string;
  priority?: boolean;
}

/** A photo blended into the blue band behind it, so it reads as a tint rather than a picture. */
export default function TintedPhoto({ src, position = "60% 50%", priority }: TintedPhotoProps) {
  return (
    <div className={styles.photo} aria-hidden="true">
      <Image
        src={src}
        alt=""
        fill
        sizes="100vw"
        priority={priority}
        style={{ objectPosition: position }}
      />
    </div>
  );
}
