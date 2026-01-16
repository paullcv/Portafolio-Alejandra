import React from "react";
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";
import { personalInfo } from "../data/portfolioData";

const About = () => {
  return (
    <section id="about" className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-800 text-center mb-4">
            Sobre Mí
          </h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-12"></div>

          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 leading-relaxed mb-8 text-center">
              {personalInfo.about}
            </p>

            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="flex items-center justify-center gap-3 bg-white p-6 rounded-lg shadow-md">
                <FaMapMarkerAlt className="text-3xl text-secondary" />
                <div>
                  <p className="font-semibold text-gray-800">Ubicación</p>
                  <p className="text-gray-600">{personalInfo.location}</p>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3 bg-white p-6 rounded-lg shadow-md">
                <FaPhone className="text-3xl text-secondary" />
                <div>
                  <p className="font-semibold text-gray-800">Teléfono</p>
                  <p className="text-gray-600">{personalInfo.phone}</p>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3 bg-white p-6 rounded-lg shadow-md">
                <FaEnvelope className="text-3xl text-secondary" />
                <div>
                  <p className="font-semibold text-gray-800">Email</p>
                  <p className="text-gray-600 text-sm">{personalInfo.email}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
