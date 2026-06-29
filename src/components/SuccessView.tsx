import React from 'react';
import { motion } from 'motion/react';

interface SuccessViewProps {
  email: string;
  onSignOut: () => void;
}

export const SuccessView: React.FC<SuccessViewProps> = ({
  onSignOut
}) => {
  return (
    <div className="w-full max-w-[620px] mx-auto py-12 px-4 flex items-center justify-center">
      {/* Main card matching the screenshot layout and styling */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="w-full bg-white rounded-3xl border border-slate-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 md:p-12 space-y-8 text-center"
      >
        {/* Success message header */}
        <div className="space-y-4 pt-4">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Response recorded
          </h2>
          
          <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-md mx-auto">
            Your response has been recorded successfully. Your CAC Buddy will reach out shortly.
          </p>
        </div>

        {/* Action Button */}
        <div className="pt-2 pb-2">
          <button
            onClick={onSignOut}
            className="w-full bg-[#0B1320] hover:bg-slate-950 text-white font-semibold py-3.5 px-6 rounded-xl transition-all duration-200 text-sm cursor-pointer"
          >
            Sign in
          </button>
        </div>
      </motion.div>
    </div>
  );
};

