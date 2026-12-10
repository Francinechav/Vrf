
"use client";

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

const reveal = {
  hidden: {
    opacity: 0,
    y: 18,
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

const listReveal = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

export default function Challenges() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="w-full bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">

          {/* INTRODUCTION */}
          <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-end md:gap-12">

            <motion.div
              variants={listReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
            >
              <motion.p
                variants={reveal}
                className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#387F91]"
              >
                The Challenges We Address
              </motion.p>

              <motion.h2
                variants={reveal}
                className="max-w-xl text-3xl font-semibold leading-[1.15] tracking-tight text-[#0B3A4A] sm:text-4xl lg:text-[2.8rem]"
              >
                The issues affecting lives and limiting opportunities.
              </motion.h2>
            </motion.div>

            <motion.p
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
              className="max-w-md text-[15px] leading-7 text-[#626B6E] md:pb-1"
            >
              Across Malawi, access to healthcare, legal protection
              and fundamental rights remains unequal. These challenges
              affect individuals, families and entire communities,
              particularly those already facing marginalisation.
            </motion.p>

          </div>

          {/* CHALLENGES */}
          <motion.div
            variants={listReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            className="mt-14 border-t border-[#E8ECE9] sm:mt-16"
          >
            {challenges.map((challenge) => (
              <motion.article
                key={challenge.number}
                variants={reveal}
                className="grid gap-3 border-b border-[#E8ECE9] py-7 sm:grid-cols-[70px_1fr_0.9fr] sm:items-center sm:gap-8 sm:py-9"
              >
                <span className="text-sm font-medium tabular-nums text-[#387F91]">
                  {challenge.number}
                </span>

                <h3 className="max-w-md text-xl font-semibold leading-snug tracking-tight text-[#0B3A4A] sm:text-2xl">
                  {challenge.title}
                </h3>

                <p className="max-w-lg text-sm leading-7 text-[#697477] sm:text-[15px]">
                  {challenge.description}
                </p>
              </motion.article>
            ))}
          </motion.div>

        </div>
      </section>
    </MotionConfig>
  );
}
