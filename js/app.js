//? Estado de la app
let paleta = [];

//? funciones para generar color HSL aleatorio
function obtenerEnteroAleatorio(min, max) {
  const enteroAleatorio = Math.floor(Math.random() * (max - min + 1)) + min;
  return enteroAleatorio;
}

function generarColorHSL() {
  const h = obtenerEnteroAleatorio(0, 359);
  const s = obtenerEnteroAleatorio(50, 90);
  const l = obtenerEnteroAleatorio(35, 75);
  return { h, s, l };
}
//? funciones para formatear y convertir colores.
function formatearHSL(color) {
  return `hsl(${color.h}, ${color.s}%, ${color.l}%)`;
}

function numeroAHex(valor) {
  return valor.toString(16).padStart(2, "0"); //Primero convierto el número decimal a hexa y luego lo completo con 0
}

//? funcion para convertir de HSL a HEXA
function hslAHex({ h, s, l }) {
  s = s / 100;
  l = l / 100;

  const a = s * Math.min(l, 1 - l);

  function canal(n) {
    const k = (n + h / 30) % 12;
    const valor = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return numeroAHex(Math.round(valor * 255));
  }

  return `#${canal(0)}${canal(8)}${canal(4)}`;
}
//? funciones de la paleta

//?Funcion que le agrega los colores aleatorios a la paleta
function generarPaleta(cantidad) {
  const colores = [];
  for (let i = 0; i < cantidad; i++) {
    const color = generarColorHSL();
    const item = { hsl: color, bloqueado: false };
    colores.push(item);
  }
  return colores;
}

function renderizarPaleta() {
  const contenedor = document.getElementById("palette");
  contenedor.innerHTML = "";
  const tipo = obtenerFormato();

  for (const item of paleta) {
    const tarjeta = document.createElement("div");
    tarjeta.classList.add("color-card");

    const muestra = document.createElement("div");
    muestra.classList.add("color-swatch");
    muestra.style.backgroundColor = formatearHSL(item.hsl);

    const codigo = document.createElement("p");
    codigo.classList.add("color-code");
    if (tipo === "hsl") {
      codigo.textContent = formatearHSL(item.hsl);
    } else {
      codigo.textContent = hslAHex(item.hsl);
    }

    tarjeta.appendChild(muestra);
    tarjeta.appendChild(codigo);
    contenedor.appendChild(tarjeta);
  }
}

function obtenerFormato() {
  const tipoSeleccionado = document.querySelector(
    'input[name="color-format"]:checked',
  ).value;
  return tipoSeleccionado;
}

//? Elementos del DOM seleccionados
const selectTamano = document.getElementById("palette-size");
const botonGenerar = document.getElementById("generate-btn");
const radiosFormato = document.querySelectorAll('input[name="color-format"]');

//? Funcion para generar la paleta en funcion de la eleccion del usuario
function manejarGenerar() {
  /* console.log("Hizo click"); */
  const cantidad = Number(selectTamano.value);
  paleta = generarPaleta(cantidad);
  renderizarPaleta();
}

//? Evento del DOM
botonGenerar.addEventListener("click", manejarGenerar);
for (const radio of radiosFormato) {
  radio.addEventListener("change", renderizarPaleta);
}
