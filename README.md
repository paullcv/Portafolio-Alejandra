# Portafolio Profesional - Alejandra Cruz Vargas

Portafolio web profesional y moderno para abogada, desarrollado con React + Vite + Tailwind CSS.

## 🚀 Tecnologías Utilizadas

- **React 18+** - Biblioteca de JavaScript para interfaces de usuario
- **Vite** - Build tool y dev server ultrarrápido
- **Tailwind CSS** - Framework de CSS utility-first
- **Framer Motion** - Biblioteca de animaciones para React
- **React Icons** - Iconos populares como componentes de React

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- Node.js (versión 16 o superior)
- npm o yarn

## 🔧 Instalación

1. Navega a la carpeta del proyecto:
```bash
cd Portafolio-Alejandra
```

2. Instala las dependencias:
```bash
npm install
```

## 🎯 Ejecución del Proyecto

### Modo Desarrollo
```bash
npm run dev
```
El sitio estará disponible en `http://localhost:5173`

### Build para Producción
```bash
npm run build
```
Los archivos optimizados se generarán en la carpeta `dist/`

### Vista Previa del Build
```bash
npm run preview
```

## 🖼️ Personalización de Imágenes

### Foto de Perfil
1. Prepara una foto profesional (recomendado: 400x400px)
2. Guárdala como `profile-photo.jpg`
3. Colócala en la carpeta `public/images/`

### Banner de Fondo
1. Descarga una imagen legal/jurídica de alta calidad de:
   - [Unsplash](https://unsplash.com/s/photos/law)
   - [Pexels](https://www.pexels.com/search/legal/)
   - Busca términos: "law", "justice", "courthouse", "legal"
2. Recomendado: 1920x1080px o superior
3. Guárdala como `banner-legal.jpg`
4. Colócala en la carpeta `public/images/`

## 🎨 Personalización de Contenido

Todo el contenido está centralizado en `src/data/portfolioData.js`. Puedes editar:

- Información personal
- Especialidades
- Experiencia laboral
- Formación académica
- Certificaciones
- Habilidades
- Idiomas

## 🎨 Personalización de Colores

Los colores se configuran en `tailwind.config.js`:

```javascript
colors: {
  primary: {
    DEFAULT: '#1e3a8a',  // Azul marino
    dark: '#1e40af',
  },
  secondary: {
    DEFAULT: '#d4af37',  // Dorado
    light: '#fbbf24',
  },
}
```

## 📱 Características

- ✅ Diseño completamente responsive (mobile, tablet, desktop)
- ✅ Navegación suave entre secciones
- ✅ Animaciones elegantes con Framer Motion
- ✅ Navbar sticky que cambia al hacer scroll
- ✅ Botones funcionales de Email y WhatsApp
- ✅ Formulario de contacto
- ✅ Optimizado para SEO
- ✅ Performance optimizado

## 📂 Estructura del Proyecto

```
Portafolio-Alejandra/
├── public/
│   └── images/
│       ├── profile-photo.jpg
│       └── banner-legal.jpg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Specialties.jsx
│   │   ├── Experience.jsx
│   │   ├── Education.jsx
│   │   ├── Certifications.jsx
│   │   ├── Skills.jsx
│   │   ├── Languages.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🌐 Secciones del Portafolio

1. **Hero/Inicio** - Banner impactante con foto de perfil y botones de contacto
2. **Sobre Mí** - Presentación profesional
3. **Áreas de Práctica** - Especialidades legales
4. **Experiencia Laboral** - Timeline de experiencia profesional
5. **Formación Académica** - Educación y títulos
6. **Certificaciones** - Seminarios y capacitaciones
7. **Habilidades** - Competencias profesionales y técnicas
8. **Idiomas** - Nivel de dominio de idiomas
9. **Contacto** - Formulario e información de contacto
10. **Footer** - Información resumida y enlaces

## 📞 Información de Contacto

- **Email:** alejandracv.21.10@hotmail.com
- **Teléfono:** (+591) 76692121
- **Ubicación:** Santa Cruz de la Sierra, Bolivia

## 📝 Notas Importantes

- El formulario de contacto usa `mailto:` para abrir el cliente de email predeterminado
- Los botones de WhatsApp abren una conversación directa
- Las imágenes placeholder deben ser reemplazadas con fotos reales
- El sitio usa Google Fonts (Playfair Display e Inter)

## 🚀 Deploy

Puedes desplegar este proyecto en:

- **Vercel:** `npm install -g vercel` → `vercel`
- **Netlify:** Arrastra la carpeta `dist/` a netlify.com
- **GitHub Pages:** Configura en el repositorio

## 📄 Licencia

© 2024 Alejandra Cruz Vargas. Todos los derechos reservados.

---

Desarrollado con ❤️ usando React + Vite + Tailwind CSS
