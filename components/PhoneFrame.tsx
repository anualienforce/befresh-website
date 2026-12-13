import Image from "next/image";
import type { DeviceScreen } from "@/components/LaptopFrame";
import styles from "./PhoneFrame.module.css";

interface PhoneFrameProps {
  /** One or more screenshots (1080x2202). All are stacked; `active` is the one shown. */
  screens: readonly DeviceScreen[];
  active?: number;
  priority?: boolean;
  className?: string;
}

/** An Android phone with a thin bezel, punch-hole camera and side buttons. Sizes scale with its width. */
export default function PhoneFrame({ screens, active = 0, priority, className = "" }: PhoneFrameProps) {
  return (
    <div className={`${styles.phone} ${className}`}>
      <span className={`${styles.button} ${styles.power}`} aria-hidden="true" />
      <span className={`${styles.button} ${styles.volume}`} aria-hidden="true" />

      <div className={styles.body}>
        <div className={styles.screen}>
          {screens.map((screen, index) => (
            <Image
              key={screen.src}
              src={screen.src}
              alt={index === active ? screen.alt : ""}
              fill
              sizes="(max-width: 960px) 60vw, 300px"
              priority={priority && index === 0}
              className={styles.image}
              data-active={index === active}
            />
          ))}
          <span className={styles.camera} aria-hidden="true" />
          <span className={styles.glare} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
