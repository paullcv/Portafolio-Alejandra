import React from 'react';
import { FaBriefcase } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { experience } from '../data/portfolioData';

const Experience = () => {
  return (
    <section id="experience" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-800 text-center mb-4">
            Experiencia Laboral
          </h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-12"></div>

          <div className="max-w-5xl mx-auto">
            {experience.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative pl-8 pb-12 border-l-2 border-secondary last:pb-0"
              >
                <div className="absolute -left-4 top-0 w-8 h-8 bg-secondary rounded-full border-4 border-white"></div>
                
                <div className="bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-serif font-semibold text-gray-800 mb-1">
                        {job.position}
                      </h3>
                      <p className="text-lg text-gray-700 font-medium">{job.company}</p>
                      {job.department && (
                        <p className="text-sm text-gray-600 mt-1">{job.department}</p>
                      )}
                    </div>
                    <FaBriefcase className="text-3xl text-secondary" />
                  </div>
                  
                  <p className="text-secondary font-semibold mb-4">{job.period}</p>
                  
                  <ul className="space-y-2">
                    {job.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-700">
                        <span className="text-secondary mt-1">•</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
