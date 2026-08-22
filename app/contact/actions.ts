"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { Resend } from "resend";

const rateLimitWindowMs = 60_000;
const rateLimitMap = new Map<string, number>();
const FROM_NAME = "Benjamin Shimer Website";
const FROM_ADDRESS = "contact@benjaminshimer.com";
const FROM_EMAIL = `${FROM_NAME} <${FROM_ADDRESS}>`;
const careerKeywords = /\b(role|roles|opportunity|opportunities|position|positions|job|jobs|hiring|recruiter|recruiters|recruiting|career|opening|openings|employment)\b/i;
const contactReasons = ["Professional opportunity", "Networking", "Project question", "General message", "Other"] as const;

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  subject: z.string().trim().min(2, "Please enter a subject.").max(150),
  message: z.string().trim().min(10, "Please add a few more details.").max(2000),
  reason: z.enum(contactReasons).optional(),
  website: z.string().trim().optional().default(""),
});

export type ContactActionState = {
  success: boolean;
  message: string;
  errors?: Partial<Record<"name" | "email" | "subject" | "message", string>>;
};

export async function submitContact(
  _previousState: ContactActionState | undefined,
  formData: FormData,
): Promise<ContactActionState> {
  const values = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    subject: String(formData.get("subject") ?? ""),
    message: String(formData.get("message") ?? ""),
    reason: String(formData.get("reason") ?? "") || undefined,
    website: String(formData.get("website") ?? ""),
  };

  const parsed = contactSchema.safeParse(values);

  if (!parsed.success) {
    const errors = Object.fromEntries(
      Object.entries(parsed.error.flatten().fieldErrors).map(([key, value]) => [key, value?.[0] ?? ""]),
    ) as Partial<Record<"name" | "email" | "subject" | "message", string>>;

    return {
      success: false,
      message: "Please correct the highlighted fields and try again.",
      errors,
    };
  }

  if (parsed.data.website) {
    return {
      success: false,
      message: "Your message could not be sent.",
    };
  }

  const headersList = await headers();
  const forwardedFor = headersList.get("x-forwarded-for") ?? "unknown";
  const rateKey = forwardedFor.split(",")[0].trim() || "unknown";
  const now = Date.now();
  const lastAttempt = rateLimitMap.get(rateKey) ?? 0;

  if (now - lastAttempt < rateLimitWindowMs) {
    return {
      success: false,
      message: "Please wait a moment before sending another message.",
    };
  }

  rateLimitMap.set(rateKey, now);

  const apiKey = process.env.RESEND_API_KEY;
  const destinationEmail = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !destinationEmail) {
    return {
      success: false,
      message:
        "The contact form is not configured yet. Add RESEND_API_KEY and CONTACT_TO_EMAIL in your deployment environment.",
    };
  }

  const resend = new Resend(apiKey);
  const isCareerMessage = parsed.data.reason === "Professional opportunity" || careerKeywords.test(`${parsed.data.subject} ${parsed.data.message}`);
  const subjectPrefix = isCareerMessage ? "[PORTFOLIO-CAREER]" : "[PORTFOLIO-MESSAGE]";

  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to: destinationEmail,
      replyTo: parsed.data.email,
      subject: `${subjectPrefix} Message from ${parsed.data.name}`,
      text: `Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\nReason for contact: ${parsed.data.reason ?? "Not specified"}\nSubmitted subject: ${parsed.data.subject}\n\nMessage:\n${parsed.data.message}`,
    });

    return {
      success: true,
      message: "Your message has been sent successfully.",
    };
  } catch (error) {
    console.error("Contact form email error:", error);
    return {
      success: false,
      message: "There was a problem sending your message. Please try again later.",
    };
  }
}
