import React from 'react';
import { motion } from 'framer-motion';
import gymData from '../Data/gymData.json';

const Pricing = () => {
  return (
    <section id="pricing" className="py-20">
      <div className="container mx-auto">
        <h2 className="text-4xl text-center font-bold">Pricing Plans</h2>
        <div className="flex flex-wrap justify-center mt-10 gap-8">
          {gymData.pricing.map(plan => (
            <motion.div
              key={plan.id}
              className="p-8 bg-gray-800 rounded-lg shadow-lg text-center transform hover:scale-105 transition-transform"
              initial={{ opacity: 0, rotateY: 90 }}
              whileInView={{ opacity: 1, rotateY: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold">{plan.tier}</h3>
              <p className="text-4xl font-extrabold text-primary my-4">{plan.price}</p>
              <ul className="text-left space-y-2">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center">
                    <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="mt-8 px-6 py-3 bg-primary text-white font-bold rounded-full w-full">
                Choose Plan
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;