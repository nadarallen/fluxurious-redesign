import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { SupportScene } from "@/components/support/SupportScene";
import { contact } from "@/data/site";
import styles from "./contact.module.css";

const links = [
  { ...contact.whatsapp, icon: "chat" as const, external: true },
  { ...contact.email, icon: "mail" as const, external: false },
  { ...contact.phone, icon: "phone" as const, external: false },
];

export function ContactSection() {
  return (
    <section className="py-[72px] md:py-32" aria-labelledby="contact-title">
      <div className={`${styles.layout} mx-auto max-w-[76rem] px-5 sm:px-8`}>
        <div className={styles.aside} data-reveal>
          <h2 id="contact-title" className="type-title text-ink">
            Tell us what you are building
          </h2>
          <ul className={styles.links}>
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <span className={styles.icon}>
                    <Icon name={link.icon} className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-[42ch] text-sm text-muted">
            These are Fluxurious Tech&apos;s own details. Messages go to them, not to this demo.
          </p>
          <SupportScene
            className="mt-10 h-[17rem] w-full sm:h-[22rem] lg:h-[23rem]"
            label="Someone from the studio with a headset waves from a phone, ready to take your call"
          />
        </div>
        <div className="min-w-0" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
