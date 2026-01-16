import React from "react";
import {
  FaGavel,
  FaFileContract,
  FaBuilding,
  FaHandshake,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { specialties } from "../data/portfolioData";

const iconMap = {
  FaGavel: FaGavel,
  FaFileContract: FaFileContract,
  FaBuilding: FaBuilding,
  FaHandshake: FaHandshake,
};

const Specialties = () => {
  return (
    <section id="specialties" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-800 text-center mb-4">
            Áreas de Práctica
          </h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-12"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {specialties.map((specialty, index) => {
              const Icon = iconMap[specialty.icon];
              return (
                <motion.div
                  key={specialty.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 text-center group"
                >
                  <div className="inline-block p-4 bg-secondary rounded-full mb-4 group-hover:bg-secondary-light transition-colors duration-300">
                    <Icon className="text-4xl text-white" />
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-gray-800 mb-3">
                    {specialty.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {specialty.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Specialties;
