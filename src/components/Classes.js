import React from 'react';
import { motion } from 'framer-motion';
import gymData from '../Data/gymData.json';

const Classes = () => {
  return (
    <section id="classes" className="py-20">
      <div className="container mx-auto">
        <h2 className="text-4xl text-center font-bold">Our Classes</h2>
        <div className="flex flex-wrap justify-center mt-10 gap-8">
          {gymData.classes.map(cls => (
            <motion.div
              key={cls.id}
              className="p-6 bg-gray-800 rounded-lg shadow-lg max-w-sm"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <img src={cls.image} alt={cls.name} className="rounded-lg mb-4 h-48 w-full object-cover" />
              <h3 className="text-xl font-semibold">{cls.name}</h3>
              <p className="text-gray-400">Instructor: {cls.instructor}</p>
              <p className="text-gray-400">Time: {cls.time}</p>
              <p className="mt-2">{cls.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Classes;