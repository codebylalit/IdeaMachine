import React from "react";
import { PencilLine, Sparkles, UploadCloud } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Drop your idea",
    description: "Tell us about your song or film.",
    bg: "bg-soft-pink",
    icon: PencilLine,
  },
  {
    number: "02",
    title: "Let AI do its thing",
    description: "Get creative, relevant YouTube metadata.",
    bg: "bg-butter-yellow",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Make it yours",
    description: "Edit, copy and publish your content.",
    bg: "bg-pastel-blue",
    icon: UploadCloud,
  },
] as const;

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="bg-cream py-12 sm:py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink/65">
            How it works
          </span>
          <h2
            id="how-it-works-heading"
            className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-ink"
          >
            Three quick steps from{" "}
            <span className="font-serif italic font-semibold">
              spark to publish.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className={`rounded-2xl ${step.bg} p-5 sm:p-6 zine-card-sm`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-pixel text-lg font-bold text-ink">
                    {step.number}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border-[1.5px] border-ink bg-white">
                    <Icon className="h-4 w-4 text-ink" strokeWidth={2.2} />
                  </span>
                </div>
                <h3 className="text-lg font-extrabold tracking-tight text-ink">
                  {step.number} — {step.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-ink/80">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
