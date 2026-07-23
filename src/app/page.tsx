import Link from "next/link";
import ClientLogos from "@/components/ClientLogos";
import Testimonial from "@/components/Testimonial";
import FreeTools from "@/components/FreeTools";

const services = [
  {
    n: "01",
    title: "Social Media Management",
    body: "Strategic content planning, content creation, community management and platform growth.",
  },
  {
    n: "02",
    title: "Content Creation",
    body: "Reels, carousels, photography direction, campaigns and launch content.",
  },
  {
    n: "03",
    title: "Email Marketing",
    body: "Campaigns, automated flows, Klaviyo strategy and customer retention.",
  },
  {
    n: "04",
    title: "Creative Strategy",
    body: "Brand strategy, content planning, Instagram audits and launch support.",
  },
];

const process = [
  { n: "01", title: "Submit your enquiry" },
  { n: "02", title: "We'll review your project and learn more about your goals" },
  { n: "03", title: "We'll organise a discovery call if required" },
  { n: "04", title: "You'll receive a tailored proposal" },
  { n: "05", title: "Once approved, we'll get to work" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 md:px-10 pt-16 md:pt-28 pb-20 md:pb-32">
        <p className="eyebrow mb-6">
          Boutique creative marketing agency &middot; Working with brands worldwide
        </p>
        <h1 className="stack-heading text-[13vw] md:text-[6.5rem] lg:text-[7.5rem]">
          Strategy first.
          <br />
          Content second.
          <br />
          <span className="accent-underline">Growth</span> always.
        </h1>
        <p className="mt-8 max-w-xl text-lg text-taupe leading-relaxed">
          Redesigned Agency helps ambitious brands grow through marketing
          that&rsquo;s built on strategy, not guesswork. We take the time to
          understand your business before we create a single piece of
          content.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="bg-ink text-paper px-7 py-3.5 text-sm uppercase tracking-wide hover:bg-taupe transition-colors"
          >
            Enquire about your project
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
      </section>

      {/* Intro */}
      <section className="mx-auto max-w-7xl px-6 md:px-10 py-24 md:py-32">
        <div className="grid md:grid-cols-[1fr_1.3fr] gap-10 md:gap-20">
          <h2 className="stack-heading text-4xl md:text-5xl">
            Great marketing isn&rsquo;t created by posting more.
          </h2>
          <div>
            <p className="text-lg leading-relaxed text-taupe">
              It comes from understanding a brand, building a clear strategy
              and creating content that supports real business growth. We
              combine creativity with strategy to help brands build
              authority, strengthen customer relationships and create
              marketing that feels intentional &mdash; not reactive.
            </p>
            <Link
              href="/about"
              className="inline-block mt-6 text-sm uppercase tracking-wide border-b border-ink pb-1 hover:text-taupe hover:border-taupe transition-colors"
            >
              More about us &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="bg-ink text-paper py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex items-end justify-between mb-14 flex-wrap gap-6">
            <h2 className="stack-heading text-4xl md:text-5xl">What we do</h2>
            <Link
              href="/services"
              className="text-sm uppercase tracking-wide border-b border-paper pb-1 hover:text-pink hover:border-pink transition-colors"
            >
              View all services &rarr;
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-12">
            {services.map((s) => (
              <div key={s.n} className="border-t border-paper/20 pt-6">
                <span className="eyebrow !text-pink">{s.n}</span>
                <h3 className="text-2xl md:text-3xl font-medium mt-2 mb-3">
                  {s.title}
                </h3>
                <p className="text-cream/70 leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="mx-auto max-w-7xl px-6 md:px-10 py-24 md:py-32">
        <div className="grid md:grid-cols-[1fr_1.3fr] gap-10 md:gap-20">
          <h2 className="stack-heading text-4xl md:text-5xl">
            What makes us different
          </h2>
          <div>
            <p className="text-lg leading-relaxed text-taupe mb-8">
              We don&rsquo;t believe every business needs more content. We
              believe every business needs better strategy.
            </p>
            <ul className="space-y-5">
              {[
                "Strategy before execution",
                "Quality before quantity",
                "Long-term partnerships over quick wins",
              ].map((item) => (
                <li key={item} className="flex items-baseline gap-4 text-xl">
                  <span className="w-2 h-2 rounded-full bg-pink shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-lg leading-relaxed text-taupe">
              We take the time to understand every brand before creating
              content &mdash; so every piece of work feels intentional,
              aligned and commercially valuable. We don&rsquo;t chase trends.
              We build brands.
            </p>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-cream/40 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <h2 className="stack-heading text-4xl md:text-5xl mb-14">
            How we work together
          </h2>
          <ol className="grid md:grid-cols-5 gap-8 md:gap-6">
            {process.map((p, i) => (
              <li key={p.n} className="relative">
                <span className="stack-heading text-5xl text-pink/70 block mb-4">
                  {p.n}
                </span>
                <p className="leading-snug">{p.title}</p>
                {i < process.length - 1 && (
                  <span className="hidden md:block absolute top-6 -right-3 text-taupe/40">
                    &rarr;
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FreeTools />

      {/* Trusted by */}
      <section className="mx-auto max-w-7xl px-6 md:px-10 py-24 md:py-32">
        <div className="mb-20">
          <ClientLogos heading="Trusted by brands who care about doing it right." />
        </div>
        <Testimonial
          align="center"
          quote="Working with Redesigned Agency has been an absolute game changer for myBiome. They took the time to truly understand our brand, product and audience, consistently delivering creative, engaging content that genuinely reflects who we are. Their organisation, communication and attention to detail have made marketing so much easier, and we couldn&rsquo;t be happier with the results."
          name="myBiome"
          logoSrc="/clients/mybiome.png"
        />
        <div className="text-center mt-12">
          <Link
            href="/work"
            className="text-sm uppercase tracking-wide border-b border-ink pb-1 hover:text-taupe hover:border-taupe transition-colors"
          >
            See who we work with &rarr;
          </Link>
        </div>
      </section>

      {/* Investment intro */}
      <section className="bg-cream/40 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10 grid md:grid-cols-[1fr_1.3fr] gap-10 md:gap-20">
          <h2 className="stack-heading text-4xl md:text-5xl">
            An investment, not an expense
          </h2>
          <div>
            <p className="text-lg leading-relaxed text-taupe mb-6">
              No two brands are the same. Every proposal is tailored to your
              business goals, growth stage and the level of support you need.
              Projects start from{" "}
              <span className="text-ink font-medium">$2,249 AUD</span>.
              Instagram Audits start from{" "}
              <span className="text-ink font-medium">$699 AUD</span>.
            </p>
            <Link
              href="/services"
              className="text-sm uppercase tracking-wide border-b border-ink pb-1 hover:text-taupe hover:border-taupe transition-colors"
            >
              See pricing &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-6 md:px-10 py-28 md:py-40 text-center">
        <h2 className="stack-heading text-5xl md:text-7xl mb-10">
          Great marketing starts
          <br />
          with a conversation.
        </h2>
        <Link
          href="/contact"
          className="inline-flex bg-ink text-paper px-9 py-4 text-sm uppercase tracking-wide hover:bg-taupe transition-colors"
        >
          Start Your Project
        </Link>
      </section>
    </>
  );
}
