import type { Metadata } from "next";
import Link from "next/link";
import ClientLogos from "@/components/ClientLogos";
import Testimonial from "@/components/Testimonial";

export const metadata: Metadata = {
  title: "Work — Redesigned Agency",
  description:
    "A selection of the brands who've trusted Redesigned Agency with their marketing.",
};

const testimonials = [
  {
    quote:
      "Working with Redesigned Agency has been an absolute game changer for myBiome. They took the time to truly understand our brand, product and audience, consistently delivering creative, engaging content that genuinely reflects who we are. Their organisation, communication and attention to detail have made marketing so much easier, and we couldn't be happier with the results.",
    name: "myBiome",
    logoSrc: "/clients/mybiome.png",
  },
  {
    quote:
      "The most valuable part of working with Redesigned Agency has been the collaboration and trust. We can work through ideas and challenges together knowing everything is being handled, without needing to constantly check in. They consistently go above and beyond.",
    name: "myBiome",
    logoSrc: "/clients/mybiome.png",
  },
  {
    quote:
      "The level of detail and analysis exceeded our expectations. Every recommendation was backed by thoughtful research and gave us practical direction on how to strengthen our brand and improve engagement.",
    name: "Chai & Spice",
    logoSrc: "/clients/chai-and-spice.png",
  },
  {
    quote:
      "Working with Redesigned Agency was a fantastic experience from start to finish. They were organised, proactive and genuinely invested in the success of our brand. From managing influencer relationships to developing creative content ideas, they consistently went above and beyond. I'd happily work with them again.",
    name: "Kenny Parker",
    logoSrc: "/clients/kenny-parker.png",
  },
  {
    quote:
      "Working with Redesigned Agency gave me clarity and confidence with my social media. They were always available for guidance, kept me accountable and made the entire process feel organised, strategic and achievable.",
    name: "Sydney Graves",
    logoSrc: undefined,
  },
];

export default function WorkPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 md:px-10 pt-16 md:pt-24 pb-16 md:pb-20">
        <p className="eyebrow mb-6">Work</p>
        <h1 className="stack-heading text-5xl md:text-7xl max-w-3xl">
          Clients we&rsquo;ve worked with.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-taupe leading-relaxed">
          A selection of the brands who&rsquo;ve trusted us with their
          marketing &mdash; from social strategy to email flows to
          influencer campaigns.
        </p>
      </section>

      <section className="border-y border-taupe/15 bg-cream/40 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <ClientLogos />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 md:px-10 py-24 md:py-32">
        <h2 className="stack-heading text-4xl md:text-5xl mb-16">
          In their words
        </h2>
        <div className="grid md:grid-cols-2 gap-x-16 gap-y-16">
          {testimonials.map((t, i) => (
            <Testimonial
              key={i}
              quote={t.quote}
              name={t.name}
              logoSrc={t.logoSrc}
            />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 md:px-10 py-24 md:py-32 text-center border-t border-taupe/15">
        <h2 className="stack-heading text-4xl md:text-6xl mb-10">
          Ready to become our next partnership?
        </h2>
        <Link
          href="/contact"
          className="inline-flex bg-ink text-paper px-9 py-4 text-sm uppercase tracking-wide hover:bg-taupe transition-colors"
        >
          Enquire about your project
        </Link>
      </section>
    </>
  );
}
