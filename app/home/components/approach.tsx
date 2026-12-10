
"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";

const approaches = [
  {
    number: "01",
    title: "Legal Empowerment",
    description:
      "Supporting individuals and communities with legal knowledge, resources and pathways to access justice.",
    image: "/vdd.jpg",
  },
  {
    number: "02",
    title: "Research & Advocacy",
    description:
      "Using research and evidence to influence policy, challenge inequality and amplify the voices of communities.",
    image: "/vrr.jpg",
  },
  {
    number: "03",
    title: "Community Engagement",
    description:
      "Working alongside communities to strengthen participation, build awareness and support lasting change.",
    image: "/vr.jpg",
  },
  {
    number: "04",
    title: "Strategic Partnerships",
    description:
      "Building meaningful collaborations with organizations and stakeholders to extend our collective impact.",
    image: "/vl.jpg",
  },
];

const reveal = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export default function Approach() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <MotionConfig reducedMotion="user">
      <section className="w-full bg-[#FAFAF7] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">

          {/* INTRODUCTION */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mx-auto mb-12 max-w-2xl text-center sm:mb-14"
          >
            <motion.p
              variants={reveal}
              className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#387F91]"
            >
              Our Approach
            </motion.p>

            <motion.h2
              variants={reveal}
              className="text-3xl font-semibold leading-tight tracking-tight text-[#0B3A4A] sm:text-4xl"
            >
              How we turn commitment into action.
            </motion.h2>

            <motion.p
              variants={reveal}
              className="mx-auto mt-4 max-w-xl text-[15px] leading-7 text-[#626B6E] sm:text-base"
            >
              We bring together different strategies to address
              the challenges affecting human rights, health equity
              and justice.
            </motion.p>
          </motion.div>

          {/* APPROACH CARDS */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            onMouseLeave={() => setActiveIndex(0)}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {approaches.map((approach, index) => {
              const isActive = activeIndex === index;

              return (
                <motion.article
                  key={approach.number}
                  variants={reveal}
                  tabIndex={0}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  className={`group relative isolate flex min-h-[270px] cursor-pointer flex-col justify-between overflow-hidden rounded-md p-6 outline-none transition-shadow duration-500 hover:shadow-xl focus-visible:shadow-xl sm:min-h-[300px] ${
                    isActive ? "bg-[#0B3A4A]" : "bg-white"
                  }`}
                >
                  {/* INDIVIDUAL BACKGROUND IMAGE */}
                  <Image
                    src={approach.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className={`absolute inset-0 -z-20 object-cover transition-all duration-700 ease-out ${
                      isActive
                        ? "scale-100 opacity-100"
                        : "scale-105 opacity-0"
                    }`}
                  />

                  {/* DARK OVERLAY */}
                  <div
                    className={`absolute inset-0 -z-10 bg-[#0B3A4A]/65 transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  {/* TOP */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-medium transition-colors duration-300 ${
                        isActive ? "text-[#A9D7DD]" : "text-[#387F91]"
                      }`}
                    >
                      {approach.number}
                    </span>

                    <span
                      className={`text-lg transition-all duration-300 ${
                        isActive
                          ? "translate-x-0 text-white opacity-100"
                          : "-translate-x-2 text-white opacity-0"
                      }`}
                    >
                      ↗
                    </span>
                  </div>

                  {/* CONTENT */}
                  <div>
                    <h3
                      className={`text-xl font-semibold leading-snug transition-colors duration-300 ${
                        isActive ? "text-white" : "text-[#0B3A4A]"
                      }`}
                    >
                      {approach.title}
                    </h3>

                    <p
                      className={`mt-3 text-sm leading-6 transition-all duration-500 ${
                        isActive
                          ? "max-h-28 translate-y-0 text-white/85 opacity-100"
                          : "max-h-0 translate-y-3 overflow-hidden text-white/85 opacity-0"
                      }`}
                    >
                      {approach.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>

        </div>
      </section>
    </MotionConfig>
  );
}
