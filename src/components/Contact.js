import React, { useState, } from 'react';
import { motion } from 'framer-motion';
import { useForm } from '@formspree/react';

const Contact = () => {
  const [state, handleSubmit] = useForm('https://formspree.io/f/mnnovopw'); // Replace with your Formspree ID
  const [honeypot, setHoneypot] = useState('');

  // Prevent submission if honeypot is filled (bot)
  const onSubmit = (e) => {
    e.preventDefault();
    if (honeypot) return; // Bot detected, silently fail

    const form = e.target;
    handleSubmit(e).then(() => {
      form.reset();
      // Reset file input on success
      const fileInput = form.querySelector('input[type="file"]');
      if (fileInput) fileInput.value = '';
    });
  };

  return (
    <section id="contact" className="py-20 dark:bg-gray-900">
      <div className="container mx-auto">
        <motion.h2
          className="text-4xl text-center font-bold mb-10 text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          Contact Us
        </motion.h2>

        <motion.form
          action="https://formspree.io/f/YOUR_FORM_ID"
          method="POST"
          onSubmit={onSubmit}
          className="mt-10 max-w-xl mx-auto p-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          {/* Honeypot Field (Hidden from real users) */}
          <input
            type="text"
            name="_gotcha"
            tabIndex="-1"
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            style={{ position: 'absolute', left: '-9999px' }}
          />

          <div className="mb-4">
            <label htmlFor="name" className="block text-gray-700 dark:text-gray-300">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              className="w-full mt-2 p-2 rounded bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-700 dark:text-gray-300">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              className="w-full mt-2 p-2 rounded bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="file" className="block text-gray-700 dark:text-gray-300">Attachment (Optional)</label>
            <input
              type="file"
              id="file"
              name="file"
              accept=".pdf,.jpg,.jpeg,.png,.gif"
              className="w-full mt-2 p-2 rounded bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Max 10MB. Supported: PDF, Images.</p>
          </div>
          <div className="mb-6">
            <label htmlFor="message" className="block text-gray-700 dark:text-gray-300">Message</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              className="w-full mt-2 p-2 rounded bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            ></textarea>
          </div>
          {/* Success Message */}
          {state.succeeded && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-green-600 dark:text-green-400 text-center mb-4 font-medium"
            >
              Thank you! Your message has been sent.
            </motion.p>
          )}

          {/* Error Message */}
          {state.errors && state.errors.length > 0 && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-600 dark:text-red-400 text-center mb-4 font-medium"
            >
              Oops! Something went wrong. Please try again.
            </motion.p>
          )}

          <button
            type="submit"
            disabled={state.submitting || state.succeeded}
            className={`w-full px-6 py-3 font-bold rounded-full transition-all ${
              state.submitting || state.succeeded
                ? 'bg-gray-400 dark:bg-gray-600 text-gray-500 cursor-not-allowed'
                : 'bg-blue-600 dark:bg-blue-700 text-white hover:bg-blue-700 dark:hover:bg-blue-600'
            }`}
          >
            {state.submitting ? 'Sending...' : state.succeeded ? 'Sent!' : 'Send Message'}
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;