import React from 'react';
import { motion } from 'framer-motion';
import gymData from '../Data/gymData.json';

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-gray-800">
      <div className="container mx-auto">
        <h2 className="text-4xl text-center font-bold">What Our Members Say</h2>
        <div className="flex flex-wrap justify-center mt-10 gap-8">
          {gymData.testimonials.map(testimonial => (
            <motion.div
              key={testimonial.id}
              className="p-6 bg-gray-900 rounded-lg shadow-lg max-w-sm"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <p className="italic text-gray-400">"{testimonial.quote}"</p>
              <p className="mt-4 font-semibold text-primary">- {testimonial.author}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;