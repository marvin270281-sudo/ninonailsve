# 📋 DOCUMENTACIÓN TÉCNICA - NINONAILS

## INFORMACIÓN DEL PROYECTO

**Cliente:** NinoNails (@ninonailsve)  
**Desarrollador:** Marcus De Araujo (MarvinDev)  
**Stack:** HTML5 + CSS3 + Vanilla JavaScript  
**Estado:** ✅ Completo y funcional  

---

## 🗂️ ESTRUCTURA DEL PROYECTO

```
ninonails/
│
├── index.html              # Página principal (153 líneas)
├── styles.css              # Estilos completos (361 líneas)
├── script.js               # Lógica del agendador (447 líneas)
│
├── assets/                 # Recursos multimedia
│   ├── fundonino.png       # Fondo del sitio
│   ├── uñas1.jpg → uñas12  # Galería (mezcla .jpg y .heic)
│   └── video.mp4           # Video testimonial
│
├── PRESENTACION_CLIENTE.md # Este documento (para el cliente)
├── GUIA_RAPIDA.md          # Guía simplificada
└── README_TECNICO.md       # Esta documentación técnica
```

---

## 🎨 CARACTERÍSTICAS IMPLEMENTADAS

### 1. DISEÑO VISUAL
- **Framework:** CSS vanilla con variables personalizadas
- **Paleta de colores:**
  - Primary: `#d36ee5` (rosa/fucsia)
  - Secondary: `#c48c8c` (rosa claro)
  - Background: Imagen `fundonino.png` + overlay oscuro
- **Layout:** Grid responsive (4→2→1 columnas)
- **Tipografía:** Segoe UI, system fonts
- **Efectos:** Hover con transform + filter

### 2. GALERÍA
- Grid de 12 imágenes
- Responsive breakpoints: 768px, 480px
- Hover effects: scale(1.05) + brightness(1.15)
- Link a Instagram integrado
- **Problema detectado:** Archivos .heic no compatibles con todos los navegadores

### 3. CHAT INTERACTIVO
**Componentes:**
- Botón flotante (fixed position)
- Modal de chat (330px width)
- Área de mensajes (360px height)
- Botones de acción rápida (grid 2x2)
- Input con submit handler

**Estado del chat:**
```javascript
state = {
  selectedServiceId: null,
  selectedDateISO: null,
  selectedTime: null,
  awaiting: null  // "name" | "phone" | "date" | "service"
}
```

### 4. SISTEMA DE AGENDAMIENTO

**Configuración (líneas 2-16 de script.js):**
```javascript
NN_CONFIG = {
  BUSINESS_NAME: "NinoNails",
  WHATSAPP_NUMBER: "34695756856",
  ADDRESS: "Gijón, Asturias",
  WORK_DAYS: [1,2,3,4,5,6],        // Lunes-Sábado
  WORK_HOURS: { start: 10, end: 19 },
  SLOT_MINUTES: 30,
  SERVICES: [...]                   // Array de 5 servicios
}
```

**Funciones clave:**
- `generateSlots(date)` → Genera slots disponibles
- `getBookings()` → Lee de localStorage
- `saveBooking(booking)` → Persiste reserva
- `confirmBooking()` → Flujo completo de confirmación

### 5. INTEGRACIONES

**WhatsApp:**
- Click-to-chat con mensaje preformateado
- URL: `https://wa.me/{number}?text={encodedMessage}`
- Función: `sendWhatsApp(booking)`

**Calendario (.ICS):**
- Formato VCALENDAR estándar
- Compatible: Google, Outlook, Apple
- Función: `downloadICS(booking)`
- Incluye: título, descripción, hora inicio/fin

**LocalStorage:**
- Key: `nn_bookings`
- Formato: Array de objetos booking
- Persistencia: Por navegador del cliente

### 6. VIDEO MODAL
- Modal fullscreen con backdrop
- Controles: Botón de cierre + click fuera
- Video pause al cerrar
- Función: `toggleVideo(open)`

---

## 🔧 ASPECTOS TÉCNICOS DESTACADOS

### ACCESIBILIDAD
```html
<!-- Ejemplos implementados -->
<button aria-label="Abrir chat">
<section role="dialog" aria-modal="true">
<div role="log" aria-live="polite">
<label class="sr-only">Campo de texto</label>
```

### UTILIDADES JAVASCRIPT
```javascript
// Funciones helper
const $ = (sel) => document.querySelector(sel)
const pad2 = (n) => String(n).padStart(2, "0")
const toISODate = (d) => `${d.getFullYear()}-...`
const localeDate = (d) => d.toLocaleDateString("es-ES", {...})
```

### FLUJO DE INTENCIONES
```javascript
parseIntent(text) → {
  "servicios" | "disponibilidad" | 
  "agendar" | "recordatorio" | 
  "whatsapp" | { type: "chooseService", id }
}
```

---

## ⚠️ PROBLEMAS Y SOLUCIONES

### 1. Formato .HEIC
**Problema:** Safari iOS crea fotos en .heic, no compatibles universalmente  
**Solución sugerida:** Convertir todos los .heic a .jpg antes de deploy  
**Comando:** `ffmpeg -i input.heic output.jpg` (o usar herramienta online)

### 2. Persistencia de Datos
**Actual:** localStorage (solo en navegador cliente)  
**Limitación:** No hay sincronización entre dispositivos  
**Mejora futura:** Backend con base de datos (Firebase, Supabase, etc.)

### 3. Validación de Horarios
**Actual:** Solo verifica slots guardados en localStorage  
**Limitación:** Si dos clientes reservan simultáneamente en diferentes dispositivos  
**Mejora futura:** Backend con validación en tiempo real

---

## 🚀 DEPLOYMENT

### OPCIÓN 1: Netlify (Recomendado)
```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Deploy
cd ninonails
netlify deploy --prod
```

### OPCIÓN 2: Vercel
```bash
# Instalar Vercel CLI
npm install -g vercel

# Deploy
cd ninonails
vercel --prod
```

### OPCIÓN 3: GitHub Pages
```bash
# Push a GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin <repo-url>
git push -u origin main

# Activar Pages en Settings → Pages → Source: main
```

### CONFIGURACIÓN POST-DEPLOY
1. Verificar todas las rutas de assets
2. Probar funcionalidad de chat
3. Verificar integración WhatsApp
4. Testear descarga de .ics
5. Validar responsive en móvil real

---

## 📱 TESTING CHECKLIST

### Desktop
- [ ] Galería se muestra 4 columnas
- [ ] Hover effects funcionan
- [ ] Chat se posiciona correctamente
- [ ] Video modal abre/cierra
- [ ] WhatsApp abre en nueva pestaña
- [ ] .ICS descarga correctamente

### Tablet (768px)
- [ ] Galería 2 columnas
- [ ] Chat responsive
- [ ] Botones accesibles

### Mobile (480px)
- [ ] Galería 1 columna
- [ ] Chat ocupa casi todo el ancho
- [ ] Botones táctiles funcionan
- [ ] Video responsive

### Funcionalidad
- [ ] Slots se generan correctamente
- [ ] Horarios ocupados se bloquean
- [ ] Confirmación incluye todos los datos
- [ ] localStorage persiste entre sesiones
- [ ] Mensajes de WhatsApp están bien formateados
- [ ] .ICS abre en aplicaciones de calendario

---

## 🔐 SEGURIDAD Y PRIVACIDAD

### Datos Sensibles
- ✅ No hay contraseñas
- ✅ No se almacenan datos de pago
- ⚠️ Teléfonos guardados en localStorage (solo en dispositivo cliente)

### GDPR Considerations
- Añadir aviso de cookies/localStorage
- Política de privacidad básica
- Consentimiento para almacenar datos

---

## 📈 MEJORAS FUTURAS SUGERIDAS

### Corto Plazo (1-2 semanas)
1. **Convertir .heic a .jpg** → Mayor compatibilidad
2. **Añadir favicon** → Mejor branding
3. **Meta tags SEO** → Mejor posicionamiento
4. **Optimizar imágenes** → Carga más rápida (WebP, lazy loading)

### Medio Plazo (1-2 meses)
5. **Panel de administración** → Ver/gestionar citas
6. **Backend básico** → Firebase/Supabase
7. **Notificaciones email** → SendGrid/Mailgun
8. **Google Analytics** → Métricas de uso

### Largo Plazo (3-6 meses)
9. **Sistema de pagos** → Stripe/PayPal
10. **App móvil** → PWA o React Native
11. **CRM integrado** → Gestión de clientes
12. **Programa de fidelización** → Puntos/descuentos

---

## 💡 PERSONALIZACIÓN RÁPIDA

### Cambiar Colores
```css
/* styles.css líneas 1-10 */
:root {
  --nn-primary: #d36ee5;    /* Cambiar aquí */
  --nn-secondary: #d36ee5;  /* Y aquí */
}
```

### Modificar Servicios
```javascript
/* script.js líneas 9-15 */
SERVICES: [
  { 
    id: "nuevo-servicio",
    name: "Nombre del Servicio",
    durationMin: 60,
    priceEUR: 25
  }
]
```

### Ajustar Horarios
```javascript
/* script.js líneas 6-8 */
WORK_DAYS: [1,2,3,4,5,6],        // Días (0=Dom, 6=Sáb)
WORK_HOURS: { start: 10, end: 19 }, // Horas
SLOT_MINUTES: 30                     // Duración slots
```

---

## 📞 SOPORTE Y MANTENIMIENTO

### Para el Cliente
**Incluir en propuesta:**
- ✅ Documentación completa
- ✅ 1 mes de soporte gratuito
- ✅ 2 horas de capacitación
- ✅ Cambios menores ilimitados (texto, precios)

**Tarifas sugeridas mantenimiento:**
- Actualización de contenido: €15-25/hora
- Nuevas funcionalidades: €30-50/hora
- Soporte mensual: €50/mes (incluye 2 horas)

---

## 📝 NOTAS DE DESARROLLO

### Decisiones de Diseño
- No usar framework → Carga más rápida, sin dependencias
- LocalStorage → Suficiente para MVP, fácil migración futura
- Vanilla JS → Código limpio, fácil de mantener
- Grid CSS → Responsive sin media queries complejas

### Código Limpio
- Funciones pequeñas y específicas
- Nombres descriptivos en español
- Comentarios donde necesario
- Separación clara: HTML/CSS/JS

### Performance
- Sin librerías externas: 0 KB overhead
- CSS minificado potencial: ~8 KB
- JS minificado potencial: ~12 KB
- Total aproximado: ~20 KB + assets

---

## ✅ CHECKLIST DE ENTREGA

### Archivos
- [ ] index.html
- [ ] styles.css
- [ ] script.js
- [ ] /assets/ completo
- [ ] Documentación (3 archivos .md)

### Documentación
- [ ] PRESENTACION_CLIENTE.md
- [ ] GUIA_RAPIDA.md
- [ ] README_TECNICO.md (este archivo)

### Testing
- [ ] Todas las funciones probadas
- [ ] Sin errores en consola
- [ ] Responsive verificado
- [ ] Cross-browser testado

### Presentación
- [ ] Demo en vivo preparada
- [ ] Capturas de pantalla
- [ ] Video de demostración (opcional)
- [ ] Propuesta de hosting

---

**Desarrollado con 💻 y ☕ por Marcus De Araujo (MarvinDev)**  
Fecha de entrega: Noviembre 2025
