import Image from "next/image";
import Button from "@/components/Button";
import StatusReadout from "@/components/StatusReadout";
import AnimatedBackground from "@/components/AnimatedBackground";
import { LinkedInIcon, MailIcon } from "@/components/icons";

const INTERESTS = [
  "Radar Signal Processing",
  "RF Engineering",
  "Electronic Warfare",
  "Remote Sensing",
  "Space Surveillance",
  "Missile Defense",
  "Intelligence Analysis",
  "Decision Science",
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden px-6 pb-20 pt-20 sm:pb-28 sm:pt-28">
        <AnimatedBackground />

        <div className="relative mx-auto flex max-w-5xl flex-col items-center text-center">
          <div className="animate-fade-up">
            <Image
              src="/headshot-placeholder.svg"
              alt="Placeholder professional headshot of Benjamin Shimer"
              width={128}
              height={128}
              priority
              className="mx-auto h-28 w-28 rounded-full border border-white/10 shadow-[0_0_0_6px_rgba(59,130,246,0.06)] sm:h-32 sm:w-32"
            />
          </div>

          <h1
            className="animate-fade-up mt-8 text-balance font-display text-4xl font-semibold tracking-tight text-fog-100 sm:text-6xl"
            style={{ animationDelay: "80ms" }}
          >
            Benjamin Shimer
          </h1>

          <p
            className="animate-fade-up mt-3 text-balance text-lg font-medium text-signal-400 sm:text-xl"
            style={{ animationDelay: "140ms" }}
          >
            Technical Intelligence Analyst
          </p>

          <p
            className="animate-fade-up mt-5 max-w-2xl text-balance text-base font-medium text-fog-200 sm:text-xl"
            style={{ animationDelay: "190ms" }}
          >
            Translating complex problems into decisions that matter.
          </p>

          <div
            className="animate-fade-up mt-10 flex flex-col items-center gap-3 sm:flex-row"
            style={{ animationDelay: "240ms" }}
          >
            <Button href="/contact" variant="secondary" icon={<MailIcon className="h-4 w-4" />}>
              Contact Me
            </Button>
            <Button
              href="https://www.linkedin.com/in/benjaminshimer/"
              variant="ghost"
              external
              icon={<LinkedInIcon className="h-4 w-4" />}
            >
              LinkedIn
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-20 sm:pb-28" aria-labelledby="interests-heading">
        <div className="rounded-2xl border border-white/[0.07] bg-navy-900/60 p-6 sm:p-8">
          <StatusReadout label="Technical Interests" className="justify-center" />
          <h2 id="interests-heading" className="sr-only">
            Technical Interests
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {INTERESTS.map((interest) => (
              <span
                key={interest}
                className="rounded-full border border-white/[0.08] bg-navy-800/80 px-3 py-1.5 text-sm text-fog-300"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
