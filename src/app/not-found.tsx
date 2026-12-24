import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="glow py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h1 className="type-hero text-white">Page not found</h1>
        <p className="type-lead mt-4 max-w-[65ch] text-muted">
          The page you are looking for may have moved or does not exist.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/projects" variant="primary">
            Browse projects
          </ButtonLink>
          <ButtonLink href="/" variant="secondary">
            Back to home
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
