/* Configuración personalizable */
const NN_CONFIG = {
  BUSINESS_NAME: "NinoNails",
  WHATSAPP_NUMBER: "34641366597", // Cambia al número de NinoNails (sin +). Ej: "34666666666"
  ADDRESS: "Gijón, Asturias",
  WORK_DAYS: [1,2,3,4,5,6], // Lunes a sábado (0=Domingo)
  WORK_HOURS: { start: 10, end: 19 }, // 10:00–19:00
  SLOT_MINUTES: 30, // Duración de slot
  SERVICES: [
    { id: "manicura-hombres", name: "Manicura hombres", durationMin: 30, priceEUR: 15 },
    { id: "manicura-semi", name: "Manicura con esmaltado semipermanente", durationMin: 50, priceEUR: 25 },
    { id: "manicura-refuerzo-s", name: "Manicura con refuerzo y esmaltado (Talla S)", durationMin: 60, priceEUR: 35 },
    { id: "manicura-refuerzo-m", name: "Manicura con refuerzo y esmaltado (Talla M)", durationMin: 60, priceEUR: 35 },
    { id: "manicura-refuerzo-l", name: "Manicura con refuerzo y esmaltado (Talla L)", durationMin: 70, priceEUR: 40 },
    { id: "pedicura-semi", name: "Pedicura con esmaltado semipermanente", durationMin: 60, priceEUR: 30 },
    { id: "acrilico", name: "Sistema de acrílico", durationMin: 90, priceEUR: 45 },
    { id: "gel-dual", name: "Sistema de gel (dual form)", durationMin: 90, priceEUR: 45 },
    { id: "polygel", name: "Sistema de polygel", durationMin: 80, priceEUR: 40 },
  ],
};

const state = {
  selectedServiceId: null,
  selectedDateISO: null,
  selectedTime: null,
  awaiting: null, // "name" | "phone" | "date" | "service" | null
};

/* Utilidades */
const $ = (sel) => document.querySelector(sel);
const now = () => new Date();
const pad2 = (n) => String(n).padStart(2, "0");
const toISODate = (d) => `${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`;
const localeDate = (d) => d.toLocaleDateString("es-ES", { weekday: "long", day: "2-digit", month: "short" });
const timeLabel = (h, m) => `${pad2(h)}:${pad2(m)}`;

/* Persistencia simple en localStorage */
const STORAGE_KEYS = { BOOKINGS: "nn_bookings" };
const getBookings = () => JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKINGS) || "[]");
const saveBooking = (b) => {
  const all = getBookings();
  all.push(b);
  localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(all));
};

/* Generación de slots */
function generateSlots(date) {
  const dayIdx = date.getDay(); // 0=Domingo
  if (!NN_CONFIG.WORK_DAYS.includes(dayIdx)) return [];
  const slots = [];
  for (let h = NN_CONFIG.WORK_HOURS.start; h < NN_CONFIG.WORK_HOURS.end; h++) {
    for (let m = 0; m < 60; m += NN_CONFIG.SLOT_MINUTES) {
      slots.push({ h, m, label: timeLabel(h, m) });
    }
  }
  // Marcar ocupados
  const bookings = getBookings().filter(b => b.dateISO === toISODate(date));
  const occupiedSet = new Set(bookings.map(b => b.time));
  return slots.map(s => ({ ...s, available: !occupiedSet.has(s.label) }));
}

/* Mensajería */
function addMsg(text, who = "bot") {
  const main = $(".nn-chat-main");
  const msg = document.createElement("div");
  msg.className = `nn-msg ${who}`;
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;
  msg.appendChild(bubble);
  main.appendChild(msg);
  main.scrollTop = main.scrollHeight;
}

function addHTML(html, who = "bot") {
  const main = $(".nn-chat-main");
  const msg = document.createElement("div");
  msg.className = `nn-msg ${who}`;
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.innerHTML = html;
  msg.appendChild(bubble);
  main.appendChild(msg);
  main.scrollTop = main.scrollHeight;
}

/* Inicio: saludo */
function greet() {
  addMsg(`¡Hola! Soy Marvin el asistente de ${NN_CONFIG.BUSINESS_NAME}. Te ayudo a:
• ver servicios y precios
• consultar disponibilidad
• agendar una cita
• crear recordatorios

¿En qué te ayudo hoy? Puedes usar los botones de abajo o escribir libremente. 😊`);
}

/* Render de servicios */
function listServices() {
  const lines = NN_CONFIG.SERVICES.map(s => `- ${s.name}: €${s.priceEUR} (${s.durationMin} min)`).join("\n");
  addMsg(`Servicios y precios:\n${lines}\n\nPara elegir uno, escribe: "Quiero [nombre del servicio]"`);
}

/* Interpretación básica de intención */
function parseIntent(text) {
  const t = text.toLowerCase();
  if (/servicio|precio|tarifa/.test(t)) return "servicios";
  if (/disponib|horario|libre/.test(t)) return "disponibilidad";
  if (/agend|reserv|cita/.test(t)) return "agendar";
  if (/recordat|alarma|calendario/.test(t)) return "recordatorio";
  if (/whats?app|wa\b/.test(t)) return "whatsapp";
  // Servicio específico
  const svc = NN_CONFIG.SERVICES.find(s => t.includes(s.name.toLowerCase()));
  if (svc) return { type: "chooseService", id: svc.id };
  return null;
}

/* Flujo de disponibilidad próximos 7 días */
function showAvailability(days = 7) {
  const start = now();
  let html = `<strong>Disponibilidad próxima semana:</strong><br/>Selecciona un día para ver horarios.`;
  addHTML(html);

  for (let i = 0; i < days; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    const iso = toISODate(d);
    const label = localeDate(d);
    const slots = generateSlots(d);
    const hasAvail = slots.some(s => s.available);
    const btn = document.createElement("button");
    btn.className = "nn-slot";
    btn.textContent = `${label}${hasAvail ? "" : " (completo)"}`;
    btn.disabled = !hasAvail;
    btn.addEventListener("click", () => renderDaySlots(d));
    const wrap = document.createElement("div");
    wrap.className = "nn-msg bot";
    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.appendChild(btn);
    wrap.appendChild(bubble);
    $(".nn-chat-main").appendChild(wrap);
  }
  $(".nn-chat-main").scrollTop = $(".nn-chat-main").scrollHeight;
}

function renderDaySlots(date) {
  const slots = generateSlots(date);
  const avail = slots.filter(s => s.available);
  if (!avail.length) return addMsg("Ese día está completo. Prueba otra fecha.");
  state.selectedDateISO = toISODate(date);
  addMsg(`Horarios disponibles para ${localeDate(date)}:`);

  const grid = document.createElement("div");
  grid.className = "nn-slot-grid";
  avail.forEach(s => {
    const btn = document.createElement("button");
    btn.className = "nn-slot";
    btn.textContent = s.label;
    btn.addEventListener("click", () => {
      state.selectedTime = s.label;
      addMsg(`Has elegido ${localeDate(date)} a las ${s.label}.`);
      if (!state.selectedServiceId) {
        addMsg("Ahora, elige un servicio. Escribe: “Quiero Manicura en gel”, por ejemplo.");
        state.awaiting = "service";
      } else {
        askContact();
      }
    });
    grid.appendChild(btn);
  });

  const wrap = document.createElement("div");
  wrap.className = "nn-msg bot";
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.appendChild(grid);
  wrap.appendChild(bubble);
  $(".nn-chat-main").appendChild(wrap);
  $(".nn-chat-main").scrollTop = $(".nn-chat-main").scrollHeight;
}

/* Selección de servicio por texto */
function chooseServiceById(id) {
  const svc = NN_CONFIG.SERVICES.find(s => s.id === id);
  if (!svc) return addMsg("No encontré ese servicio. Escribe 'servicios' para ver el listado.");
  state.selectedServiceId = svc.id;
  addMsg(`Servicio seleccionado: ${svc.name} — €${svc.priceEUR}, ${svc.durationMin} min.`);
  if (state.selectedDateISO && state.selectedTime) {
    askContact();
  } else {
    addMsg("Ahora elige fecha y hora con 'disponibilidad' o dime un día (ej: ‘martes por la tarde’).");
  }
}

/* Solicitar datos de contacto */
function askContact() {
  addMsg("Para confirmar la cita necesito tu nombre y teléfono.");
  addMsg("Por favor, escribe tu nombre.");
  state.awaiting = "name";
}

/* Confirmación y guardado */
function confirmBooking({ name, phone }) {
  const svc = NN_CONFIG.SERVICES.find(s => s.id === state.selectedServiceId);
  if (!svc || !state.selectedDateISO || !state.selectedTime) {
    return addMsg("Falta seleccionar servicio, fecha y hora. Usa 'servicios' y 'disponibilidad'.");
  }
  const booking = {
    id: "bk_" + Date.now(),
    name,
    phone,
    serviceId: svc.id,
    serviceName: svc.name,
    priceEUR: svc.priceEUR,
    durationMin: svc.durationMin,
    dateISO: state.selectedDateISO,
    time: state.selectedTime,
    address: NN_CONFIG.ADDRESS,
  };
  saveBooking(booking);

  addMsg(`¡Listo, ${name}! 💖
Cita confirmada:
• Servicio: ${booking.serviceName}
• Fecha: ${booking.dateISO}
• Hora: ${booking.time}
• Precio: €${booking.priceEUR}
• Duración: ${booking.durationMin} min
• Dirección: ${booking.address}

¿Quieres:
1) Descargar un recordatorio (.ics)
2) Enviar confirmación por WhatsApp?`);

  // Ofrecer botones
  const wrap = document.createElement("div");
  wrap.className = "nn-msg bot";
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  const btnIcs = document.createElement("button");
  btnIcs.className = "nn-slot";
  btnIcs.textContent = "Descargar recordatorio";
  btnIcs.addEventListener("click", () => downloadICS(booking));

  const btnWa = document.createElement("button");
  btnWa.className = "nn-slot";
  btnWa.textContent = "Enviar por WhatsApp";
  btnWa.addEventListener("click", () => sendWhatsApp(booking));

  bubble.appendChild(btnIcs);
  bubble.appendChild(btnWa);
  wrap.appendChild(bubble);
  $(".nn-chat-main").appendChild(wrap);
  $(".nn-chat-main").scrollTop = $(".nn-chat-main").scrollHeight;

  // Reset suave para nueva interacción
  state.selectedServiceId = null;
  state.selectedDateISO = null;
  state.selectedTime = null;
  state.awaiting = null;
}

/* Crear y descargar ICS */
function downloadICS(booking) {
  const [hour, minute] = booking.time.split(":").map(Number);
  const [y, m, d] = booking.dateISO.split("-").map(Number);
  const start = new Date(y, m - 1, d, hour, minute);
  const end = new Date(start.getTime() + booking.durationMin * 60000);

  const toCal = (dt) => {
    const YYYY = dt.getFullYear();
    const MM = pad2(dt.getMonth() + 1);
    const DD = pad2(dt.getDate());
    const HH = pad2(dt.getHours());
    const MIN = pad2(dt.getMinutes());
    return `${YYYY}${MM}${DD}T${HH}${MIN}00`;
  };

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//NinoNails//Agenda//ES",
    "BEGIN:VEVENT",
    `UID:${booking.id}@ninonails`,
    `DTSTAMP:${toCal(new Date())}`,
    `DTSTART:${toCal(start)}`,
    `DTEND:${toCal(end)}`,
    `SUMMARY:${booking.serviceName} — NinoNails`,
    `DESCRIPTION:Cita en ${booking.address}. Precio €${booking.priceEUR}. Tel: ${booking.phone}.`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Cita-${booking.dateISO}-${booking.time}.ics`;
  a.click();
  URL.revokeObjectURL(url);
  addMsg("Recordatorio descargado. Ábrelo para añadirlo a tu calendario.");
}

/* WhatsApp click-to-chat con mensaje prellenado */
function sendWhatsApp(booking) {
  const msg = encodeURIComponent(
    `Hola ${booking.name}, confirmación de tu cita en ${NN_CONFIG.BUSINESS_NAME}:\n` +
    `• Servicio: ${booking.serviceName}\n` +
    `• Fecha: ${booking.dateISO}\n` +
    `• Hora: ${booking.time}\n` +
    `• Precio: €${booking.priceEUR}\n` +
    `• Dirección: ${booking.address}\n\n` +
    `Gracias por elegirnos 💖`
  );
  const wa = `https://wa.me/${NN_CONFIG.WHATSAPP_NUMBER}?text=${msg}`;
  window.open(wa, "_blank");
  addMsg("Abriendo WhatsApp con el mensaje de confirmación…");
}

/* Manejo del formulario y acciones rápidas */
function onSubmit(e) {
  e.preventDefault();
  const input = $("#nn-input");
  const text = input.value.trim();
  if (!text) return;
  addMsg(text, "user");
  input.value = "";

  // Flujo de espera de datos
  if (state.awaiting === "name") {
    state.awaiting = "phone";
    state.tempName = text;
    addMsg("Gracias. Ahora, tu teléfono (con prefijo si no es español).");
    return;
  }
  if (state.awaiting === "phone") {
    state.tempPhone = text.replace(/\s+/g, "");
    confirmBooking({ name: state.tempName, phone: state.tempPhone });
    state.tempName = null;
    state.tempPhone = null;
    return;
  }
  if (state.awaiting === "service") {
    // Intentar mapear por aproximación
    const svc = NN_CONFIG.SERVICES.find(s => text.toLowerCase().includes(s.name.toLowerCase()));
    if (svc) {
      chooseServiceById(svc.id);
    } else {
      addMsg("No identifiqué el servicio. Escribe algo como “Quiero Manicura en gel”.");
    }
    return;
  }

  // Parse intención general
  const intent = parseIntent(text);
  if (!intent) {
    addMsg("Te ayudo con: servicios, disponibilidad, agendar cita y recordatorio. Prueba una palabra clave.");
    return;
  }

  if (intent === "servicios") return listServices();
  if (intent === "disponibilidad") return showAvailability(7);
  if (intent === "agendar") {
    addMsg("Primero elige un servicio (‘servicios’) y luego una fecha (‘disponibilidad’).");
    return;
  }
  if (intent === "recordatorio") {
    addMsg("Para generar un recordatorio, primero necesitamos una cita confirmada. Agenda tu cita y te doy el .ics.");
    return;
  }
  if (intent === "whatsapp") {
    addMsg("Tras confirmar una cita, te abriré WhatsApp con el mensaje listo para enviar.");
    return;
  }
  if (typeof intent === "object" && intent.type === "chooseService") {
    return chooseServiceById(intent.id);
  }
}

/* Acciones rápidas */
function bindQuickActions() {
  document.querySelectorAll(".nn-qa").forEach(btn => {
    btn.addEventListener("click", () => {
      const intent = btn.dataset.intent;
      addMsg(btn.textContent, "user");
      if (intent === "servicios") listServices();
      if (intent === "disponibilidad") showAvailability(7);
      if (intent === "agendar") addMsg("Elige servicio y luego fecha/hora para agendar.");
      if (intent === "recordatorio") addMsg("Generaré el .ics cuando la cita esté confirmada.");
    });
  });
}

/* Abrir/cerrar chat */
function toggleChat(open) {
  const chat = $("#nn-chatbox");
  const toggle = $("#nn-chat-toggle");
  if (typeof open === "boolean") {
    chat.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    chat.setAttribute("aria-modal", String(open));
    if (open && !chat.dataset.greeted) {
      greet();
      chat.dataset.greeted = "1";
    }
  } else {
    const isHidden = chat.hidden;
    toggleChat(isHidden);
  }
}

/* Video modal */
function toggleVideo(open) {
  const videoSection = $("#video-section");
  const video = videoSection?.querySelector("video");
  
  if (typeof open === "boolean") {
    videoSection.hidden = !open;
    if (!open && video) {
      video.pause();
      video.currentTime = 0;
    }
  } else {
    const isHidden = videoSection.hidden;
    toggleVideo(isHidden);
  }
}

/* Init */
window.addEventListener("DOMContentLoaded", () => {
  $("#nn-chat-toggle").addEventListener("click", () => toggleChat());
  $("#nn-chat-close").addEventListener("click", () => toggleChat(false));
  $("#nn-chat-form").addEventListener("submit", onSubmit);
  bindQuickActions();
  
  // Video modal
  const videoToggle = $("#video-toggle");
  const videoClose = $("#video-close");
  if (videoToggle) videoToggle.addEventListener("click", () => toggleVideo(true));
  if (videoClose) videoClose.addEventListener("click", () => toggleVideo(false));
  
  // Cerrar video al hacer clic fuera
  const videoSection = $("#video-section");
  if (videoSection) {
    videoSection.addEventListener("click", (e) => {
      if (e.target === videoSection) toggleVideo(false);
    });
  }
});
