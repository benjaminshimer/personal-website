"use client";

import { useActionState, useState } from "react";
import Button from "@/components/Button";
import { submitContact, type ContactActionState } from "@/app/contact/actions";

const initialState: ContactActionState = {
  success: false,
  message: "",
};

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [state, formAction] = useActionState(submitContact, initialState);

  return (
    <form
        action={async (formData) => {
          setIsSubmitting(true);
          await formAction(formData);
          setIsSubmitting(false);
        }}
        className="secure-contact-form"
        noValidate
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm text-white/55">
            <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">Name</span>
            <input
              name="name"
              type="text"
              autoComplete="name"
              aria-invalid={Boolean(state.errors?.name)}
              className="w-full rounded-2xl border border-white/15 bg-black/20 px-3.5 py-4 text-white outline-none transition placeholder:text-white/30 focus:border-white focus:ring-1 focus:ring-white/30"
            />
            {state.errors?.name ? <span className="field-error">{state.errors.name}</span> : null}
          </label>

          <label className="block text-sm text-white/55">
            <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">Email</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              aria-invalid={Boolean(state.errors?.email)}
              className="w-full rounded-2xl border border-white/15 bg-black/20 px-3.5 py-4 text-white outline-none transition placeholder:text-white/30 focus:border-white focus:ring-1 focus:ring-white/30"
            />
            {state.errors?.email ? <span className="field-error">{state.errors.email}</span> : null}
          </label>
        </div>

        <label className="block text-sm text-white/55">
          <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">Subject</span>
          <input
            name="subject"
            type="text"
            aria-invalid={Boolean(state.errors?.subject)}
            className="w-full rounded-2xl border border-white/15 bg-black/20 px-3.5 py-4 text-white outline-none transition placeholder:text-white/30 focus:border-white focus:ring-1 focus:ring-white/30"
          />
          {state.errors?.subject ? <span className="field-error">{state.errors.subject}</span> : null}
        </label>

        <label className="block text-sm text-white/55">
          <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">Reason for Contact</span>
          <select
            name="reason"
            defaultValue=""
            className="w-full rounded-2xl border border-white/15 bg-black/20 px-3.5 py-4 text-white outline-none transition focus:border-white focus:ring-1 focus:ring-white/30"
          >
            <option value="" disabled>Select a reason</option>
            <option value="Professional opportunity">Professional opportunity</option>
            <option value="Networking">Networking</option>
            <option value="Project question">Project question</option>
            <option value="General message">General message</option>
            <option value="Other">Other</option>
          </select>
        </label>

        <label className="block text-sm text-white/55">
          <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">Message</span>
          <textarea
            name="message"
            rows={6}
            aria-invalid={Boolean(state.errors?.message)}
            className="w-full resize-none rounded-2xl border border-white/15 bg-black/20 px-3.5 py-4 text-white outline-none transition placeholder:text-white/30 focus:border-white focus:ring-1 focus:ring-white/30"
          />
          {state.errors?.message ? <span className="field-error">{state.errors.message}</span> : null}
        </label>

        <input name="website" type="text" tabIndex={-1} autoComplete="off" className="hidden" />

        {state.message ? (
          <p role={state.success ? "status" : "alert"} aria-live="polite">
            {state.success ? "Message sent successfully." : state.message}
          </p>
        ) : null}

        <div className="flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Button type="submit" disabled={isSubmitting} className="sm:flex-1">
            {isSubmitting ? "Sending..." : "Send Message"}
          </Button>
        </div>
    </form>
  );
}
