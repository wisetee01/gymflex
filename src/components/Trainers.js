import React from 'react';
import { motion } from 'framer-motion';
import gymData from '../Data/gymData.json';

const Trainers = () => {
  return (
    <section id="trainers" className="py-20">
      <div className="container mx-auto">
        <h2 className="text-4xl text-center font-bold">Meet Our Trainers</h2>
        <div className="flex flex-wrap justify-center mt-10 gap-8">
          {gymData.trainers.map(trainer => (
            <motion.div
              key={trainer.id}
              className="p-6 bg-gray-800 rounded-lg shadow-lg max-w-sm text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <img src={trainer.image} alt={trainer.name} className="rounded-full w-32 h-32 mx-auto mb-4 object-cover" />
              <h3 className="text-xl font-semibold">{trainer.name}</h3>
              <p className="text-gray-400">{trainer.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trainers;