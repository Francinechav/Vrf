
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";

const textReveal = {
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

const imageReveal = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 2.85,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export default function WhoWeAre() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="who"
        className="w-full bg-[#FAFAF7] py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">

          {/* SECTION INTRO */}
          <motion.div
            className="mx-auto mb-10 max-w-2xl text-center sm:mb-12"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
          >
            <motion.h2
              variants={textReveal}
              className="text-3xl font-semibold tracking-tight text-[#0B3A4A] sm:text-4xl"
            >
              Who We Are
            </motion.h2>

            <motion.p
              variants={textReveal}
              className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#697477] sm:text-base"
            >
              Advancing human rights, health equity and access to justice
              for communities across Malawi.
            </motion.p>
          </motion.div>

          {/* IMAGE AND CONTENT */}
          <div className="mx-auto grid max-w-5xl items-center gap-7 md:grid-cols-[0.95fr_1.05fr] md:gap-8 lg:gap-9">

            {/* IMAGE */}
            <motion.div
              variants={imageReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
              className="relative aspect-[3/2] w-full overflow-hidden rounded-lg"
            >
              <Image
                src="/va.jpg"
                alt="Vital Rights Foundation community activities"
                fill
                sizes="(max-width: 768px) 100vw, 45vw"
                className="object-cover"
              />
            </motion.div>

            {/* TEXT */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
              className="max-w-xl"
            >
              <motion.p
                variants={textReveal}
                className="text-[15px] leading-[1.8] text-[#53666A] sm:text-base"
              >
                Vital Rights Foundation is committed to advancing
                human rights, health equity and access to justice
                in Malawi. Across communities, women and adolescents
                continue to face barriers to quality healthcare,
                legal protection and the opportunity to exercise
                their fundamental rights.
              </motion.p>

              <motion.p
                variants={textReveal}
                className="mt-5 text-[15px] leading-[1.8] text-[#53666A] sm:text-base"
              >
                We believe that health is a fundamental human right,
                not a privilege. Our work is rooted in the pursuit
                of dignity, equality and justice for every Malawian.
              </motion.p>

              <motion.div variants={textReveal}>
                <Link
                  href="/about"
                  className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#0B3A4A] transition-colors hover:text-[#387F91]"
                >
                  More about the foundation

                  <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
