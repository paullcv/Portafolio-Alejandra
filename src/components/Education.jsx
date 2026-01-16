import React from 'react';
import { FaGraduationCap } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { education } from '../data/portfolioData';

const Education = () => {
  return (
    <section id="education" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-800 text-center mb-4">
            Formación Académica
          </h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-12"></div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            {education.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-start gap-4">
                  <FaGraduationCap className="text-3xl text-secondary mt-1" />
                  <div>
                    <h3 className="text-xl font-serif font-semibold text-gray-800 mb-2">
                      {edu.degree}
                    </h3>
                    <p className="text-gray-700 font-medium mb-1">{edu.institution}</p>
                    <p className="text-gray-600 text-sm mb-1">{edu.location}</p>
                    <p className="text-secondary font-medium mb-2">{edu.period}</p>
                    <span className="inline-block bg-secondary text-white text-xs px-3 py-1 rounded-full">
                      {edu.status}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
