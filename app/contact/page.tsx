import type { Metadata } from "next";
import ContactAside from "@/components/contact/ContactAside";
import SecureContactForm from "@/components/contact/SecureContactForm";
import InteriorPageShell from "@/components/site/InteriorPageShell";
import Reveal from "@/components/site/Reveal";

export const metadata: Metadata = {
  title: "Contact | Benjamin H. Shimer",
  description: "Contact Benjamin H. Shimer for professional inquiries, technical discussion, collaboration, or networking.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <InteriorPageShell>
      <section className="mx-auto w-full max-w-[1500px] px-5 pb-24 pt-[150px] text-white sm:px-6 sm:pb-28 md:px-10 lg:px-20 lg:pb-36 lg:pt-[165px]">
        <Reveal className="mb-12 text-center sm:mb-14 lg:mb-16">
          <div className="font-mono text-[10px] tracking-[0.18em] text-white/[0.30]">CONTACT</div>
          <h1 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-white/[0.96] sm:text-4xl md:text-5xl lg:text-6xl">Contact Me</h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-[1.8] text-white/[0.55] sm:text-base">Have something in mind? Send a message and let&apos;s connect.</p>
        </Reveal>
        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:gap-10 lg:grid-cols-[420px_1fr] lg:gap-12">
          <Reveal direction="left"><ContactAside /></Reveal>
          <Reveal direction="right"><div className="glass-panel rounded-[28px] p-5 md:rounded-[34px] md:p-8"><div className="mb-7 border-b border-white/10 pb-6"><div className="font-mono text-[10px] tracking-[0.16em] text-white/[0.30]">SECURE MESSAGE</div><h2 className="mt-3 text-[24px] font-semibold tracking-[-0.025em] text-white/[0.92] md:text-[30px]">Send a Message</h2><p className="mt-3 max-w-xl text-[12px] leading-[1.75] text-white/[0.38]">Complete the form below. Your email is used only so I can reply to your message.</p></div><SecureContactForm /></div></Reveal>
        </div>
      </section>
    </InteriorPageShell>
  );
}
