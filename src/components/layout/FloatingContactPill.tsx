import React, { useState } from 'react';
import { X } from 'lucide-react';

export const FloatingContactPill: React.FC = () => {
  const [showBubble, setShowBubble] = useState(true);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-2.5 pointer-events-none">
      {showBubble && (
        <div className="hidden xl:flex pointer-events-auto relative items-center gap-3 rounded-2xl bg-white text-[#0A1128] px-3.5 py-2.5 shadow-[0_14px_40px_-10px_rgba(0,0,0,0.45)] border border-slate-200 max-w-[265px]">
          <img
            src="/brand/founder-avatar.webp"
            alt="Ghaith Soltani"
            width="36"
            height="36"
            className="w-9 h-9 rounded-full object-cover object-top border border-[#2F80ED]/45 shrink-0 bg-[#060B1A]"
          />
          <button
            type="button"
            onClick={scrollToContact}
            className="text-left text-[11.5px] leading-snug font-medium text-[#0A1128] hover:text-[#1D68CC] transition-colors cursor-pointer"
          >
            Hi, I’m Ghaith — have an AI or automation project? Let’s talk.
          </button>
          <button
            type="button"
            onClick={() => setShowBubble(false)}
            aria-label="Dismiss quick contact prompt"
            className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#0A1128] text-white flex items-center justify-center border border-white/20 hover:bg-[#1D68CC] transition-colors cursor-pointer"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={scrollToContact}
        aria-label="Message us"
        className="pointer-events-auto inline-flex items-center gap-2 h-10 sm:h-11 px-3.5 sm:px-4 rounded-full bg-[#0F1836]/95 hover:bg-[#152147] text-white text-xs sm:text-sm font-semibold border border-white/15 hover:border-[#2F80ED]/65 shadow-[0_12px_32px_rgba(0,0,0,0.5)] backdrop-blur-md transition-colors cursor-pointer"
      >
        <img
          src="/brand/ai-solutions-mark.webp"
          alt=""
          width="20"
          height="20"
          className="w-5 h-5 rounded-sm object-cover"
        />
        <span className="hidden sm:inline">Message us</span>
      </button>
    </div>
  );
};
