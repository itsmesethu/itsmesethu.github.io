"use client";

import { type FormEvent, useRef, useState } from "react";
import { motion } from "motion/react";
import { portfolioData } from "@/lib/data";
import { RevealText } from "@/components/ui/RevealText";
import { Button } from "@/components/ui/Button";
import { fadeUp, viewportOnce } from "@/lib/motion/variants";
import { scrollToTarget } from "@/lib/lenisStore";
import styles from "./Contact.module.scss";

type Status = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const { contact, hero } = portfolioData;
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;
    setStatus("submitting");

    try {
      const response = await fetch(`https://formspree.io/f/${contact.formspreeId}`, {
        method: "POST",
        body: new FormData(formRef.current),
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setStatus("success");
        formRef.current.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.headline}>
          <motion.span
            className={styles.eyebrow}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            06 — Get in touch
          </motion.span>

          <p className={styles.prompt}>Have an idea?</p>

          <h2 className={styles.statement}>
            <RevealText text="Let's build something" as="span" className={styles.statementLine} />
            <RevealText text="meaningful." as="span" className={styles.statementLine} delay={0.15} />
          </h2>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            transition={{ delay: 0.3 }}
          >
            <Button
              variant="primary"
              arrow
              onClick={() => scrollToTarget("#contact-form")}
              cursorLabel="↓"
            >
              Get in touch
            </Button>
          </motion.div>
        </div>

        <motion.form
          id="contact-form"
          ref={formRef}
          className={styles.form}
          onSubmit={handleSubmit}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          noValidate
        >
          <div className={styles.field}>
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" autoComplete="name" required />
          </div>

          <div className={styles.field}>
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" required />
          </div>

          <div className={styles.field}>
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={5} required />
          </div>

          <input type="hidden" name="_subject" value={hero.emailSubject} />

          <div className={styles.formFooter}>
            <button type="submit" className={styles.submit} disabled={status === "submitting"}>
              {status === "submitting" ? "Sending…" : "Send message"}
            </button>

            <div role="status" aria-live="polite" className={styles.statusMessage}>
              {status === "success" && "Thanks — your message is on its way."}
              {status === "error" && "Something went wrong. Please try again."}
            </div>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
