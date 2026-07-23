import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact — Redesigned Agency",
  description:
    "Let's build something meaningful. Submit an enquiry or book a discovery call with Redesigned Agency.",
};

const steps = [
  "Submit your enquiry",
  "We'll review your project",
  "Discovery call if required",
  "Tailored proposal",
  "We get to work",
];

export default function ContactPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 md:px-10 pt-16 md:pt-24 pb-16 md:pb-20">
        <p className="eyebrow mb-6">Contact</p>
        <h1 className="stack-heading text-5xl md:text-7xl max-w-3xl">
          Let&rsquo;s build something meaningful.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-taupe leading-relaxed">
          Whether you&rsquo;re launching something new, refreshing your brand
          or looking for a long-term marketing partner, we&rsquo;d love to
          hear from you. Every enquiry starts with a conversation.
        </p>
        <div className="mt-8">
          <a
            href="https://calendly.com/hello-redesignedagency"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex border border-ink px-7 py-3.5 text-sm uppercase tracking-wide hover:bg-cream transition-colors"
          >
            Book a discovery call
          </a>
        </div>
      </section>

      {/* Enquiry process */}
      <section className="border-y border-taupe/15 bg-cream/40 py-14">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <ol className="flex flex-wrap gap-x-10 gap-y-6">
            {steps.map((s, i) => (
              <li key={s} className="flex items-center gap-3 text-sm">
                <span className="stack-heading text-pink text-2xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Form */}
      <section className="mx-auto max-w-4xl px-6 md:px-10 py-20 md:py-28">
        <ContactForm />
      </section>

      {/* Closing statement */}
      <section className="border-t border-taupe/15 py-28 md:py-40 text-center">
        <h2 className="stack-heading text-5xl md:text-7xl mb-10 px-6">
          Great marketing starts
          <br />
          with a conversation.
        </h2>
        <Link
          href="#"
          className="inline-flex bg-ink text-paper px-9 py-4 text-sm uppercase tracking-wide hover:bg-taupe transition-colors"
        >
          Start Your Project
        </Link>
      </section>
    </>
  );
}
