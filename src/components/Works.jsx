import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
const tagColors = ["blue-text-gradient", "green-text-gradient", "pink-text-gradient"];
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  url,
  live_links,
}) => {
  return (
    <motion.div
      variants={fadeIn("up", "spring", index * 0.12, 0.75)}
      className='shrink-0 w-[85%] sm:w-auto snap-start'
    >
      <Tilt
        tiltMaxAngleX={45}
        tiltMaxAngleY={45}
        scale={1}
        transitionSpeed={450}
        className='bg-tertiary p-5 rounded-2xl sm:w-[360px] w-full'
      >
        <a
          href={url}
          target='_blank'
          rel='noopener noreferrer'
          aria-label={`Open ${name} in a new tab`}
          className='relative block w-full sm:h-[230px] h-[180px]'
        >
          <img
            src={image}
            alt=""
            loading="lazy"
            className='w-full h-full object-cover rounded-2xl'
          />
          <span className='absolute top-3 right-3 black-gradient w-10 h-10 rounded-full flex justify-center items-center text-white text-xl'>
            ↗
          </span>
        </a>

        <div className='mt-5'>
          <h3 className='text-white font-bold text-[24px]'><a href={url} target='_blank' rel='noopener noreferrer'>{name}</a></h3>
          <p className='mt-2 text-secondary text-[14px]'>{description}</p>
        </div>

        <div className='mt-4 flex flex-wrap gap-2'>
          {tags.map((tag, i) => (
            <p
              key={`${name}-${tag}`}
              className={`text-[14px] ${tagColors[i]}`}
            >
              #{tag}
            </p>
          ))}
        </div>

        {live_links && live_links.length > 0 && (
          <div className='mt-4 flex flex-wrap gap-2'>
            {live_links.map((link) => (
              <a
                key={link}
                href={`https://${link}`}
                target='_blank'
                rel='noreferrer'
                onClick={(e) => e.stopPropagation()}
                className='text-[12px] px-3 py-1 rounded-full bg-black-100 text-secondary hover:text-white hover:bg-tertiary transition-colors'
              >
                {link}
              </a>
            ))}
          </div>
        )}
      </Tilt>
    </motion.div>
  );
};

const Works = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} `}>My work</p>
        <h2 className={`${styles.sectionHeadText}`}>Projects.</h2>
      </motion.div>

      <div className='w-full flex'>
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
        >
          Explore the tools I’ve built for college admissions, event check-in
          and file sharing, alongside my work on 3D and Shopify storefronts.
          Select a preview to open the live project.
        </motion.p>
      </div>

      <p className='sm:hidden mt-8 text-secondary text-[13px]'>Swipe to see more projects →</p>

      <div className='sm:mt-20 mt-3 flex gap-5 sm:gap-7 overflow-x-auto snap-x snap-mandatory pb-4 sm:flex-wrap sm:overflow-visible sm:pb-0'>
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "projects");
