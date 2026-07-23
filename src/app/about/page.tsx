import type { Metadata } from "next";
import Testimonial from "@/components/Testimonial";

export const metadata: Metadata = {
  title: "About — Redesigned Agency",
  description:
    "Redesigned Agency is a boutique creative marketing agency that helps ambitious brands grow through strategy-first marketing.",
};

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 md:px-10 pt-16 md:pt-24 pb-16 md:pb-20">
        <p className="eyebrow mb-6">About</p>
        <h1 className="stack-heading text-5xl md:text-7xl max-w-3xl">
          About Redesigned Agency
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-taupe leading-relaxed">
          Redesigned Agency is a boutique creative marketing agency that
          helps ambitious brands grow through strategy-first marketing. We
          believe great marketing isn&rsquo;t created by posting more content
          &mdash; it comes from understanding a brand, building a clear
          strategy and creating content that supports real business growth.
        </p>
      </section>

      <section className="border-t border-taupe/15 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10 grid md:grid-cols-[1fr_1.3fr] gap-10 md:gap-20">
          <h2 className="stack-heading text-4xl md:text-5xl">Our mission</h2>
          <p className="text-lg text-taupe leading-relaxed max-w-xl">
            To help businesses build brands people remember. We believe
            marketing should create trust before it creates transactions.
          </p>
        </div>
      </section>

      <section className="bg-cream/40 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10 grid md:grid-cols-[1fr_1.3fr] gap-10 md:gap-20">
          <h2 className="stack-heading text-4xl md:text-5xl">
            What makes us different
          </h2>
          <p className="text-lg text-taupe leading-relaxed max-w-xl">
            Our work is built on three principles: strategy before execution,
            quality before quantity, and long-term partnerships over quick
            wins. We take the time to understand every brand before creating
            content.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10 grid md:grid-cols-[1fr_1.3fr] gap-10 md:gap-20">
          <h2 className="stack-heading text-4xl md:text-5xl">
            Who we work with
          </h2>
          <p className="text-lg text-taupe leading-relaxed max-w-xl">
            We work with brands that care about quality &mdash; businesses
            that understand great marketing is an investment rather than an
            expense. Our ideal clients are founders and growing businesses
            looking for a long-term creative partner.
          </p>
        </div>
      </section>

      <section className="border-t border-taupe/15 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Testimonial
            align="center"
            quote="Working with Redesigned Agency gave me clarity and confidence with my social media. They were always available for guidance, kept me accountable and made the entire process feel organised, strategic and achievable."
            name="Sydney Graves"
          />
        </div>
      </section>
    </>
  );
}
