/* =========================================================
   FitPulse — horarios por día, calculadora de IMC y planes
   ========================================================= */

// ---------- Horarios ----------
const colores = { Funcional: "#C6FF00", Spinning: "#FF5C7A", Boxeo: "#FFC233", Yoga: "#6EC6FF", Crossfit: "#B388FF" };
const horario = {
  Lun: [["07:00", "Funcional", 4], ["12:30", "Yoga", 10], ["19:00", "Spinning", 0]],
  Mar: [["08:00", "Boxeo", 6], ["18:00", "Crossfit", 2], ["20:00", "Yoga", 12]],
  Mié: [["07:00", "Funcional", 8], ["13:00", "Spinning", 5], ["19:30", "Boxeo", 0]],
  Jue: [["08:00", "Yoga", 15], ["18:30", "Crossfit", 3]],
  Vie: [["07:00", "Spinning", 7], ["18:00", "Funcional", 1], ["20:00", "Boxeo", 9]],
  Sáb: [["10:00", "Crossfit", 11], ["11:30", "Yoga", 20]]
};

const dias = document.getElementById("dias");
dias.innerHTML = Object.keys(horario).map(d => `<button aria-pressed="false" data-dia="${d}">${d}</button>`).join("");

function mostrarDia(dia) {
  dias.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.dia === dia));
  document.getElementById("clases").innerHTML = horario[dia].map(([hora, clase, cupos]) => `
    <li style="--c:${colores[clase]}">
      <span class="hora">${hora}</span>
      <span>${clase}</span>
      <span class="cupo ${cupos === 0 ? "lleno" : ""}">${cupos === 0 ? "Sin cupos" : `${cupos} lugares`}</span>
    </li>`).join("");
}
dias.addEventListener("click", e => { if (e.target.dataset.dia) mostrarDia(e.target.dataset.dia); });

// Abrimos en el día de hoy (domingo → lunes)
const nombresDias = ["Lun", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
mostrarDia(nombresDias[new Date().getDay()]);

// ---------- IMC ----------
/**
 * Calcula el Índice de Masa Corporal.
 * @param {number} pesoKg  peso en kilogramos
 * @param {number} alturaCm altura en centímetros
 * @returns {number} IMC con un decimal
 */
function calcularIMC(pesoKg, alturaCm) {
  const metros = alturaCm / 100;
  return Math.round((pesoKg / (metros * metros)) * 10) / 10;
}

function clasificarIMC(imc) {
  if (imc < 18.5) return "Bajo peso";
  if (imc < 25) return "Peso saludable";
  if (imc < 30) return "Sobrepeso";
  return "Obesidad";
}

document.getElementById("formImc").addEventListener("submit", e => {
  e.preventDefault();
  const peso = Number(document.getElementById("peso").value);
  const altura = Number(document.getElementById("altura").value);
  const imc = calcularIMC(peso, altura);
  document.getElementById("imcNumero").textContent = imc;
  document.getElementById("imcTexto").textContent = clasificarIMC(imc);

  // Ubicamos el marcador en una escala de 15 a 40
  const porcentaje = Math.min(100, Math.max(0, ((imc - 15) / 25) * 100));
  const marcador = document.getElementById("marcador");
  marcador.style.opacity = 1;
  marcador.style.left = `calc(${porcentaje}% - 3px)`;
});

// ---------- Planes ----------
const planes = [
  { nombre: "Básico", mensual: 18000, beneficios: ["Sala de musculación", "Horario libre", "App de rutinas"] },
  { nombre: "Pulse", mensual: 26000, destacado: true, beneficios: ["Todo lo del Básico", "Clases grupales ilimitadas", "Evaluación física mensual"] },
  { nombre: "Pro", mensual: 39000, beneficios: ["Todo lo de Pulse", "4 sesiones con entrenador", "Plan de nutrición"] }
];
const anual = document.getElementById("anual");

function pintarPlanes() {
  const descuento = anual.checked ? 0.8 : 1;
  document.getElementById("tarjetas").innerHTML = planes.map(p => `
    <article class="plan ${p.destacado ? "destacado" : ""}">
      <h3>${p.nombre}</h3>
      <p class="precio">$${Math.round(p.mensual * descuento).toLocaleString("es-AR")}<small>/mes</small></p>
      <ul>${p.beneficios.map(b => `<li>${b}</li>`).join("")}</ul>
    </article>`).join("");
}
anual.addEventListener("change", pintarPlanes);
pintarPlanes();
