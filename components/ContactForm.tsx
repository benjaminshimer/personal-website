"use client";

import { useActionState, useState } from "react";
import Button from "@/components/Button";
import { LinkedInIcon } from "@/components/icons";
import { submitContact, type ContactActionState } from "@/app/contact/actions";

const initialState: ContactActionState = {
  success: false,
  message: "",
};

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [state, formAction] = useActionState(submitContact, initialState);

  return (
    <div className="rounded-2xl border border-white/[0.07] bg-navy-900/60 p-6 sm:p-8">
      <form
        action={async (formData) => {
          setIsSubmitting(true);
          await formAction(formData);
          setIsSubmitting(false);
        }}
        className="space-y-5"
        noValidate
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm text-fog-300">
            <span className="mb-2 block font-medium text-fog-100">Name</span>
            <input
              name="name"
              type="text"
              autoComplete="name"
              aria-invalid={Boolean(state.errors?.name)}
              className="w-full rounded-lg border border-white/[0.08] bg-navy-950 px-3.5 py-2.5 text-fog-100 outline-none transition focus:border-signal-400"
            />
            {state.errors?.name ? <span className="mt-1 block text-xs text-red-300">{state.errors.name}</span> : null}
          </label>

          <label className="block text-sm text-fog-300">
            <span className="mb-2 block font-medium text-fog-100">Email</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              aria-invalid={Boolean(state.errors?.email)}
              className="w-full rounded-lg border border-white/[0.08] bg-navy-950 px-3.5 py-2.5 text-fog-100 outline-none transition focus:border-signal-400"
            />
            {state.errors?.email ? <span className="mt-1 block text-xs text-red-300">{state.errors.email}</span> : null}
          </label>
        </div>

        <label className="block text-sm text-fog-300">
          <span className="mb-2 block font-medium text-fog-100">Subject</span>
          <input
            name="subject"
            type="text"
            aria-invalid={Boolean(state.errors?.subject)}
            className="w-full rounded-lg border border-white/[0.08] bg-navy-950 px-3.5 py-2.5 text-fog-100 outline-none transition focus:border-signal-400"
          />
          {state.errors?.subject ? <span className="mt-1 block text-xs text-red-300">{state.errors.subject}</span> : null}
        </label>

        <label className="block text-sm text-fog-300">
          <span className="mb-2 block font-medium text-fog-100">Message</span>
          <textarea
            name="message"
            rows={6}
            aria-invalid={Boolean(state.errors?.message)}
            className="w-full rounded-lg border border-white/[0.08] bg-navy-950 px-3.5 py-2.5 text-fog-100 outline-none transition focus:border-signal-400"
          />
          {state.errors?.message ? <span className="mt-1 block text-xs text-red-300">{state.errors.message}</span> : null}
        </label>

        <input name="website" type="text" tabIndex={-1} autoComplete="off" className="hidden" />

        {state.message ? (
          <p className={`text-sm ${state.success ? "text-emerald-300" : "text-red-300"}`}>{state.message}</p>
        ) : null}

        <div className="flex flex-col gap-3 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Button type="submit" disabled={isSubmitting} className="sm:flex-1">
            {isSubmitting ? "Sending..." : "Send Message"}
          </Button>
          <Button
            href="https://www.linkedin.com/in/benjaminshimer/"
            variant="secondary"
            external
            icon={<LinkedInIcon className="h-4 w-4" />}
            className="sm:flex-1"
          >
            LinkedIn
          </Button>
        </div>
      </form>
    </div>
  );
}
