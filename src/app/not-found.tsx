import Link from "next/link";
import styles from "./not-found.module.scss";

export default function NotFound() {
  return (
    <section className={styles.wrap}>
      <div className="container">
        <span className={styles.eyebrow}>404</span>
        <h1 className={styles.title}>Page not found</h1>
        <p className={styles.text}>The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <Link href="/" className={styles.link}>
          ← Back to home
        </Link>
      </div>
    </section>
  );
}
