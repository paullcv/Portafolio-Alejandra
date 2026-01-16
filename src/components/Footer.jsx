import React from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-700 text-white py-12">
      <div className="container-custom px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4">
              <span className="text-secondary">Alejandra</span> Cruz Vargas
            </h3>
            <p className="text-gray-300">
              Abogada especializada en Derecho Penal, Civil y Administrativo.
              Comprometida con la excelencia profesional.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-serif font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-300 hover:text-secondary transition-colors">Sobre Mí</a></li>
              <li><a href="#specialties" className="text-gray-300 hover:text-secondary transition-colors">Especialidades</a></li>
              <li><a href="#experience" className="text-gray-300 hover:text-secondary transition-colors">Experiencia</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-secondary transition-colors">Contacto</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-serif font-semibold mb-4">Información de Contacto</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-300">
                <FaMapMarkerAlt className="text-secondary" />
                {personalInfo.location}
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <FaPhone className="text-secondary" />
                {personalInfo.phone}
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <FaEnvelope className="text-secondary" />
                {personalInfo.email}
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-gray-300">
          <p>&copy; {currentYear} Alejandra Cruz Vargas. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
