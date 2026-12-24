export interface SprintStep {
  week: string;
  title: string;
  text: string;
  outputs?: string[];
}

export function SprintTimeline({ steps }: { steps: SprintStep[] }) {
  return (
    <ol className="relative space-y-8 border-l border-line pl-6 lg:grid lg:grid-cols-4 lg:gap-6 lg:space-y-0 lg:border-l-0 lg:pl-0">
      {steps.map((step) => (
        <li
          key={step.week}
          className="relative rounded-2xl border border-line bg-panel p-6"
        >
          <span
            aria-hidden="true"
            className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-brand-soft bg-ink lg:hidden"
          />
          <p className="type-label text-brand-soft">{step.week}</p>
          <h3 className="type-card mt-2 text-white">{step.title}</h3>
          <p className="mt-2 max-w-[65ch] text-sm text-muted">{step.text}</p>
          {step.outputs && step.outputs.length > 0 && (
            <ul className="mt-4 space-y-1.5 border-t border-line pt-4 text-sm text-muted">
              {step.outputs.map((output) => (
                <li key={output} className="flex items-start gap-2">
                  <span aria-hidden="true" className="text-brand-soft">
                    &bull;
                  </span>
                  <span>{output}</span>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}
