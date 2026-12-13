import Image from "next/image";
import styles from "./LaptopFrame.module.css";

export interface DeviceScreen {
  src: string;
  alt: string;
}

interface LaptopFrameProps {
  /** One or more screenshots (1580x889). All are stacked; `active` is the one shown. */
  screens: readonly DeviceScreen[];
  active?: number;
  priority?: boolean;
  className?: string;
}

/** A laptop with a thin bezel, webcam and base. Sizes scale with its width. */
export default function LaptopFrame({ screens, active = 0, priority, className = "" }: LaptopFrameProps) {
  return (
    <div className={`${styles.laptop} ${className}`}>
      <div className={styles.lid}>
        <span className={styles.camera} aria-hidden="true" />
        <div className={styles.screen}>
          {screens.map((screen, index) => (
            <Image
              key={screen.src}
              src={screen.src}
              alt={index === active ? screen.alt : ""}
              fill
              sizes="(max-width: 960px) 92vw, 720px"
              priority={priority && index === 0}
              className={styles.image}
              data-active={index === active}
            />
          ))}
        </div>
      </div>
      <div className={styles.base} aria-hidden="true">
        <span className={styles.notch} />
      </div>
    </div>
  );
}
