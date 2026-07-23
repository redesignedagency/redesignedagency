const tools = [
  {
    title: "Client HQ Notion System",
    description:
      "A complete Notion workspace for organising clients, content and communication in one place \u2014 client overview dashboard, content planning workspace, file and asset organisation, a link hub for each client, strategy and reporting sections, and a client onboarding structure. Duplicate it into your own Notion and start managing clients immediately.",
    href: "https://maple-podium-eaf.notion.site/Client-HQ-Your-new-best-friend-319d3375f3ec80908762d0686d923a42?source=copy_link",
    cta: "Get the free template",
  },
  {
    title: "29 Content Style Ideas",
    description:
      "A free guide covering 29 different ways to film content \u2014 from simple b-roll through to more advanced styles using other creators. A useful starting point whenever you're short on ideas for what to shoot next.",
    href: "https://canva.link/i4ixlb1i6z0n1bz",
    cta: "Get the free guide",
  },
];

export default function FreeTools() {
  return (
    <section className="bg-cream/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <p className="eyebrow mb-4 text-center">Free resources</p>
        <h2 className="stack-heading text-4xl md:text-5xl mb-16 text-center">
          A couple of things, on us.
        </h2>

        <div className="grid md:grid-cols-2 gap-10 md:gap-14">
          {tools.map((t) => (
            <a
              key={t.title}
              href={t.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block border border-taupe/20 bg-paper p-8 md:p-10 hover:border-ink transition-colors"
            >
              <h3 className="text-2xl md:text-3xl font-medium mb-4">
                {t.title}
              </h3>
              <p className="text-taupe leading-relaxed mb-8">
                {t.description}
              </p>
              <span className="inline-flex items-center gap-2 text-sm uppercase tracking-wide border-b border-ink pb-1 group-hover:text-taupe group-hover:border-taupe transition-colors">
                {t.cta} &rarr;
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
