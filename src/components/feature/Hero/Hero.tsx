import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[600px] overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("/hero-bg.webp")',
          filter: 'brightness(0.8)'
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end p-8 lg:p-16">
        <div className="text-white max-w-3xl">
          <h1 className="text-heading-xl mb-2">
            AJIT ASHATAI
            <br />
            ANANTRAO PAWAR
          </h1>
          <div className="space-y-1">
            <h2 className="text-heading-md text-primary-light">
              Hon. Deputy Chief Minister
            </h2>
            <p className="text-lg">Maharashtra</p>
          </div>
        </div>
        
        <div className="mt-8">
          <h3 className="text-white text-2xl font-heading">
            Manus
            <br />
            JivaBhavacha...
          </h3>
        </div>
      </div>
    </section>
  );
};

export default Hero; 