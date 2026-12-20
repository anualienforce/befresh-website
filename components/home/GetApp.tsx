import { site } from "@/config/site";
import styles from "./GetApp.module.css";

// TODO: replace with the real installer and Play Store links when they exist.
const request = `mailto:${site.email}?subject=${encodeURIComponent("Please send me the Pomario app")}`;

export default function GetApp() {
  return (
    <section id="get" className={styles.wrap}>
      <div className={styles.panel}>
        <h2 className={styles.title}>Put your next container in Pomario.</h2>
        <p className={styles.text}>Ask us for the app and we will help you set it up on Android or Windows.</p>
        <div className={styles.actions}>
          <a href={request} className="btn btn-light">
            Ask for the app
          </a>
          <a href={site.phoneHref} className="btn btn-ghost">
            Call {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
