import Image from "next/image";
import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";
import RiseTitle from "@/components/RiseTitle";
import styles from "./PageHeader.module.css";

interface PageHeaderProps {
  tag: string;
  title: string;
  lead: string;
  photo: string;
  children?: ReactNode;
}

/** The rounded photo panel that opens the inner pages. */
export default function PageHeader({ tag, title, lead, photo, children }: PageHeaderProps) {
  return (
    <section className={styles.wrap}>
      <div className={styles.panel}>
        <Image src={photo} alt="" fill priority sizes="100vw" className={styles.photo} />
        <p className={styles.badge}>{tag}</p>
        <RiseTitle as="h1" className={styles.title}>
          {title}
        </RiseTitle>
        <Reveal delay={250}>
          <p className={styles.lead}>{lead}</p>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
