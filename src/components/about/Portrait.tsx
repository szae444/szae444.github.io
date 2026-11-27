"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

/** A small stack of prints: the portrait on top, a blank sheet tucked behind. B&W until hovered. */
export default function Portrait() {
  const reduce = useReducedMotion();

  return (
    <figure className="group relative mx-auto w-[min(72vw,280px)] md:mx-0">
      <div
        aria-hidden
        className="absolute inset-0 translate-x-3 translate-y-2 rotate-[4deg] rounded-[3px] bg-[#e8e8e4] shadow-lg transition-transform duration-700 group-hover:translate-x-5 group-hover:rotate-[7deg]"
      />
      <motion.div
        initial={reduce ? false : { opacity: 0, rotate: -8, y: 30 }}
        whileInView={{ opacity: 1, rotate: -2, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-[3px] bg-[#f6f6f3] p-2.5 pb-10 shadow-2xl transition-transform duration-700 group-hover:rotate-0"
      >
        <div className="relative aspect-[2/3] overflow-hidden bg-[#dfe3ea]">
          <Image
            src="/work/sebastian.jpg"
            alt="Sebastian Lazarte in a grey jacket, seated on a wooden stool in a white studio"
            fill
            sizes="280px"
            className="object-cover transition-[filter,transform] duration-700 group-hover:scale-[1.03] [@media(hover:hover)]:grayscale [@media(hover:hover)]:group-hover:grayscale-0"
          />
        </div>
        <figcaption className="label absolute inset-x-3 bottom-3 flex justify-between text-[#6c6c6a]">
          <span>Sebastian L.</span>
          <span>fig. 01</span>
        </figcaption>
      </motion.div>
    </figure>
  );
}
