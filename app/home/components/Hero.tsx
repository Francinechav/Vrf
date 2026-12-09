
"use client";

import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";

const textReveal = {
  hidden: {
    opacity: 0,
    y: 24,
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

const buttonReveal = {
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

export default function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative isolate flex min-h-[100svh] w-full items-center overflow-hidden bg-[#0B3A4A]">

        {/* ANIMATED BACKGROUND */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{ backgroundImage: "url('/hero_50.jpg')" }}
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{
            duration: 12,
            ease: "easeOut",
          }}
        />

        {/* OVERLAY */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[#0B3A4A]/62"
        />

        <div className="mx-auto w-full max-w-6xl px-6 py-18 sm:py-24 lg:px-8">

          {/* HERO CONTENT */}
          <motion.div
            className="max-w-3xl text-white"
            initial="hidden"
            animate="visible"
          >

            {/* HEADING */}
            <motion.h1
              variants={textReveal}
              className="text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
            >
              Empowering Lives,
              <br />
              Protecting Rights.
            </motion.h1>

            {/* DESCRIPTION */}
            <motion.p
              variants={textReveal}
              transition={{ delay: 0.25 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
            >
              Our commitment to human rights, health equity
              and justice in Malawi.
            </motion.p>

            {/* BUTTONS */}
            <motion.div
              variants={buttonReveal}
              transition={{ delay: 0.5 }}
              className="mt-9 flex flex-col gap-4 sm:flex-row"
            >
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#5FAFC2] px-8 py-3 text-sm font-semibold text-[#0B3A4A] transition-colors duration-200 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Get Involved
              </Link>

              <Link
                href="#who"
                className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/70 px-8 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-white hover:text-[#0B3A4A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Learn More
              </Link>
            </motion.div>

          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
