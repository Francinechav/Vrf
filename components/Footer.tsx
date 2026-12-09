
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#0B3A4A] text-white">

      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 sm:pt-20">

        {/* MAIN FOOTER */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.9fr_1fr] lg:gap-14">

          {/* BRAND */}
          <div className="max-w-sm">
            <Link href="/" className="inline-flex">
              <Image
                src="/vrflogo.png"
                alt="Vital Rights Foundation"
                width={150}
                height={55}
                className="h-auto w-[140px] object-contain"
              />
            </Link>

            <p className="mt-6 text-sm leading-7 text-white/75">
              Vital Rights Foundation is dedicated to promoting human rights,
              health equity, and access to justice in Malawi.
            </p>

            <Link
              href="/about"
              className="mt-5 inline-flex text-sm font-medium text-[#8BC7D2] transition-colors hover:text-white"
            >
              Discover our work
            </Link>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="mb-6 text-sm font-semibold text-white">
              Explore
            </h4>

            <ul className="space-y-4 text-sm text-white/70">
              <li>
                <Link href="/" className="transition-colors hover:text-[#8BC7D2]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-[#8BC7D2]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/programms" className="transition-colors hover:text-[#8BC7D2]">
                  What We Do
                </Link>
              </li>
              <li>
                <Link href="/resources" className="transition-colors hover:text-[#8BC7D2]">
                  Resources
                </Link>
              </li>
              <li>
                <Link href="/team" className="transition-colors hover:text-[#8BC7D2]">
                  Our Team
                </Link>
              </li>
            </ul>
          </div>

          {/* GET INVOLVED */}
          <div>
            <h4 className="mb-6 text-sm font-semibold text-white">
              Get Involved
            </h4>

            <ul className="space-y-4 text-sm text-white/70">
              <li>
                <Link href="/donations" className="transition-colors hover:text-[#8BC7D2]">
                  Donate
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-[#8BC7D2]">
                  Volunteer
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-[#8BC7D2]">
                  Partner With Us
                </Link>
              </li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="mb-6 text-sm font-semibold text-white">
              Get in Touch
            </h4>

            <div className="space-y-4 text-sm leading-6 text-white/70">
              <p>Blantyre, Malawi</p>

              <a
                href="mailto:info@vitalrightsfoundation.com"
                className="block break-words transition-colors hover:text-[#8BC7D2]"
              >
                info@vitalrightsfoundation.com
              </a>

              <a
                href="tel:+265997902095"
                className="block transition-colors hover:text-[#8BC7D2]"
              >
                +265 997 902 095
              </a>
            </div>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center justify-center rounded-full bg-[#5FAFC2] px-5 py-3 text-sm font-semibold text-[#0B3A4A] transition-colors hover:bg-white"
            >
              Contact Us
            </Link>
          </div>

        </div>

        {/* BOTTOM COPYRIGHT */}
        <div className="mt-16 flex flex-col gap-3 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Vital Rights Foundation.
            All rights reserved.
          </p>

          <p>
            Working towards a more just and equitable Malawi.
          </p>
        </div>

      </div>
    </footer>
  );
}
