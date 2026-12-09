
"use client";

import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";

const challenges = [
  {
    number: "01",
    title: "Limited Healthcare Access",
    description:
      "Many underserved communities continue to face barriers to affordable and quality healthcare services.",
  },
  {
    number: "02",
    title: "Access to Justice",
    description:
      "Individuals whose rights are violated often struggle to access legal support and adequate protection.",
  },
  {
    number: "03",
    title: "Structural Inequality",
    description:
      "Poverty and discrimination continue to create unequal opportunities and deepen existing inequalities.",
  },
];

const textReveal = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 2.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const imageReveal = {
  hidden: {
    opacity: 0,
    x: -35,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 2.85,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const listReveal = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.25,
    },
  },
};

export default function Challenges() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="w-full bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">

          {/* INTRODUCTION */}
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">

            {/* HEADING */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
              variants={listReveal}
            >
              <motion.span
                variants={textReveal}
                className="text-xs font-semibold uppercase tracking-[0.16em] text-[#387F91]"
              >
                The Challenges We Address
              </motion.span>

              <motion.h2
                variants={textReveal}
                className="mt-5 max-w-2xl text-4xl font-semibold leading-[1.1] tracking-tight text-[#0B3A4A] sm:text-5xl lg:text-6xl"
              >
                The barriers are real. So is the need for change.
              </motion.h2>
            </motion.div>

            {/* INTRO PARAGRAPH */}
            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
              variants={textReveal}
              className="max-w-lg text-base leading-[1.8] text-[#626B6E] lg:pb-2"
            >
              Across Malawi, access to healthcare, legal protection
              and fundamental rights remains unequal. These challenges
              affect individuals, families and entire communities,
              particularly those already facing marginalisation.
            </motion.p>

          </div>

          {/* MAIN CONTENT */}
          <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_0.95fr] lg:items-center lg:gap-20">

            {/* IMAGE */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
              variants={imageReveal}
            >
              <div className="relative aspect-[5/4] w-full overflow-hidden sm:aspect-[4/3] lg:aspect-[5/4]">
                <Image
                  src="/vc.jpg"
                  alt="Community engagement and support"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </motion.div>

            {/* CHALLENGE LIST */}
            <motion.div
              className="flex flex-col gap-9 sm:gap-11"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
              variants={listReveal}
            >
              {challenges.map((challenge) => (
                <motion.article
                  key={challenge.number}
                  variants={{
                    hidden: {
                      opacity: 0,
                      x: 25,
                    },
                    visible: {
                      opacity: 1,
                      x: 0,
                      transition: {
                        duration: 2.65,
                        ease: [0.22, 1, 0.36, 1] as const,
                      },
                    },
                  }}
                  className="grid grid-cols-[48px_1fr] gap-4 sm:grid-cols-[60px_1fr] sm:gap-5"
                >
                  <span className="pt-1 text-2xl font-light tracking-tight text-[#5FAFC2] sm:text-3xl">
                    {challenge.number}
                  </span>

                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-[#0B3A4A] sm:text-2xl">
                      {challenge.title}
                    </h3>

                    <p className="mt-3 max-w-md text-sm leading-[1.8] text-[#697477] sm:text-base">
                      {challenge.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </motion.div>

          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
