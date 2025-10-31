import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="bg-cover bg-center h-screen flex items-center" style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}>
      <div className="container mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl font-bold">Unleash Your Potential</h1>
          <p className="mt-4 text-xl">Join the best fitness community in the city.</p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="mt-8 px-6 py-3 bg-primary text-white font-bold rounded-full"
          >
            Get Started
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;