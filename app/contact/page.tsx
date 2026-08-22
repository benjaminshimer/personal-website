import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Button from "@/components/Button";
import { MailIcon, LinkedInIcon, PinIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Benjamin Shimer, a Technical Intelligence Analyst based in Dayton, Ohio.",
  alternates: { canonical: "/contact" },
};

const CONTACT_METHODS = [
  {
    icon: MailIcon,
    label: "Email",
    value: "benjaminhshimer@gmail.com",
  },
  {
    icon: LinkedInIcon,
    label: "LinkedIn",
    value: "linkedin.com/in/benjaminshimer",
  },
  {
    icon: PinIcon,
    label: "Location",
    value: "Dayton, Ohio",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get In Touch"
        title="Contact"
        description="Open to conversations about intelligence, engineering, and technical roles supporting national security."
      />

      <section className="mx-auto max-w-xl px-6 pb-24 pt-8 sm:pb-32">
        <div className="rounded-2xl border border-white/[0.07] bg-navy-900/60 p-8 sm:p-10">
          <dl className="space-y-6">
            {CONTACT_METHODS.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-navy-800 text-signal-400">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-fog-500">
                    {label}
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-fog-100 sm:text-base">{value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-9 flex flex-col gap-3 border-t border-white/[0.07] pt-8 sm:flex-row">
            <Button
              href="mailto:benjaminhshimer@gmail.com"
              icon={<MailIcon className="h-4 w-4" />}
              className="flex-1"
            >
              Email Me
            </Button>
            <Button
              href="https://www.linkedin.com/in/benjaminshimer/"
              variant="secondary"
              external
              icon={<LinkedInIcon className="h-4 w-4" />}
              className="flex-1"
            >
              Connect on LinkedIn
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
