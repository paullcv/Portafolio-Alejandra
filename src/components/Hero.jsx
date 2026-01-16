import React from "react";
import { FaEnvelope, FaDownload } from "react-icons/fa";
import { motion } from "framer-motion";
import { personalInfo } from "../data/portfolioData";

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-stone-50/95 to-rose-50/90"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Profile Photo */}
          <div className="mb-8 flex justify-center">
            <div className="w-48 h-48 rounded-full border-4 border-secondary shadow-2xl overflow-hidden bg-gradient-to-br from-stone-100 to-rose-100">
              <img
                src="/images/profile-photo.jpg"
                alt="Alejandra Cruz Vargas"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = "/images/profile-placeholder.svg";
                }}
              />
            </div>
          </div>

          {/* Name and Title */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-gray-800 mb-4">
            {personalInfo.name}
          </h1>
          <p className="text-2xl md:text-3xl text-gray-700 mb-4 font-serif">
            {personalInfo.title}
          </p>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            {personalInfo.tagline}
          </p>

          {/* Contact Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-2 bg-secondary hover:bg-secondary-light text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <FaEnvelope />
              Enviar Email
            </a>
            <a
              href="/cv/CV-Alejandra-Cruz-Vargas.docx"
              download
              className="flex items-center gap-2 bg-white hover:bg-gray-100 text-gray-700 px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg border-2 border-secondary"
            >
              <FaDownload />
              Descargar CV
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gray-600 rounded-full mt-2"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
