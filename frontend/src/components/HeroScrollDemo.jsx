import React from 'react';
import { motion } from 'framer-motion';
import ContainerScroll from './ContainerScroll';

const HeroScrollDemo = () => {
  return (
    <ContainerScroll
      titleComponent={
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold text-slate-100 mb-4"
          >
            Child Immunization &<br />
            <span className="text-gradient">Pre-Pregnancy Care</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto"
          >
            Comprehensive health management system for immunization tracking and pre-pregnancy checkups
          </motion.p>
        </div>
      }
    >
      <div className="scroll-card bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-lg rounded-2xl border border-slate-700/50 p-8 shadow-2xl">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-cyan-500/10 rounded-xl border border-cyan-500/20">
            <div className="text-3xl font-bold text-cyan-400 mb-2">500+</div>
            <div className="text-slate-400">Patients Served</div>
          </div>
          <div className="text-center p-6 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
            <div className="text-3xl font-bold text-emerald-400 mb-2">50+</div>
            <div className="text-slate-400">Healthcare Providers</div>
          </div>
          <div className="text-center p-6 bg-cyan-500/10 rounded-xl border border-cyan-500/20">
            <div className="text-3xl font-bold text-cyan-400 mb-2">98%</div>
            <div className="text-slate-400">Satisfaction Rate</div>
          </div>
        </div>
      </div>
    </ContainerScroll>
  );
};

export default HeroScrollDemo;
