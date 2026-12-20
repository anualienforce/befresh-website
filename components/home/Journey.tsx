import Image from "next/image";
import LaptopFrame from "@/components/LaptopFrame";
import PhoneFrame from "@/components/PhoneFrame";
import { chapters, laptopScreens, phoneScreens } from "@/config/story";
import styles from "./Journey.module.css";

export default function Journey() {
  return (
    <section id="journey" className={`section ${styles.section}`}>
      <div className="container">
        <p className="tag">How it works</p>
        <h2 className="section-title">The same container, screen by screen.</h2>

        <div className={styles.stack}>
          {chapters.map((chapter, index) => (
            <article
              key={chapter.title}
              className={styles.card}
              style={{ "--i": index } as React.CSSProperties}
            >
              <div className={styles.copy}>
                <p className={styles.number}>0{index + 1}</p>
                <h3 className={styles.title}>{chapter.title}</h3>
                <p className={styles.text}>{chapter.text}</p>
                <ul className={styles.chips}>
                  {chapter.where.split(", ").map((place) => (
                    <li key={place}>{place}</li>
                  ))}
                </ul>
              </div>

              <div className={styles.visual}>
                {chapter.photo && (
                  <Image
                    src={chapter.photo.src}
                    alt=""
                    fill
                    sizes="(max-width: 900px) 100vw, 700px"
                    className={styles.photo}
                  />
                )}
                <div className={styles.devices}>
                  <LaptopFrame screens={[laptopScreens[index]]} />
                  <PhoneFrame screens={[phoneScreens[index]]} className={styles.phone} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
