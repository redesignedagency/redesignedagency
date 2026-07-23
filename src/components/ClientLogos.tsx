import Image from "next/image";
import Link from "next/link";

const clients = [
  { name: "Black Island", src: "/clients/black-island.jpg" },
  { name: "Brad Watts", src: "/clients/brad-watts.jpg" },
  { name: "Chai & Spice", src: "/clients/chai-and-spice.png" },
  { name: "myBiome", src: "/clients/mybiome.png" },
  { name: "Kenny Parker", src: "/clients/kenny-parker.png" },
];

type ClientLogosProps = {
  heading?: string;
  cta?: { label: string; href: string };
};

export default function ClientLogos({ heading, cta }: ClientLogosProps) {
  return (
    <div className="text-center">
      {heading && (
        <h2 className="stack-heading text-4xl md:text-5xl mb-14 md:mb-16">
          {heading}
        </h2>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-12 md:gap-x-16 md:gap-y-16 max-w-4xl mx-auto">
        {clients.map((c) => (
          <div
            key={c.name}
            className="h-20 md:h-24 flex items-center justify-center"
            title={c.name}
          >
            <Image
              src={c.src}
              alt={c.name}
              width={260}
              height={96}
              className="max-h-20 md:max-h-24 w-auto object-contain"
            />
          </div>
        ))}
      </div>

      {cta && (
        <Link
          href={cta.href}
          className="inline-flex mt-14 md:mt-16 bg-ink text-paper px-8 py-3.5 text-sm uppercase tracking-wide hover:bg-taupe transition-colors"
        >
          {cta.label}
        </Link>
      )}
    </div>
  );
}
