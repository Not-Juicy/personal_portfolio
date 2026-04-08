import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="px-5 lg:px-28 flex justify-between flex-col lg:flex-row" id="about">
      <motion.div
        className="lg:w-1/2"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 10 }}
        viewport={{ once: true }}
      >
        <a href="/assets/Cv.png" download="Cv.png">
          <img src="/assets/about-me.svg" alt="About Me Illustration" />
        </a>
      </motion.div>

      <motion.div
        className="lg:w-1/2 lg:pl-20"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 10, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <h2 className="lg:text-4xl text-2xl mt-4 lg:mt-0">
          About <span className="font-extrabold">Me</span>
        </h2>

        <p className="text-[#71717A] text-sm/6 lg:text-base mt-5 lg:mt-10">
          I'm a passionate UX/UI Designer specializing in user research, wireframing, and visual design. I thrive on blending user-centric design principles with creative aesthetics to build high-performing, user-friendly digital products.
        </p>

        <p className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5">
          My design journey started with a fascination for colors and layouts, and since then, I've continuously evolved, taking on new challenges in web design and poster design. Today, I create user-centric interfaces using tools like Figma, Adobe XD, Photoshop, and Illustrator.
        </p>

        <p className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5">
          Beyond design, I enjoy exploring creative typography, following visual trends, and contributing to the design community. Feel free to connect with me for your next design project!
        </p>
      </motion.div>
    </div>
  );
}
