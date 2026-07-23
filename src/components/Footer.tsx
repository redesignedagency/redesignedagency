import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr] md:gap-8">
          <div>
            <Image
              src="/logos/logo_primary_white.png"
              alt="Redesigned Agency"
              width={360}
              height={158}
              className="h-16 md:h-20 w-auto mb-5"
            />
            <p className="text-cream/70 max-w-sm text-sm leading-relaxed">
              A boutique creative marketing agency helping ambitious brands
              grow through strategy-first marketing.
            </p>
          </div>

          <div>
            <p className="eyebrow text-cream/50 mb-4">Studio</p>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/services" className="hover:text-pink transition-colors">Services</Link></li>
              <li><Link href="/work" className="hover:text-pink transition-colors">Work</Link></li>
              <li><Link href="/about" className="hover:text-pink transition-colors">About</Link></li>
              <li><Link href="/contact" className="hover:text-pink transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-cream/50 mb-4">Connect</p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="mailto:hello@redesignedagency.com" className="hover:text-pink transition-colors">
                  hello@redesignedagency.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/redesignedagency/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-pink transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li className="text-cream/60">By appointment</li>
              <li className="text-cream/60">Working with clients worldwide</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-cream/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-xs text-cream/40">
            &copy; {new Date().getFullYear()} Redesigned Agency. All rights reserved.
          </p>
          <Image
            src="/logos/Logo_RE_white.png"
            alt="RE."
            width={64}
            height={64}
            className="h-10 w-auto opacity-90"
          />
        </div>
      </div>
    </footer>
  );
}
