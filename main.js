const enlaces = document.querySelectorAll("nav a");
const secciones = document.querySelectorAll("header[id], section[id], footer[id]");

function marcar(id) {
  enlaces.forEach(a => {
    a.classList.toggle("activo", a.getAttribute("href") === "#" + id);
  });
}

// Marca la sección que cruza la zona central de la pantalla
const observador = new IntersectionObserver(entradas => {
  entradas.forEach(e => { if (e.isIntersecting) marcar(e.target.id); });
}, { rootMargin: "-40% 0px -55% 0px" });

secciones.forEach(s => observador.observe(s));

// El pie de página es corto: se marca al llegar al final
window.addEventListener("scroll", () => {
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
    marcar("especialista");
  }
});
const tareas = [
  ["Ingeniería de detalle", 1, 4],
  ["Compra de sensores y equipos", 3, 10],
  ["Instalación de sensores", 9, 14],
  ["Integración SCADA y OPC UA", 12, 18],
  ["Configuración SAP PM", 14, 20],
  ["Línea base y puesta en marcha", 18, 22],
  ["Capacitación y cierre", 21, 24]
];

let htmlGantt = '<div class="cab etiqueta">Actividad / semana</div>';
for (let i = 1; i <= 24; i++) htmlGantt += `<div class="cab">${i}</div>`;

tareas.forEach(([nombre, ini, fin]) => {
  htmlGantt += `<div class="etiqueta">${nombre}</div>
    <div class="barra" style="grid-column:${ini + 1} / ${fin + 2}" title="Semanas ${ini} a ${fin}"></div>`;
});

document.getElementById("gantt").innerHTML = htmlGantt;
const pasos = [
  ["Sensores", "Acelerómetros, termopares y transmisores de presión instalados en el motor, la bomba y el turbocompresor."],
  ["PLC y SCADA", "El PLC recibe las señales (4–20 mA o Modbus). El SCADA muestra alertas, alarmas y balizas al operador."],
  ["Servidor OPC UA", "Publica las señales en un formato estándar y las guarda en el historiador de datos."],
  ["Análisis de tendencia", "Compara cada variable con su línea base. Una desviación sostenida de más de 15 % activa una regla de condición."],
  ["Aviso en SAP PM", "La regla crea automáticamente un aviso de mantenimiento con el equipo, la variable y el valor medido."],
  ["Orden de trabajo", "El planificador convierte el aviso en una orden con repuestos, personal y fecha de parada programada."],
  ["Cierre y mejora", "El técnico registra el hallazgo real. Esa información afina los umbrales y reduce las falsas alarmas."]
];

const contFlujo = document.getElementById("flujo");
const detalle = document.getElementById("detalle");

pasos.forEach(([titulo, texto]) => {
  const b = document.createElement("button");
  b.textContent = titulo;
  b.addEventListener("click", () => {
    contFlujo.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
    detalle.textContent = texto;
  });
  contFlujo.appendChild(b);
});
const disponibilidad = [94.0, 94.6, 95.4, 96.2, 96.9, 97.4];
const contBarras = document.getElementById("barras");

disponibilidad.forEach((valor, i) => {
  const alto = (valor - 92) / 6 * 100;
  contBarras.innerHTML += `<div style="height:${alto}%">${valor.toFixed(1)}<small>Mes ${i + 1}</small></div>`;
});
const inv = document.getElementById("inv");
const aho = document.getElementById("aho");
const fmt = n => n.toLocaleString("es-CO");

function calcular() {
  const I = Number(inv.value), A = Number(aho.value);
  document.getElementById("o-inv").textContent = fmt(I);
  document.getElementById("o-aho").textContent = fmt(A);

  let html = "";
  [[6, "6 meses"], [12, "1 año"], [24, "2 años"]].forEach(([meses, texto]) => {
    const neto = A * meses / 12 - I;
    const pct = Math.round(neto / I * 100);
    html += `<div><span>${texto}</span>
      <strong class="${pct < 0 ? "neg" : "pos"}">${pct > 0 ? "+" : ""}${pct} %</strong>
      Neto: USD ${fmt(Math.round(neto))}</div>`;
  });
  html += `<div><span>Recuperación</span><strong>${(I / A * 12).toFixed(1)} meses</strong>de la inversión</div>`;
  document.getElementById("roi").innerHTML = html;
}

inv.addEventListener("input", calcular);
aho.addEventListener("input", calcular);
calcular();