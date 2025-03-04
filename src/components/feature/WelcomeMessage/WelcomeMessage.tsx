import React from 'react';

const WelcomeMessage: React.FC = () => {
  return (
    <section className="max-w-2xl p-8 lg:p-12">
      <h2 className="text-2xl font-heading font-semibold mb-6">
        Welcome to the portal, please start with your application.
      </h2>
      
      <div className="space-y-4 text-text-secondary">
        <p>
          Taking care of the health of every citizen of Maharashtra is our true commitment.
          The Deputy Chief Minister's Medical Assistance Cell does not just provide financial
          aid, but also offers support and hope to those in need.
        </p>
        
        <p>
          We are committed to ensuring that no one is deprived of treatment due to financial
          difficulties. By providing immediate assistance for the treatment of serious
          illnesses, we stand with you and your family. Your health is our responsibility,
          and we are always with you.
        </p>

        <div className="pt-4 space-y-2">
          <p className="font-semibold">Jai Maharashtra!</p>
          <p className="text-navy font-heading">
            Hon. Deputy Chief Minister, Maharashtra State
          </p>
        </div>
      </div>
    </section>
  );
};

export default WelcomeMessage; 