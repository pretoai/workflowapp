import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#FF69B4] relative z-50">
      {/* Minister Image - Positioned to overlap */}
      <div className="absolute left-12 bottom-0">
        <img 
          src="/footer-lead.png" 
          alt="Minister" 
          className="h-[240px] -mt-40 object-contain"
          style={{ marginBottom: '-1px' }} // Ensure perfect alignment with footer bottom
        />
      </div>

      <div className="container mx-auto relative">
        <div className="flex items-center justify-between py-4">
          {/* Left Section - Text Only (Image is absolute positioned) */}
          <div className="flex items-center">
            {/* Spacer for image */}
            <div className="w-[220px]"></div>
            <div className="text-white pl-8">
              <h2 className="text-[26px] font-bold tracking-wider uppercase leading-tight">
                AJIT ASHATAI ANANTRAO PAWAR
              </h2>
              <p className="text-[17px] font-light mt-0.5">
                Hon. Deputy Chief Minister, Maharashtra
              </p>
            </div>
          </div>

          {/* Right Section - Marathi Text */}
          <div className="text-white pr-12">
            <h3 className="text-[32px] font-devanagari tracking-wide">
              माणूस जिवाभावाचा...
            </h3>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 