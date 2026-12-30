import { MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[#164237]/70 bg-[#03120f] py-14 text-[#a5c5bc]">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <img
              src="/images/logo.png"
              alt="Midhula Farm Hut logo"
              className="h-14 w-14 rounded-full border border-[#246353]/60 bg-[#07221c] object-contain p-0.5"
            />
            <div>
              <h3 className="font-serif text-2xl font-medium text-[#f0f7f4]">
                Midhula Farm Hut
              </h3>
              <p className="text-xs uppercase tracking-[0.2em] text-[#7fd4bc]">
                A Little World of Aquatic Wonders
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:gap-6">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#7fd4bc]" />
              Nooluvally, Thrissur, Kerala
            </span>
            <a
              href="https://wa.me/918129120437"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-[#f0f7f4]"
            >
              <Phone className="h-4 w-4 text-[#7fd4bc]" />
              8129120437
            </a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://www.instagram.com/midhula_farm_hut/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Midhula Farm Hut on Instagram"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#246353]/60 bg-[#07221c] text-[#e8f2ee] transition-colors hover:border-[#7fd4bc] hover:text-[#7fd4bc]"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://www.youtube.com/channel/UCUtYMR_G5RFADsxhUkE"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Midhula Farm Hut on YouTube"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#246353]/60 bg-[#07221c] text-[#e8f2ee] transition-colors hover:border-[#7fd4bc] hover:text-[#7fd4bc]"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                <path d="m10 15 5-3-5-3v6Z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-[#12382f]/70 pt-6 text-center text-xs text-[#9abbb1] sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>
            © 2026 Midhula Farm Hut. All rights reserved.
          </p>
          <p className="mt-2 sm:mt-0">
            Ornamental Fish Farm · Nooluvally, Thrissur, Kerala
          </p>
        </div>
      </div>
    </footer>
  );
}
