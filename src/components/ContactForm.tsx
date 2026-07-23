"use client";

import { useState } from "react";

const services = [
  "Social Media Management",
  "Content Creation",
  "Email Marketing",
  "Marketing Strategy",
  "Instagram Audit",
  "Creative Direction",
  "Unsure",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Form submission handling (e.g. an email/CRM integration) can be
    // connected here. For now this confirms receipt in the UI.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="border border-taupe/30 bg-cream/40 p-10 text-center">
        <p className="stack-heading text-3xl mb-4">Thank you.</p>
        <p className="text-taupe leading-relaxed">
          Your enquiry has been received. We&rsquo;ll be in touch soon to
          talk through your project.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid md:grid-cols-2 gap-8">
        <Field label="Name" name="name" required />
        <Field label="Business" name="business" required />
      </div>
      <div className="grid md:grid-cols-2 gap-8">
        <Field label="Email" name="email" type="email" required />
        <Field label="Website or social profile" name="website" />
      </div>

      <fieldset>
        <legend className="text-sm uppercase tracking-wide text-taupe mb-3">
          What services are you interested in?
        </legend>
        <div className="flex flex-wrap gap-3">
          {services.map((s) => (
            <label
              key={s}
              className="flex items-center gap-2 border border-taupe/30 px-4 py-2 text-sm cursor-pointer hover:border-ink transition-colors has-[:checked]:bg-ink has-[:checked]:text-paper has-[:checked]:border-ink"
            >
              <input type="checkbox" name="services" value={s} className="sr-only" />
              {s}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid md:grid-cols-2 gap-8">
        <Field label="Project budget" name="budget" />
        <Field label="Timeline" name="timeline" />
      </div>

      <div>
        <label className="block text-sm uppercase tracking-wide text-taupe mb-2">
          Tell us about your project
        </label>
        <textarea
          name="details"
          rows={5}
          className="w-full border-b border-taupe/40 bg-transparent py-2 focus:outline-none focus:border-ink transition-colors resize-none"
        />
      </div>

      <button
        type="submit"
        className="bg-ink text-paper px-8 py-4 text-sm uppercase tracking-wide hover:bg-taupe transition-colors"
      >
        Submit your enquiry
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-sm uppercase tracking-wide text-taupe mb-2"
      >
        {label}
        {required && <span className="text-pink"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full border-b border-taupe/40 bg-transparent py-2 focus:outline-none focus:border-ink transition-colors"
      />
    </div>
  );
}
