# 📊 GUÍA DEL PANEL DE ADMINISTRACIÓN - NINONAILS

## 🔐 Acceso al Panel

### Desde el Sitio Principal
1. En la página principal, busca el botón **"🔐 Admin"** en la esquina inferior izquierda
2. Haz clic en el botón (aparece semi-transparente)
3. Introduce la contraseña: `ninonails2025`
4. Presiona **Enter** o clic en **"Acceder"**

### Acceso Directo
También puedes acceder directamente abriendo: `admin.html` en tu navegador

---

## 📊 Estadísticas Principales

Al abrir el panel verás 4 tarjetas con información clave:

### 📅 Total de Citas
Número total de citas agendadas y confirmadas

### 💰 Ingresos Totales
Suma de todos los precios de los servicios agendados
- Ejemplo: 5 manicuras en gel (€28) = €140 total

### ⏱️ Tiempo Total
Suma de la duración de todos los servicios
- Útil para planificar tu agenda
- Ejemplo: 8 servicios de 60 min = 8 horas

### 👥 Clientes Únicos
Número de clientes diferentes (contados por teléfono)
- Te ayuda a ver cuántos clientes nuevos tienes

---

## 📈 Gráfico de Servicios

Muestra los servicios más solicitados en orden:
- Barras horizontales con el número de veces que se agendó cada servicio
- El servicio más popular aparece primero
- **Útil para:** Saber qué servicios promocionar más

---

## 🔍 Filtros y Búsqueda

### Buscar por Nombre o Teléfono
Escribe en el campo de búsqueda para encontrar clientes específicos
- Busca por nombre: "María"
- Busca por teléfono: "695"
- **Resultado:** Se filtran automáticamente mientras escribes

### Filtrar por Servicio
Desplegable para ver solo citas de un servicio específico
- Ejemplo: Ver solo "Manicura en gel"

### Filtrar por Fecha
Selecciona una fecha específica para ver las citas de ese día
- **Útil para:** Revisar agenda del día

### Botones de Control
- **Aplicar Filtros:** Actualiza la tabla con los filtros seleccionados
- **Limpiar:** Quita todos los filtros y muestra todo

---

## 📋 Tabla de Citas

### Columnas de Información

| Columna | Descripción |
|---------|-------------|
| **Fecha** | Día de la cita (formato: 15 nov 2025) |
| **Hora** | Hora exacta (formato: 14:30) |
| **Cliente** | Nombre del cliente |
| **Teléfono** | Número de contacto |
| **Servicio** | Tipo de servicio agendado |
| **Duración** | Tiempo del servicio en minutos |
| **Precio** | Costo del servicio en euros |
| **Acciones** | Botón para eliminar la cita |

### Características de la Tabla
- **Orden:** Las citas más recientes aparecen primero
- **Hover:** Al pasar el mouse, la fila se resalta
- **Responsive:** Se adapta a pantallas pequeñas

---

## 🗑️ Eliminar Citas

### Cómo Eliminar una Cita
1. Localiza la cita en la tabla
2. Haz clic en el botón **"🗑️ Eliminar"**
3. Confirma la acción en el modal
4. La cita se borra permanentemente

⚠️ **IMPORTANTE:** Esta acción NO se puede deshacer

### Cuándo Eliminar
- Cliente canceló
- Cita duplicada
- Error en la información
- Limpieza de datos antiguos

---

## 📥 Exportar Datos

### Opciones de Exportación

#### 1. 📄 CSV (Excel)
- Formato compatible con Excel y Google Sheets
- Perfecto para análisis de datos
- **Uso:** Abrir en Excel y crear gráficos personalizados

#### 2. 📋 JSON
- Formato técnico para desarrolladores
- Útil para respaldo completo de datos
- **Uso:** Backup o integración con otros sistemas

#### 3. 🖨️ Imprimir
- Genera versión para imprimir
- Incluye todas las citas visibles
- **Uso:** Tener registro físico

### Cómo Exportar
1. Clic en botón **"📥 Exportar"** (esquina superior derecha)
2. Selecciona el formato deseado
3. El archivo se descarga automáticamente

---

## 🔄 Actualizar Datos

### Botón Actualizar
Haz clic en **"🔄 Actualizar"** para:
- Recargar las citas más recientes
- Actualizar estadísticas
- Refrescar el gráfico de servicios

### Cuándo Actualizar
- Acabas de agendar una nueva cita desde el sitio
- Otro dispositivo modificó datos
- Quieres ver información más reciente

---

## 💡 Casos de Uso Prácticos

### Planificación Semanal
1. Filtra por fecha de la próxima semana
2. Revisa los servicios agendados
3. Verifica el tiempo total necesario
4. Planifica tu agenda personal

### Análisis de Ingresos Mensuales
1. Sin filtros, ve el total de ingresos
2. Exporta a CSV
3. Abre en Excel
4. Crea gráfico de ingresos por mes

### Contactar Clientes
1. Busca el cliente por nombre
2. Copia su teléfono
3. Contacta por WhatsApp
4. Confirma o reprograma cita

### Control de Clientes Frecuentes
1. Exporta datos a CSV
2. En Excel, cuenta apariciones por teléfono
3. Identifica clientes recurrentes
4. Ofrece descuentos de fidelidad

### Limpieza de Datos Antiguos
1. Filtra por fechas pasadas
2. Elimina citas ya realizadas
3. Mantén solo citas futuras
4. Mejora el rendimiento del sistema

---

## ⚙️ Configuración y Mantenimiento

### Cambiar Contraseña de Acceso
Para cambiar la contraseña por defecto:
1. Abre `index.html` con un editor de texto
2. Busca la línea: `if (password === 'ninonails2025')`
3. Cambia `ninonails2025` por tu nueva contraseña
4. Guarda el archivo

**Ejemplo:**
```javascript
if (password === 'MiContraseñaSegura123') {
```

### Respaldo de Datos
**Opción 1 - Manual:**
1. Abre el panel admin
2. Exporta a JSON
3. Guarda el archivo en lugar seguro
4. Fecha el nombre: `backup-ninonails-2025-11-19.json`

**Opción 2 - Navegador:**
Los datos están en localStorage del navegador
- Chrome: DevTools → Application → Local Storage
- Para mayor seguridad, exporta regularmente

### Recuperar Datos
Si perdiste datos pero tienes backup JSON:
1. Abre DevTools del navegador (F12)
2. Ve a Console
3. Pega y ejecuta:
```javascript
localStorage.setItem('nn_bookings', '[[CONTENIDO_DEL_JSON]]');
```
4. Recarga la página

---

## 🔒 Seguridad y Privacidad

### Datos Almacenados
- Las citas se guardan en el **localStorage** del navegador
- Solo accesibles desde el mismo navegador/dispositivo
- No se envían a ningún servidor externo

### Protección
✅ Contraseña de acceso al panel  
✅ Datos locales (no en internet)  
✅ Sin cookies de rastreo  

⚠️ Recomendaciones:
- Cambia la contraseña por defecto
- No compartas acceso al panel
- Exporta backups regularmente
- Cierra sesión en dispositivos compartidos

---

## 📱 Uso en Móvil

El panel es responsive y funciona en móviles:
- Las estadísticas se apilan verticalmente
- La tabla se adapta al ancho de pantalla
- Los botones son táctiles
- **Recomendación:** Usar en modo horizontal para mejor vista de la tabla

---

## ❓ Preguntas Frecuentes

**¿Por qué no veo citas?**
- Asegúrate de que los clientes han agendado desde el sitio
- Verifica que estás en el mismo navegador donde agendaron
- Prueba agendar una cita de prueba desde el sitio

**¿Puedo acceder desde otro dispositivo?**
- Los datos están en el navegador donde se agendaron
- Para acceso multi-dispositivo, necesitas una versión con backend

**¿Se pierden los datos si cierro el navegador?**
- No, localStorage persiste aunque cierres el navegador
- Solo se pierden si borras datos del navegador o desinstalar

**¿Cómo hago backup?**
- Usa la función "Exportar → JSON" regularmente
- Guarda los archivos en Drive, Dropbox, etc.

**¿Puedo personalizar el panel?**
- Sí, el archivo `admin.html` es completamente editable
- Puedes cambiar colores, agregar campos, etc.

---

## 🎯 Tips y Mejores Prácticas

### Rutina Diaria
- **Mañana:** Revisa citas del día
- **Tarde:** Actualiza datos si hay cambios
- **Noche:** Verifica citas del día siguiente

### Rutina Semanal
- **Lunes:** Revisa toda la semana
- **Viernes:** Exporta backup semanal

### Rutina Mensual
- **Fin de mes:** Exporta datos del mes
- Analiza servicios más solicitados
- Calcula ingresos totales
- Identifica tendencias

---

## 🚀 Próximas Mejoras (Opcionales)

Si necesitas funcionalidades adicionales:

### Mejoras Básicas
- [ ] Editar citas existentes
- [ ] Marcar citas como completadas
- [ ] Agregar notas por cliente
- [ ] Enviar recordatorios automáticos

### Mejoras Avanzadas
- [ ] Sincronización en la nube
- [ ] App móvil dedicada
- [ ] Notificaciones push
- [ ] Integración con Google Calendar
- [ ] Sistema de pagos integrado
- [ ] Historial de cliente completo

---

## 📞 Soporte

Si necesitas ayuda con el panel:
- 📧 Contacta a Marcus De Araujo (MarvinDev)
- 💬 Soporte incluido durante 1 mes
- 🔧 Personalizaciones disponibles

---

**Panel de Administración NinoNails**  
Desarrollado por Marcus De Araujo (MarvinDev)  
Versión 1.0 - Noviembre 2025
