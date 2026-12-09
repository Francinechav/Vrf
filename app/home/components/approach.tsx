
"use client";

import { useState } from "react";
import Image from "next/image";

const approaches = [
  {
    number: "01",
    title: "Legal Empowerment",
    description:
      "Supporting individuals and communities with legal knowledge, resources and pathways to access justice.",
    image: "/iconf.png",
  },
  {
    number: "02",
    title: "Research & Advocacy",
    description:
      "Using research and evidence to influence policy, challenge inequality and amplify the voices of communities.",
    image: "/iconc.png",
  },
  {
    number: "03",
    title: "Community Engagement",
    description:
      "Working alongside communities to strengthen participation, build awareness and support lasting change.",
    image: "/icond.png",
  },
  {
    number: "04",
    title: "Strategic Partnerships",
    description:
      "Building meaningful collaborations with organizations and stakeholders to extend our collective impact.",
    image: "/iconb.png",
  },
];

export default function Approach() {
  const [activeIndex, setActiveIndex] = useState(0);

  const active = approaches[activeIndex];

  return (
    <section className="w-full bg-[#F3F5F2] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">

        {/* Section introduction */}
        <div className="mb-12 max-w-2xl sm:mb-16">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-[#387F91]">
            Our Approach
          </p>

          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#0B3A4A] sm:text-4xl lg:text-5xl">
            How we turn commitment into action.
          </h2>

          <p className="mt-5 max-w-xl text-base leading-7 text-[#52666B]">
            We bring together different strategies to address the challenges
            affecting human rights, health equity and justice.
          </p>
        </div>

        {/* DESKTOP */}
        <div className="hidden lg:grid lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#71868A]">
              Explore an approach
            </p>

            <div>
              {approaches.map((approach, index) => {
                const isActive = activeIndex === index;

                return (
                  <button
                    key={approach.number}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-pressed={isActive}
                    className={`flex w-full items-center gap-5 px-5 py-6 text-left transition-colors duration-200 ${
                      isActive
                        ? "bg-[#0B3A4A] text-white"
                        : "text-[#52666B] hover:bg-white hover:text-[#0B3A4A]"
                    }`}
                  >
                    <span
                      className={`text-sm ${
                        isActive ? "text-[#8BC7D2]" : "text-[#829397]"
                      }`}
                    >
                      {approach.number}
                    </span>

                    <span className="flex-1 text-lg font-medium">
                      {approach.title}
                    </span>

                    <svg
                      className={`h-5 w-5 transition-transform ${
                        isActive ? "translate-x-1 text-[#8BC7D2]" : ""
                      }`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content panel */}
          <div
            className="relative flex min-h-[390px] flex-col justify-between bg-[#0B3A4A] p-10 text-white"
            aria-live="polite"
          >
            <div className="flex items-start justify-between gap-6">
              <span className="text-sm font-medium tracking-widest text-[#8BC7D2]">
                {active.number} / 04
              </span>

              <div className="relative h-28 w-28 shrink-0">
                <Image
                  src={active.image}
                  alt=""
                  fill
                  sizes="112px"
                  className="object-contain"
                />
              </div>
            </div>

            <div key={active.number} className="mt-10 max-w-lg">
              <h3 className="text-3xl font-semibold leading-tight">
                {active.title}
              </h3>

              <p className="mt-5 max-w-md text-base leading-7 text-white/85">
                {active.description}
              </p>
            </div>

            <div className="mt-10 flex gap-2">
              {approaches.map((approach, index) => (
                <span
                  key={approach.number}
                  className={`h-1 transition-all duration-300 ${
                    index === activeIndex
                      ? "w-10 bg-[#5FAFC2]"
                      : "w-5 bg-white/30"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* MOBILE AND TABLET */}
        <div className="space-y-3 lg:hidden">
          <p className="mb-5 text-sm font-medium text-[#52666B]">
            Select an approach to explore how we work.
          </p>

          {approaches.map((approach, index) => {
            const isActive = activeIndex === index;

            return (
              <div key={approach.number}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(isActive ? -1 : index)}
                  aria-expanded={isActive}
                  aria-controls={`approach-content-${index}`}
                  className={`flex min-h-[72px] w-full items-center gap-4 px-5 py-5 text-left transition-colors ${
                    isActive
                      ? "bg-[#0B3A4A] text-white"
                      : "bg-white text-[#0B3A4A] hover:bg-[#E8EFEC]"
                  }`}
                >
                  <span
                    className={`text-sm ${
                      isActive ? "text-[#8BC7D2]" : "text-[#829397]"
                    }`}
                  >
                    {approach.number}
                  </span>

                  <span className="flex-1 text-base font-semibold sm:text-lg">
                    {approach.title}
                  </span>

                  <svg
                    className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                      isActive ? "rotate-180 text-[#8BC7D2]" : ""
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                {isActive && (
                  <div
                    id={`approach-content-${index}`}
                    className="bg-[#0B3A4A] px-5 pb-7 pt-3 text-white"
                  >
                    <div className="flex items-center justify-between gap-5">
                      <p className="max-w-sm text-sm leading-7 text-white/90 sm:text-base">
                        {approach.description}
                      </p>

                      <div className="relative h-16 w-16 shrink-0 sm:h-20 sm:w-20">
                        <Image
                          src={approach.image}
                          alt=""
                          fill
                          sizes="80px"
                          className="object-contain"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
