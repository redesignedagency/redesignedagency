import Image from "next/image";

type TestimonialProps = {
  quote: string;
  name: string;
  logoSrc?: string;
  align?: "left" | "center";
};

export default function Testimonial({
  quote,
  name,
  logoSrc,
  align = "left",
}: TestimonialProps) {
  return (
    <figure
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      <span
        aria-hidden
        className="stack-heading text-6xl md:text-7xl text-pink block leading-none mb-2"
      >
        &ldquo;
      </span>
      <blockquote className="editorial-quote text-xl md:text-2xl leading-relaxed text-ink">
        {quote}
      </blockquote>
      <figcaption
        className={`mt-6 flex items-center gap-3 ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        {logoSrc && (
          <Image
            src={logoSrc}
            alt={name}
            width={36}
            height={36}
            className="h-8 w-8 object-contain grayscale"
          />
        )}
        <span className="eyebrow !text-taupe">{name}</span>
      </figcaption>
    </figure>
  );
}
