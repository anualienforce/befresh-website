"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import LaptopFrame from "@/components/LaptopFrame";
import PhoneFrame from "@/components/PhoneFrame";
import Reveal from "@/components/Reveal";
import RiseTitle from "@/components/RiseTitle";
import ScreenCrop from "@/components/ScreenCrop";
import { chapters, laptopScreens, phoneScreens, storyIntro } from "@/config/story";
import styles from "./Story.module.css";

export default function Story() {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  // The chapter crossing the middle of the viewport becomes the active one.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.index));
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.current.forEach((item) => item && observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const current = chapters[active];

  return (
    <section id="story" className={`section ${styles.section}`}>
      <div className="container">
        <RiseTitle className="section-title">{storyIntro.title}</RiseTitle>
        <Reveal delay={200}>
          <p className={styles.lead}>{storyIntro.lead}</p>
        </Reveal>

        <div className={styles.layout}>
          <div className={styles.stageColumn} aria-hidden="true">
            <div className={styles.stage}>
              {/* One index drives both devices, so they always show the same feature. */}
              <LaptopFrame screens={laptopScreens} active={active} />
              <PhoneFrame screens={phoneScreens} active={active} className={styles.phone} />
              <p key={active} className={`mono ${styles.caption}`}>
                {current.where}
              </p>
            </div>
          </div>

          <ol className={styles.chapters}>
            <span className={styles.route} aria-hidden="true" />
            {chapters.map((chapter, index) => (
              <li
                key={chapter.title}
                ref={(element) => {
                  items.current[index] = element;
                }}
                data-index={index}
                data-active={index === active}
                className={styles.chapter}
              >
                <Reveal variant="up" className={styles.body}>
                  {chapter.photo ? (
                    <div
                      className={styles.photo}
                      style={{ aspectRatio: chapter.photo.aspect }}
                    >
                      {/* Already-sized WebP files, loaded up front so they are ready before you scroll to them. */}
                      <Image
                        src={chapter.photo.src}
                        alt={chapter.photo.alt}
                        width={chapter.photo.width}
                        height={chapter.photo.height}
                        unoptimized
                        loading="eager"
                        style={{ objectPosition: chapter.photo.position }}
                      />
                    </div>
                  ) : null}

                  <ScreenCrop {...chapter.inline} className={styles.inline} />

                  <h3 className={styles.title}>{chapter.title}</h3>
                  <p className={styles.text}>{chapter.text}</p>
                  <p className={`mono ${styles.where}`}>{chapter.where}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
