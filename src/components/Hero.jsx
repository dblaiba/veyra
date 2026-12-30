
import {
  BriefcaseBusiness,
  Folder,
  Tag,
  CalendarDays,
  Globe,
  Users,
  Layers,
} from "lucide-react";

import Container from "./Container.jsx";
import Logo, { FigureMark } from "./Logo.jsx";
import ImageSlot from "./ImageSlot.jsx";
import Reveal from "./Reveal.jsx";
import { hero } from "../data/content.js";
import styles from "./Hero.module.css";

const projectInfo = [
  {
    icon: BriefcaseBusiness,
    label: "Role",
    value: "Brand Identity & Packaging Designer",
  },
  {
    icon: Folder,
    label: "Type",
    value: "Self-Initiated Concept Project",
  },
  {
    icon: Tag,
    label: "Brand",
    value: "VÉYRA",
  },
  {
    icon: CalendarDays,
    label: "Year",
    value: "2026",
  },
  {
    icon: Globe,
    label: "Market",
    value: "International",
  },
  {
    icon: Users,
    label: "Audience",
    value: "Men, 18–40",
  },
  {
    icon: Layers,
    label: "Scope",
    value: "Brand Strategy, Logo Design, Visual Identity & Packaging",
    wide: true,
  },
];

export default function Hero() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <FigureMark className={styles.watermark} />

      <Container>
        <div className={styles.intro}>
          <h1 id="hero-title" className={styles.logoWrap}>
            <Logo size="clamp(120px, 15vw, 270px)" />
          </h1>

          <p className={styles.lead}>{hero.intro}</p>
        </div>

        <Reveal as="dl" className={styles.meta} delay={150}>
          {projectInfo.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className={`${styles.metaItem} ${item.wide ? styles.wide : ""}`}
              >
                <div className={styles.metaHeading}>
                  <Icon
                    className={styles.metaIcon}
                    size={19}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />

                  <dt>{item.label}</dt>
                </div>

                <dd>{item.value}</dd>
              </div>
            );
          })}
        </Reveal>
      </Container>

      <Reveal className={styles.banner}>
        <ImageSlot
          name="hero"
          alt="VÉYRA sports nutrition kit featuring shaker and training essentials"
          ratio="21 / 9"
          sizes="100vw"
          priority
          width={1699}
          height={1033}
        />
      </Reveal>
    </section>
  );
}
