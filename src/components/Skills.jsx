import React, { useState } from "react";
import { motion } from "framer-motion";
import { CgFigma } from "react-icons/cg";
import { SiAdobexd, SiAdobephotoshop, SiAdobeillustrator, SiSketch, SiCanva, SiWordpress } from "react-icons/si";
import { MdOutlineWeb, MdSearch, MdOutlinePalette } from "react-icons/md";

export default function Skills() {
  const [skills] = useState([
    { id: 1, name: "Figma", icon: <CgFigma size={50} /> },
    { id: 2, name: "Adobe XD", icon: <SiAdobexd size={50} /> },
    { id: 3, name: "Photoshop", icon: <SiAdobephotoshop size={50} /> },
    { id: 4, name: "Illustrator", icon: <SiAdobeillustrator size={50} /> },
    { id: 5, name: "Sketch", icon: <SiSketch size={50} /> },
    { id: 6, name: "Canva", icon: <SiCanva size={50} /> },
    { id: 7, name: "WordPress", icon: <SiWordpress size={50} /> },
    { id: 8, name: "Web Design", icon: <MdOutlineWeb size={50} /> },
    { id: 9, name: "UX Research", icon: <MdSearch size={50} /> },
    { id: 10, name: "Poster Design", icon: <MdOutlinePalette size={50} /> },
  ]);

  const [experiences] = useState([
    {
      id: 1,
      company: "SETEC Institute",
      role: "Design Student / UI Designer",
      period: "2024 - Present",
      description:
        "Worked on various design projects including UI/UX design, poster creation, and web design. Developed creative layouts and visual assets for academic and practical projects, focusing on typography and user experience.",
      logo: "/assets/houn-logo.png",
    },
    {
      id: 2,
      company: "Spring Academy",
      role: "Marketing & Sales Intern",
      period: "2023 - 2024",
      description:
        "Completed a professional internship focused on marketing and sales strategies. Created promotional design materials, including social media assets and marketing brochures, to help drive brand awareness and engagement.",
      logo: "/assets/houn-logo.png",
    },
  ]);

  return (
    <div className="mt-3 lg:mt-16" id="skills">
      <div className="px-5 lg:px-28">

        <motion.h2
          className="text-2xl lg:text-4xl text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          My <span className="font-extrabold">Skills</span>
        </motion.h2>

        {/* Skill Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-5 text-lg font-bold mt-7 lg:mt-16 w-full place-items-center gap-y-6 lg:gap-y-12">
          {skills.map((skill) => (
            <motion.div
              key={skill.id}
              className="bg-white border-2 hover:bg-black hover:text-white transition-all cursor-pointer border-black rounded p-3 h-36 w-36 lg:h-44 lg:w-44 flex flex-col items-center justify-center gap-5"
              initial={{ opacity: 0, y: 5 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: skill.id * 0.1 }}
              viewport={{ once: true }}
            >
              {skill.icon}
              <p>{skill.name}</p>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Experience Section */}
      <div className="bg-black w-full my-8 py-8 lg:my-16 lg:py-16">
        <motion.h2
          className="text-2xl lg:text-4xl text-center text-white"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          My <span className="font-extrabold">Experience</span>
        </motion.h2>

        {/* Experience Cards */}
        <div className="px-5 lg:px-28 my-8 lg:mt-16 space-y-10">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              className="bg-black p-5 border border-[#D4D4D8] rounded-md hover:bg-[#27272A] transition-all cursor-pointer"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 10,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
            >
              <div className="flex justify-between flex-col items-start lg:flex-row lg:items-center">
                <div className="flex items-center gap-5">
                  <img className="w-7" src={exp.logo} alt="" />
                  <h2 className="font-semibold text-white text-lg lg:text-xl">
                    {exp.role} at {exp.company}
                  </h2>
                </div>
                <span className="text-[#D4D4D8] font-semibold text-sm mt-4 lg:mt-0 lg:text-base">
                  {exp.period}
                </span>
              </div>
              <p className="text-[#D4D4D8] mt-6 text-sm/6 lg:text-base font-light">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
