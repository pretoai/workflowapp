import React from 'react';
import Header from '../../components/layout/Header/Header';
import Hero from '../../components/feature/Hero/Hero';
import LoginForm from '../../components/feature/LoginForm/LoginForm';
import WelcomeMessage from '../../components/feature/WelcomeMessage/WelcomeMessage';
import Footer from '../../components/layout/Footer/Footer';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 flex flex-col">
        <Hero />
        <section className="container mx-auto px-4 py-12 flex-1">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <WelcomeMessage />
            <div className="lg:sticky lg:top-8">
              <LoginForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Home; 