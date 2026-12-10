
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";

export default function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#0B3A4A]">

        {/* Background image */}
        <Image
          src="/hero_50.jpg"
          alt="Vital Rights Foundation"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Image overlay */}
        <div className="absolute inset-0 bg-[#102E35]/55" />

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.65 }}
          className="relative z-10 mx-auto w-full max-w-4xl px-5 pb-12 pt-28 text-center sm:px-8 sm:pt-32"
        >

<h1 className="text-[2.6rem] font-medium leading-[1.15] tracking-[-0.035em] text-white sm:text-[3.2rem] lg:text-[3.65rem]">
  Advancing Rights,
  <span className="mt-1 block font-serif text-[1.08em] font-normal italic tracking-[-0.045em]">
    Improving Lives.
  </span>
</h1>


          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
            Working towards a Malawi where everyone can enjoy
            their human rights, access quality healthcare and
            live with dignity.
          </p>

          <div className="mt-9">
            <Link
              href="/about"
              className="inline-flex items-center rounded-md bg-[#387F91] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#2D6D7D]"
            >
              Discover Our Work
            </Link>
          </div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
