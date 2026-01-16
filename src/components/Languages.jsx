import React from 'react';
import { FaGlobe } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { languages } from '../data/portfolioData';

const Languages = () => {
  return (
    <section id="languages" className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-800 text-center mb-4">
            Idiomas
          </h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-12"></div>

          <div className="max-w-3xl mx-auto grid md:grid-cols-3 gap-8">
            {languages.map((lang, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-md text-center"
              >
                <div className="mb-4">
                  <FaGlobe className="text-4xl text-secondary mx-auto" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-gray-800 mb-2">
                  {lang.language}
                </h3>
                <p className="text-gray-600 mb-4">{lang.level}</p>
                
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-secondary h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${lang.percentage}%` }}
                  ></div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Languages;
