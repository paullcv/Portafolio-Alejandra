# 📖 Instrucciones Rápidas - Portafolio Alejandra Cruz Vargas

## ✅ Instalación Completada

Las dependencias ya están instaladas. El proyecto está listo para usar.

## 🚀 Comandos Principales

### Iniciar el servidor de desarrollo:
```bash
npm run dev
```
Luego abre tu navegador en: http://localhost:5173

### Crear versión de producción:
```bash
npm run build
```

## 📸 IMPORTANTE: Agregar tus Fotos

### 1. Foto de Perfil
- Prepara una foto profesional tuya
- Tamaño recomendado: 400x400 píxeles
- Formato: JPG o PNG
- Nómbrala: `profile-photo.jpg`
- Guárdala en: `public/images/profile-photo.jpg`

### 2. Banner de Fondo (Opcional)
El sitio ya usa una imagen de fondo de Unsplash, pero si quieres usar tu propia imagen:
- Descarga una imagen legal/jurídica profesional
- Tamaño recomendado: 1920x1080 píxeles o mayor
- Nómbrala: `banner-legal.jpg`
- Guárdala en: `public/images/banner-legal.jpg`
- Edita `src/components/Hero.jsx` línea 13 y cambia la URL por: `/images/banner-legal.jpg`

## 🎨 Personalizar Contenido

Todo el contenido está en un solo archivo para facilitar la edición:

**Archivo:** `src/data/portfolioData.js`

Aquí puedes modificar:
- Tu información personal
- Especialidades
- Experiencia laboral
- Formación académica
- Certificaciones
- Habilidades
- Idiomas

## 🎨 Cambiar Colores

**Archivo:** `tailwind.config.js`

Busca la sección `colors` y modifica:
- `primary`: Color azul marino (actualmente #1e3a8a)
- `secondary`: Color dorado (actualmente #d4af37)

## 📱 Probar en tu Celular

1. Inicia el servidor: `npm run dev`
2. En la terminal verás algo como: `Local: http://localhost:5173`
3. También verás: `Network: http://192.168.X.X:5173`
4. Abre esa dirección Network en tu celular (debe estar en la misma red WiFi)

## 🌐 Publicar en Internet (Gratis)

### Opción 1: Vercel (Recomendado)
1. Crea una cuenta en https://vercel.com
2. Instala Vercel CLI: `npm install -g vercel`
3. En la carpeta del proyecto ejecuta: `vercel`
4. Sigue las instrucciones

### Opción 2: Netlify
1. Ejecuta: `npm run build`
2. Ve a https://netlify.com
3. Arrastra la carpeta `dist` a Netlify
4. ¡Listo!

## ❓ Solución de Problemas

### El sitio no inicia
```bash
# Elimina node_modules y reinstala
rmdir /s /q node_modules
npm install
npm run dev
```

### Las imágenes no se ven
- Verifica que las imágenes estén en `public/images/`
- Verifica que los nombres sean exactos: `profile-photo.jpg`
- Refresca el navegador con Ctrl + F5

### Errores al compilar
```bash
# Limpia la caché y reconstruye
npm run build
```

## 📞 Contactos Funcionales

Los botones de contacto ya están configurados con:
- ✉️ Email: alejandracv.21.10@hotmail.com
- 📱 WhatsApp: +591 76692121

Estos se abren automáticamente cuando alguien hace clic.

## 🎯 Próximos Pasos

1. ✅ Instalar dependencias (Ya hecho)
2. 📸 Agregar tu foto de perfil en `public/images/`
3. ▶️ Ejecutar `npm run dev` para ver el sitio
4. ✏️ Personalizar contenido en `src/data/portfolioData.js` si es necesario
5. 🌐 Publicar en Vercel o Netlify

## 💡 Consejos

- Usa fotos profesionales de alta calidad
- Mantén el texto conciso y profesional
- Prueba el sitio en diferentes dispositivos
- Comparte el link con colegas para feedback

---

¿Necesitas ayuda? Revisa el archivo README.md para más detalles.
