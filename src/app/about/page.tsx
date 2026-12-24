import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { SprintTimeline } from "@/components/SprintTimeline";
import styles from "@/components/about/about.module.css";
import { Portrait } from "@/components/about/Portrait";
import { StoryText } from "@/components/about/StoryText";
import { RiseText } from "@/components/effects/RiseText";
import { HeroShell } from "@/components/effects/HeroShell";
import { StudioScene } from "@/components/about/StudioScene";
import { ButtonLink, CtaBand, Section, StatCard } from "@/components/ui";
import {
  aboutStats,
  notDoing,
  storyParagraphs,
  teamMembers,
  values,
  weekReviews,
} from "@/data/about";
import { roadmap } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet the product studio behind our four-week sprints: our story, values, team, and how we ship software you own.",
};

const sprintSteps = roadmap.map((step, index) => ({
  week: `Week ${step.week}`,
  theme: step.theme,
  title: step.title,
  text: step.summary,
  outputs: step.outputs,
  review: weekReviews[index],
}));

const [lead, ...story] = storyParagraphs;

export default function AboutPage() {
  return (
    <>
      <HeroShell>
      <section className="pt-12 pb-16 md:pt-16 md:pb-24">
        <div className="mx-auto grid max-w-[76rem] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6">
            <h1 className="type-hero max-w-[12ch] text-ink">
              <RiseText text="A focused product studio for small teams." />
            </h1>
            <p className="type-lead mt-7 max-w-[48ch] text-muted">
              We design and build web and mobile products in fixed four-week sprints. You get weekly
              demos, direct access to the people building it, and full ownership of the code.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Start a project</ButtonLink>
              <ButtonLink href="/projects" variant="secondary">
                See our work
              </ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-6 lg:-mr-6">
            <StudioScene className="mx-auto h-auto w-full max-w-2xl" />
          </div>
        </div>
      </section>
      </HeroShell>

      <section aria-labelledby="glance">
        <div className="mx-auto max-w-[76rem] px-5 sm:px-8">
          <h2 id="glance" className="sr-only">
            At a glance
          </h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,9rem),1fr))] border-y border-line-strong/45 lg:grid-cols-4">
            {aboutStats.map((stat, index) => (
              <div
                key={stat.label}
                data-reveal
                style={{ "--i": index } as React.CSSProperties}
                className={`py-7 lg:py-11 [&>div]:border-t-0 [&>div]:pt-0 ${
                  index % 2 === 1 ? "border-l border-line pl-5" : "pr-4 lg:pr-6"
                } ${index > 1 ? "max-lg:border-t max-lg:border-line" : ""} ${
                  index > 0 ? "lg:border-l lg:border-line lg:pl-8" : ""
                }`}
              >
                <StatCard value={stat.value} label={stat.label} detail={stat.detail} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section title="Our story">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <StoryText
              text={lead}
              className="font-display text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.25] font-medium tracking-[-0.02em]"
            />
          </div>
          <div className="lg:col-span-5 lg:pt-2">
            <div data-reveal className="space-y-5 text-muted">
              {story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <h3 data-reveal className="type-card mt-12 text-ink">
              What we don&apos;t do
            </h3>
            <ul className="mt-5 border-b border-line">
              {notDoing.map((item, index) => (
                <li
                  key={item.title}
                  data-reveal
                  style={{ "--i": index } as React.CSSProperties}
                  className="flex gap-4 border-t border-line py-5"
                >
                  <Icon name="close" className="mt-1 h-5 w-5 shrink-0 text-gold" />
                  <div className="min-w-0">
                    <p className="font-semibold text-ink">{item.title}</p>
                    <p className="mt-1 text-sm text-muted">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="how-we-work" tone="paper">
        <div className="max-w-[62ch]">
          <h2 className="type-title text-ink">How we work</h2>
          <p className="type-lead mt-3 text-muted">
            Small pieces such as a landing page can take 3 to 7 days. A full product takes one{" "}
            <span className="whitespace-nowrap">4-week</span> sprint.
          </p>
        </div>
        <div className="pt-14 md:pt-20">
          <SprintTimeline steps={sprintSteps} companion />
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-40 motion-reduce:static">
              <h2 className="type-title text-ink">What we value</h2>
              <p className="type-lead mt-5 max-w-[34ch] text-muted">
                Four habits that shape every sprint, from the first call to the final handover.
              </p>
              <span aria-hidden="true" className="foil mt-8 block h-1 w-24 rounded-full" />
            </div>
          </div>
          <ul className="lg:col-span-7">
            {values.map((value) => (
              <li
                key={value.title}
                data-reveal
                className="flex flex-col gap-6 border-t border-line py-10 first:border-line-strong sm:flex-row sm:gap-8 lg:min-h-64 lg:py-14"
              >
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-gold-mid bg-paper text-gold">
                  <Icon name={value.icon} className="h-7 w-7" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-[clamp(1.5rem,2.6vw,2.25rem)] leading-tight font-semibold tracking-tight text-ink">
                    {value.title}
                  </h3>
                  <p className="type-lead mt-4 max-w-[44ch] text-muted">{value.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section title="The team" tone="paper">
        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:pb-14">
          {teamMembers.map((member, index) => (
            <li
              key={member.role}
              data-reveal
              style={{ "--i": index } as React.CSSProperties}
              className={index % 2 === 1 ? "lg:relative lg:top-14" : ""}
            >
              <article
                tabIndex={0}
                aria-labelledby={`team-${member.portrait}`}
                className={`${styles.member} -m-2 h-[calc(100%+1rem)] rounded-[2rem] p-2`}
              >
                <div className={`${styles.tile} overflow-hidden rounded-3xl border border-line bg-canvas p-3 shadow-warm`}>
                  <Portrait kind={member.portrait} className="mx-auto h-auto w-full max-w-72" />
                </div>
                <h3 id={`team-${member.portrait}`} className="type-card mt-6 text-ink">
                  {member.role}
                </h3>
                <p className="mt-2 text-sm font-semibold text-gold">Name placeholder</p>
                <p className="mt-3 text-[0.9375rem] text-muted">{member.summary}</p>
                <p className={`${styles.sprintLine} mt-4 border-t border-line-strong/50 pt-4 text-[0.9375rem] text-ink`}>
                  {member.sprint}
                </p>
              </article>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm text-muted">Team profiles are placeholders for this assignment.</p>
      </Section>

      <Section>
        <div data-reveal>
          <CtaBand
            title="Have a product in mind?"
            text="Send a short note and you will get a direct reply, a brief call, and a fixed four-week scope."
            primaryAction={{ href: "/contact", label: "Start a project" }}
            secondaryAction={{ href: "/pricing", label: "See pricing" }}
          />
        </div>
      </Section>
    </>
  );
}
