import React from 'react';

interface MseEmblemProps {
  className?: string;
}

export const MseEmblem: React.FC<MseEmblemProps> = ({
  className = 'w-16 h-16 sm:w-20 sm:h-20',
}) => {
  return (
    <div
      className={`${className} rounded-xl bg-[#2E0872] border border-[#DFD1EA] p-0.5 flex items-center justify-center shrink-0 shadow-2xs overflow-hidden`}
    >
      <img
        src="/assets/aistudio/Gemini_Generated_Image_4lks494lks494lks_a93f8b83.jpg"
        alt="TYT Türkçe, AYT Edebiyat Online Test simgesi"
        className="w-full h-full object-cover rounded-[10px]"
      />
    </div>
  );
};
