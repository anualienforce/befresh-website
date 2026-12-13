"use client";

import { useState } from "react";
import LaptopFrame from "@/components/LaptopFrame";
import PhoneFrame from "@/components/PhoneFrame";
import RiseTitle from "@/components/RiseTitle";
import { CheckIcon } from "@/components/icons";
import styles from "./Devices.module.css";

type DeviceId = "android" | "windows";

const devices = {
  android: {
    label: "Android",
    heading: "On the move",
    points: [
      "Enter a bill or check a rate at the market or the port",
      "Bottom tabs for Home, Bill, Analytics and Profile",
      "Syncs with the Windows app on the same account",
    ],
    screens: [
      { src: "/screens/android-home.webp", alt: "Android home screen", caption: "Home" },
      { src: "/screens/android-management.webp", alt: "Android management grid", caption: "Management" },
      { src: "/screens/android-billing.webp", alt: "Android billing screen", caption: "Bill" },
    ],
  },
  windows: {
    label: "Windows",
    heading: "At the desk",
    points: [
      "A side menu and wide screens for long sessions in the office",
      "Export to Excel and print from the desk",
      "Syncs with the Android app on the same account",
    ],
    screens: [
      { src: "/screens/desktop-billing.webp", alt: "Windows billing screen", caption: "Bill" },
      { src: "/screens/desktop-home.webp", alt: "Windows home screen", caption: "Home" },
      { src: "/screens/desktop-cold.webp", alt: "Windows cold storage ledger", caption: "Cold storage" },
    ],
  },
} as const;

const ids = Object.keys(devices) as DeviceId[];

export default function Devices() {
  const [active, setActive] = useState<DeviceId>("android");
  const device = devices[active];

  return (
    <section id="devices" className={`section ${styles.section}`}>
      <div className="container">
        <RiseTitle className={`section-title ${styles.title}`}>
          Android for the road, Windows for the desk
        </RiseTitle>

        <div className={styles.tabs} role="tablist" aria-label="Choose a device">
          {/* The highlight slides between the two tabs. */}
          <span
            className={styles.indicator}
            style={{ transform: `translateX(${ids.indexOf(active) * 100}%)` }}
            aria-hidden="true"
          />
          {ids.map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={active === id}
              aria-controls="device-panel"
              className={styles.tab}
              onClick={() => setActive(id)}
            >
              {devices[id].label}
            </button>
          ))}
        </div>

        <div
          id="device-panel"
          role="tabpanel"
          aria-labelledby={`tab-${active}`}
          className={styles.panel}
          key={active}
        >
          <div className={styles.copy}>
            <h3 className={styles.heading}>{device.heading}</h3>
            <ul className={styles.points}>
              {device.points.map((point) => (
                <li key={point}>
                  <CheckIcon width={18} height={18} />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className={active === "android" ? styles.phones : styles.windows}>
            {device.screens.map((screen, index) => (
              <figure
                key={screen.src}
                className={styles.figure}
                style={{ animationDelay: `${index * 120}ms` }}
              >
                {active === "android" ? (
                  <PhoneFrame screens={[screen]} />
                ) : (
                  <LaptopFrame screens={[screen]} />
                )}
                <figcaption className="mono">{screen.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
