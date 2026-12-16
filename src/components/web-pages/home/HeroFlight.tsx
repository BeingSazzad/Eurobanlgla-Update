import Image from "next/image";
import styles from "./HeroFlight.module.css";

export default function HeroFlight() {
  return (
    <Image
      src="/assets/home-alt/airliner.webp"
      alt=""
      width={960}
      height={320}
      loading="eager"
      className={styles.airliner}
    />
  );
}
