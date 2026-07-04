import React from 'react';
import { motion } from 'motion/react';

export const ClosedView: React.FC = () => {
  return (
    <div className="w-full max-w-[500px] mx-auto py-12 px-4 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="w-full bg-white rounded-2xl border border-slate-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 md:p-10 space-y-6 text-center"
      >
        {/* Header */}
        <div className="text-center space-y-2 pt-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">
            ISB HYDERABAD · PGP 2027
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            CAC Buddy Mapping
          </h2>
        </div>

        {/* Divider */}
        <div className="h-px bg-slate-100 w-full" />

        {/* Message */}
        <div className="space-y-4 py-2">
          <h3 className="text-xl font-bold text-slate-800">
            Form Closed
          </h3>
          <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-sm mx-auto">
            We are no longer accepting new responses for the CAC Buddy Mapping. 
            The buddy assignments and next steps will be shared with you shortly.
          </p>
        </div>

        {/* Subtle decorative element */}
        <div className="text-xs text-slate-400 font-medium pt-2">
          Thank you for your participation.
        </div>
      </motion.div>
    </div>
  );
};
