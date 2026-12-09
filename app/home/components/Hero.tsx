
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] w-full items-center overflow-hidden bg-[#0B3A4A]">

      {/* Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{ backgroundImage: "url('/hero_50.jpg')" }}
      />

      {/* Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[#0B3A4A]/62"
      />

      <div className="mx-auto w-full max-w-6xl py-18 px-6 sm:py-24 lg:px-8">

        <div className="max-w-3xl text-white">

          <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Empowering Lives,
            <br />
            Protecting Rights.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            Our commitment to human rights, health equity
            and justice in Malawi.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">

            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#5FAFC2] px-8 py-3 text-sm font-semibold text-[#0B3A4A] transition-colors hover:bg-white"
            >
              Get Involved
            </Link>

            <Link
              href="#who"
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/70 px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-white hover:text-[#0B3A4A]"
            >
              Learn More
            </Link>

          </div>
        </div>
      </div>
    </section>
  );
}
