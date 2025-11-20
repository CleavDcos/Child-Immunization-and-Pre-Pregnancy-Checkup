import React from 'react';
import { motion } from 'framer-motion';

const Loading = ({ text = 'Loading...' }) => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-900">
      <div className="text-center">
        <motion.div
          className="inline-block w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
        <p className="mt-4 text-slate-400">{text}</p>
      </div>
    </div>
  );
};

export default Loading;
