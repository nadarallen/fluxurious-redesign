import type { Metadata } from "next";
import { SprintTimeline } from "@/components/SprintTimeline";
import {
  Card,
  CtaBand,
  PageHero,
  Section,
  StatCard,
} from "@/components/ui";
import {
  aboutStats,
  notDoing,
  storyParagraphs,
  teamMembers,
  values,
  type ValueIconKey,
} from "@/data/about";
import { roadmap } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet the product studio behind our four-week sprints: our story, values, team, and how we ship software you own.",
};

function TeamBoardIllustration() {
  return (
    <svg
      viewBox="0 0 360 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="mx-auto w-full max-w-sm"
      aria-hidden="true"
    >
      <rect
        x="24"
        y="24"
        width="312"
        height="196"
        rx="16"
        fill="#171726"
        stroke="#2d2d42"
        strokeWidth="2"
      />
      <rect x="44" y="46" width="84" height="12" rx="6" fill="#d8b4fe" />
      <rect x="44" y="72" width="120" height="8" rx="4" fill="#2d2d42" />
      <rect
        x="44"
        y="98"
        width="80"
        height="96"
        rx="10"
        fill="#0a0a1b"
        stroke="#2d2d42"
        strokeWidth="1.5"
      />
      <rect
        x="140"
        y="98"
        width="80"
        height="96"
        rx="10"
        fill="#0a0a1b"
        stroke="#7e22ce"
        strokeWidth="1.5"
      />
      <rect
        x="236"
        y="98"
        width="80"
        height="96"
        rx="10"
        fill="#0a0a1b"
        stroke="#2d2d42"
        strokeWidth="1.5"
      />
      <rect x="56" y="114" width="56" height="8" rx="4" fill="#7c7a99" />
      <rect x="56" y="132" width="44" height="8" rx="4" fill="#2d2d42" />
      <rect x="152" y="114" width="56" height="8" rx="4" fill="#d8b4fe" />
      <rect x="152" y="132" width="48" height="8" rx="4" fill="#a855f7" />
      <rect x="248" y="114" width="56" height="8" rx="4" fill="#7c7a99" />
      <rect x="248" y="132" width="40" height="8" rx="4" fill="#2d2d42" />

      <circle
        cx="116"
        cy="238"
        r="20"
        fill="#7e22ce"
        stroke="#0a0a1b"
        strokeWidth="3"
      />
      <circle
        cx="180"
        cy="238"
        r="20"
        fill="#a855f7"
        stroke="#0a0a1b"
        strokeWidth="3"
      />
      <circle
        cx="244"
        cy="238"
        r="20"
        fill="#6b21a8"
        stroke="#0a0a1b"
        strokeWidth="3"
      />
    </svg>
  );
}

function ValueIcon({ icon }: { icon: ValueIconKey }) {
  switch (icon) {
    case "clarity":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className="h-6 w-6 text-brand-soft"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5.586a1 1 0 0 1 .707.293l5.414 5.414a1 1 0 0 1 .293.707V19a2 2 0 0 1-2 2Z"
          />
        </svg>
      );
    case "craft":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className="h-6 w-6 text-brand-soft"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Zm4 4h8m-8 4h5"
          />
        </svg>
      );
    case "speed":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className="h-6 w-6 text-brand-soft"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6v6l4 2m6-2a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z"
          />
        </svg>
      );
    case "ownership":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className="h-6 w-6 text-brand-soft"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 7a2 2 0 0 1 2 2m4 0a6 6 0 0 1-7.743 5.743L11 17H9v2H7v2H4a1 1 0 0 1-1-1v-2.586a1 1 0 0 1 .293-.707l5.964-5.964A6 6 0 1 1 21 9Z"
          />
        </svg>
      );
  }
}

export default function AboutPage() {
  const sprintSteps = roadmap.map((step) => ({
    week: `Week ${step.week}`,
    title: step.title,
    text: step.summary,
    outputs: step.outputs,
  }));

  return (
    <>
      <PageHero
        eyebrow="About"
        title="A focused product studio for small teams."
        intro="We design and build web and mobile products in fixed four-week sprints. You get weekly demos, direct access to the people building it, and full ownership of the code."
        primaryAction={{ href: "/contact", label: "Start a project" }}
        secondaryAction={{ href: "/projects", label: "See our work" }}
        illustration={<TeamBoardIllustration />}
      />

      <Section title="At a glance">
        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {aboutStats.map((stat) => (
            <StatCard
              key={stat.label}
              value={stat.value}
              label={stat.label}
              detail={stat.detail}
            />
          ))}
        </div>
      </Section>

      <Section title="Our story">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="max-w-[65ch] space-y-5 text-muted lg:col-span-7">
            {storyParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <Card className="lg:col-span-5">
            <h3 className="type-card text-white">What we don&apos;t do</h3>
            <ul className="mt-4 space-y-4">
              {notDoing.map((item) => (
                <li
                  key={item.title}
                  className="border-t border-line pt-4 first:border-t-0 first:pt-0"
                >
                  <p className="font-semibold text-white">{item.title}</p>
                  <p className="mt-1 text-sm text-muted">{item.detail}</p>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      <Section id="how-we-work" title="How we work">
        <SprintTimeline steps={sprintSteps} />
        <p className="mt-6 max-w-[65ch] text-muted">
          Small pieces such as a landing page can take 3 to 7 days. A full
          product takes one 4-week sprint.
        </p>
      </Section>

      <Section title="What we value">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <div key={value.title} className="border-t border-line pt-5">
              <ValueIcon icon={value.icon} />
              <h3 className="type-card mt-4 text-white">{value.title}</h3>
              <p className="mt-2 max-w-[65ch] text-sm text-muted">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="The team">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member) => (
            <Card key={member.role}>
              <div
                aria-hidden="true"
                className={`flex h-12 w-12 items-center justify-center rounded-full border text-sm font-semibold ${member.toneClass}`}
              >
                {member.initials}
              </div>
              <h3 className="type-card mt-4 text-white">{member.role}</h3>
              <p className="mt-1 text-xs text-muted">Name placeholder</p>
              <p className="mt-2 max-w-[65ch] text-sm text-muted">
                {member.summary}
              </p>
            </Card>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">
          Team profiles are placeholders for this assignment.
        </p>
      </Section>

      <Section>
        <CtaBand
          title="Have a product in mind?"
          text="Send a short note and you will get a direct reply, a brief call, and a fixed four-week scope."
          primaryAction={{ href: "/contact", label: "Start a project" }}
          secondaryAction={{ href: "/pricing", label: "See pricing" }}
        />
      </Section>
    </>
  );
}
