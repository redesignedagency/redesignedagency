import type { Metadata } from "next";
import Link from "next/link";
import Testimonial from "@/components/Testimonial";

export const metadata: Metadata = {
  title: "Services — Redesigned Agency",
  description:
    "Social media management, content creation, email marketing and creative strategy — tailored to your business.",
};

const services = [
  {
    n: "01",
    title: "Social Media Management",
    body: "Strategic content planning, content creation, community management and platform growth.",
    fit: "Suited to brands who want ongoing, consistent presence without managing it themselves.",
    availability: "Available as an ongoing partnership.",
  },
  {
    n: "02",
    title: "Content Creation",
    body: "Reels, carousels, photography direction, campaigns and launch content.",
    fit: "Suited to brands who need standout visual content for a specific push or as part of ongoing management.",
    availability: "Available ongoing or project-based.",
  },
  {
    n: "03",
    title: "Email Marketing",
    body: "Campaigns, automated flows, Klaviyo strategy and customer retention.",
    fit: "Suited to brands who want to turn their audience into repeat customers.",
    availability: "Available as a one-off setup or ongoing management.",
  },
  {
    n: "04",
    title: "Creative Strategy",
    body: "Brand strategy, content planning, Instagram audits and launch support.",
    fit: "Suited to brands who want clarity and direction before committing to more.",
    availability: "Available as a standalone engagement or the foundation of a larger partnership.",
  },
];

const faqs = [
  {
    q: "How much does it cost?",
    a: "Every proposal is tailored to your business. Projects start from $2,249 AUD.",
  },
  {
    q: "Do you work internationally?",
    a: "Yes. We work remotely with businesses around the world.",
  },
  {
    q: "How long do projects take?",
    a: "This depends on the scope of work. Timeframes are outlined in every proposal.",
  },
  {
    q: "Do you offer one-off projects?",
    a: "Yes. We offer audits, strategy sessions, content creation and launch support, as well as ongoing retainers.",
  },
  {
    q: "How do I get started?",
    a: "Simply submit an enquiry and we'll recommend the best solution for your business.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 md:px-10 pt-16 md:pt-24 pb-16 md:pb-20">
        <p className="eyebrow mb-6">Services</p>
        <h1 className="stack-heading text-5xl md:text-7xl max-w-3xl">
          Every proposal is tailored to your business.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-taupe leading-relaxed">
          Every proposal is thoughtfully tailored to your business goals,
          growth stage and the level of support you need.
        </p>
      </section>

      {/* Services list */}
      <section className="border-t border-taupe/15">
        {services.map((s, i) => (
          <div
            key={s.n}
            className={`border-b border-taupe/15 py-14 md:py-20 ${
              i % 2 === 1 ? "bg-cream/40" : ""
            }`}
          >
            <div className="mx-auto max-w-7xl px-6 md:px-10 grid md:grid-cols-[auto_1fr] gap-6 md:gap-16">
              <span className="stack-heading text-6xl md:text-8xl text-pink/70">
                {s.n}
              </span>
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-4xl font-medium mb-4">
                  {s.title}
                </h2>
                <p className="text-lg text-taupe leading-relaxed mb-3">
                  {s.body}
                </p>
                <p className="text-taupe leading-relaxed mb-1">{s.fit}</p>
                <p className="text-sm uppercase tracking-wide text-ink/70">
                  {s.availability}
                </p>

                {s.n === "01" && (
                  <div className="mt-8 border-l-2 border-pink pl-6">
                    <Testimonial
                      quote="Working with Redesigned Agency was a fantastic experience from start to finish. They were organised, proactive and genuinely invested in the success of our brand. From managing influencer relationships to developing creative content ideas, they consistently went above and beyond. I&rsquo;d happily work with them again."
                      name="Kenny Parker"
                      logoSrc="/clients/kenny-parker.png"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Instagram Audits — featured standalone */}
      <section className="bg-ink text-paper py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10 grid md:grid-cols-[1.2fr_1fr] gap-12 md:gap-20 items-start">
          <div>
            <p className="eyebrow !text-pink mb-4">Featured &middot; Entry point</p>
            <h2 className="stack-heading text-4xl md:text-5xl mb-6">
              Instagram Audits
            </h2>
            <p className="text-lg text-cream/80 leading-relaxed mb-4">
              See your brand the way your customers do. Our in-depth
              Instagram audits go beyond surface-level feedback &mdash;
              reviewing your profile, content, positioning and messaging,
              then delivering practical recommendations you can implement
              immediately.
            </p>
            <p className="text-cream/80 leading-relaxed mb-8">
              Perfect for businesses wanting clarity before investing in
              ongoing marketing.
            </p>
            <p className="text-2xl font-medium mb-8">
              Starting from <span className="text-pink">$699 AUD</span>
            </p>
            <Link
              href="/contact"
              className="inline-flex bg-paper text-ink px-7 py-3.5 text-sm uppercase tracking-wide hover:bg-pink transition-colors"
            >
              Enquire now
            </Link>
          </div>
          <div className="border-l-2 border-pink pl-6">
            <blockquote className="editorial-quote text-xl md:text-2xl leading-relaxed">
              &ldquo;The level of detail and analysis exceeded our
              expectations. Every recommendation was backed by thoughtful
              research and gave us practical direction on how to strengthen
              our brand and improve engagement.&rdquo;
            </blockquote>
            <p className="eyebrow !text-pink mt-6">Chai &amp; Spice</p>
          </div>
        </div>
      </section>

      {/* Investment */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <h2 className="stack-heading text-4xl md:text-5xl mb-8">
            Investment
          </h2>
          <div className="grid md:grid-cols-[1fr_1.3fr] gap-10 md:gap-20">
            <p className="text-lg text-taupe leading-relaxed">
              No two brands are the same. Every proposal is thoughtfully
              tailored to your business goals, growth stage and the level of
              support you need.
            </p>
            <div>
              <p className="text-lg text-taupe leading-relaxed mb-6">
                Depending on your project, your proposal may include social
                media management, content creation, email marketing,
                marketing strategy, Instagram audits, creative direction or
                launch campaigns.
              </p>
              <p className="text-2xl font-medium mb-1">
                Projects start from{" "}
                <span className="text-pink">$2,249 AUD</span>
              </p>
              <p className="text-2xl font-medium mb-8">
                Instagram Audits start from{" "}
                <span className="text-pink">$699 AUD</span>
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="bg-ink text-paper px-7 py-3.5 text-sm uppercase tracking-wide hover:bg-taupe transition-colors"
                >
                  Enquire today
                </Link>
                <a
                  href="https://calendly.com/hello-redesignedagency"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-ink px-7 py-3.5 text-sm uppercase tracking-wide hover:bg-cream transition-colors"
                >
                  Book a discovery call
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cream/40 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <h2 className="stack-heading text-4xl md:text-5xl mb-12">
            Frequently asked
          </h2>
          <div className="max-w-3xl divide-y divide-taupe/20">
            {faqs.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="cursor-pointer list-none flex items-center justify-between text-xl font-medium">
                  {f.q}
                  <span className="text-pink text-2xl group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-taupe leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
