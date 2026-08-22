import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch to discuss intelligence analysis, defense technology, radar systems, engineering, and professional opportunities.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get In Touch"
        title="Contact"
        description="Interested in discussing intelligence analysis, defense technology, radar systems, engineering, or professional opportunities? Send a message below."
      />

      <section className="mx-auto max-w-2xl px-6 pb-24 pt-8 sm:pb-32">
        <ContactForm />
      </section>
    </>
  );
}
