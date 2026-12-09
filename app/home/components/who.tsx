
import Image from "next/image";
import Link from "next/link";

export default function WhoWeAre() {
  return (
    <section
      id="who"
      className="w-full bg-[#F7F8F6] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">

        {/* Editorial introduction */}
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

          {/* TEXT */}
          <div className="order-2 lg:order-1">

<div className="mb-6">
  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#387F91]">
    Who We Are
  </span>
</div>

            <h2 className="max-w-xl text-4xl font-semibold leading-[1.1] tracking-tight text-[#0B3A4A] sm:text-5xl lg:text-[3.65rem]">
              Working towards a more just and equitable Malawi.
            </h2>

            <div className="mt-8 max-w-lg space-y-5">

              <p className="text-base leading-[1.8] text-[#515B5F]">
                Vital Rights Foundation is committed to advancing
                human rights, health equity and access to justice
                in Malawi.
              </p>

              <p className="text-base leading-[1.8] text-[#515B5F]">
                Across communities, women and adolescents continue
                to face barriers to quality healthcare, legal
                protection and the opportunity to exercise their
                fundamental rights.
              </p>

              <p className="text-base leading-[1.8] text-[#515B5F]">
                We believe that health is a fundamental human
                right, not a privilege. Our work is rooted in
                the pursuit of dignity, equality and justice
                for every Malawian.
              </p>

            </div>

            {/* Areas of focus */}
<div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">

  <div>
    <h3 className="text-base font-semibold text-[#0B3A4A]">
      Human Rights
    </h3>
    <p className="mt-2 text-sm leading-relaxed text-[#697477]">
      Promoting dignity, inclusion and equal protection.
    </p>
  </div>

  <div>
    <h3 className="text-base font-semibold text-[#0B3A4A]">
      SRHR Advocacy
    </h3>
    <p className="mt-2 text-sm leading-relaxed text-[#697477]">
      Advancing equitable healthcare access and justice.
    </p>
  </div>

</div>

            {/* Link */}
            <Link
              href="/about"
              className="mt-3 inline-flex border-b border-[#0B3A4A] pb-1 text-sm font-semibold text-[#0B3A4A] transition-colors hover:border-[#5FAFC2] hover:text-[#387F91] focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              More about the foundation
            </Link>

          </div>

          {/* IMAGE */}
          <div className="order-1 lg:order-2">

<div className="relative aspect-[5/4] w-full overflow-hidden sm:aspect-[4/3] lg:aspect-[5/4]">

  <Image
    src="/va.jpg"
    alt="Vital Rights Foundation community activities"
    fill
    sizes="(max-width: 1024px) 100vw, 50vw"
    className="object-cover"
  />

</div>

            <p className="mt-3 text-xs tracking-wide text-[#788486]">
              Vital Rights Foundation · Malawi
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}
