import React from 'react';
import { FaCheckCircle, FaLaptop } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { skills, technicalSkills } from '../data/portfolioData';

const Skills = () => {
  return (
    <section id="skills" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-800 text-center mb-4">
            Habilidades
          </h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-12"></div>

          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
            {/* Professional Skills */}
            <div>
              <h3 className="text-2xl font-serif font-semibold text-gray-800 mb-6">
                Habilidades Profesionales
              </h3>
              <div className="space-y-3">
                {skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3"
                  >
                    <FaCheckCircle className="text-secondary text-xl flex-shrink-0 mt-1" />
                    <span className="text-gray-700">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Technical Skills */}
            <div>
              <h3 className="text-2xl font-serif font-semibold text-gray-800 mb-6">
                Conocimientos Informáticos
              </h3>
              <div className="space-y-3">
                {technicalSkills.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3"
                  >
                    <FaLaptop className="text-secondary text-xl flex-shrink-0" />
                    <span className="text-gray-700">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
