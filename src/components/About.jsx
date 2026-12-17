import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const ServiceCard = ({ index, title, icon }) => (
  <Tilt
    className='xs:w-[250px] w-[calc(50%-10px)]'
    tiltMaxAngleX={45}
    tiltMaxAngleY={45}
    scale={1}
    transitionSpeed={450}
  >
    <motion.div
      variants={fadeIn("right", "spring", index * 0.5, 0.75)}
      className='w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card'
    >
      <div className='bg-tertiary rounded-[20px] sm:py-5 sm:px-12 sm:min-h-[280px] py-4 px-3 min-h-[150px] flex justify-evenly items-center flex-col'>
        <img
          src={icon}
          alt='web-development'
          className='sm:w-16 sm:h-16 w-10 h-10 object-contain'
        />

        <h3 className='text-white sm:text-[20px] text-[15px] font-bold text-center'>
          {title}
        </h3>
      </div>
    </motion.div>
  </Tilt>
);

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <div className='flex flex-col-reverse md:flex-row md:items-start gap-10'>
      <div className='flex-1'>
      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className='mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]'
      >
        I’m a Full Stack Developer at Lock My College in Lucknow. I build
        mobile-first admissions tools with Next.js and React, from the first
        form field to deployment on Vercel. For our CAT predictor, I turned
        exam marking rules into instant score and percentile estimates.
      </motion.p>

      <motion.p
        variants={fadeIn("", "", 0.2, 1)}
        className='mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]'
      >
        I’ve built a QR check-in system for events, a peer-to-peer file
        sharing app and a 3D storefront with Three.js. I also customize
        Shopify themes in Liquid and work with marketing teams on landing
        pages, search metadata and social previews.
      </motion.p>

      <motion.p
        variants={fadeIn("", "", 0.3, 1)}
        className='mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]'
      >
        I graduated in Computer Science Engineering from Babu Banarasi Das
        Northern India Institute of Technology. At Softpro India, I used
        Python to clean and visualize product quality data. Outside of work,
        I’ve competed in basketball at the state level.
      </motion.p>
      </div>

      <motion.div
        variants={fadeIn("up", "spring", 0.2, 0.75)}
        className='mt-4 shrink-0 self-center md:self-start'
      >
        <div className='green-pink-gradient p-[2px] rounded-[20px] shadow-card'>
          <img
            src='/vinay-kumar.jpg'
            alt='Vinay Kumar, Full Stack Developer from Lucknow'
            width='280'
            height='280'
            loading='lazy'
            className='w-[220px] h-[220px] sm:w-[280px] sm:h-[280px] rounded-[18px] object-cover'
          />
        </div>
      </motion.div>
      </div>

      <div className='sm:mt-20 mt-10 flex flex-wrap sm:gap-10 gap-5'>
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
