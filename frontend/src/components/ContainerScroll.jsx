import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import '../styles/container-scroll-animation.css';

const ContainerScroll = ({ children, titleComponent }) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  const scaleDimensions = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0.6]);

  return (
    <div ref={containerRef} className="container-scroll-wrapper relative">
      <div className="py-20 md:py-40">
        {titleComponent}
        <motion.div
          style={{
            scale: scaleDimensions,
            opacity: opacity
          }}
          className="container-scroll-inner mt-12"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
};

export default ContainerScroll;
