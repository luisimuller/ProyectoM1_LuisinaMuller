//? ===== Estado de la app =====
let paleta = [];
let paletasGuardadas =
  JSON.parse(localStorage.getItem("chromia-paletas")) || [];

//? ===== Elementos del DOM =====
const contenedorPaleta = document.getElementById("palette");
const selectTamano = document.getElementById("palette-size");
const botonGenerar = document.getElementById("generate-btn");
const botonGuardar = document.getElementById("save-btn");
const radiosFormato = document.querySelectorAll('input[name="color-format"]');
const listaGuardadas = document.getElementById("saved-palettes");
const toast = document.getElementById("toast");
const dialogo = document.getElementById("dialogo-eliminar");
const btnEliminar = document.getElementById("confirm-eliminar");
const btnCancelar = document.getElementById("cancel-eliminar");

//? ===== Utilidades =====
function obtenerEnteroAleatorio(min, max) {
  const enteroAleatorio = Math.floor(Math.random() * (max - min + 1)) + min;
  return enteroAleatorio;
}

//? ===== Colores: generar, formatear y convertir =====
function generarColorHSL() {
  const h = obtenerEnteroAleatorio(0, 359);
  const s = obtenerEnteroAleatorio(50, 90);
  const l = obtenerEnteroAleatorio(35, 75);
  return { h, s, l };
}

function formatearHSL(color) {
  return `hsl(${color.h}, ${color.s}%, ${color.l}%)`;
}

// Convierte un número de 0 a 255 en hexadecimal de 2 dígitos
function numeroAHex(valor) {
  return valor.toString(16).padStart(2, "0");
}

// Fórmula estándar HSL → RGB, devuelve el color en formato HEX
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

//? ===== Paleta =====
function generarPaleta(cantidad) {
  const colores = [];
  for (let i = 0; i < cantidad; i++) {
    if (paleta[i] && paleta[i].bloqueado) {
      colores.push(paleta[i]);
    } else {
      const color = generarColorHSL();
      const item = { hsl: color, bloqueado: false };
      colores.push(item);
    }
  }
  return colores;
}

function obtenerFormato() {
  const tipoSeleccionado = document.querySelector(
    'input[name="color-format"]:checked',
  ).value;
  return tipoSeleccionado;
}
function actualizarCandado(candado, item, hex) {
  if (item.bloqueado) {
    candado.textContent = "🔒";
    candado.setAttribute("aria-label", `Desbloquear ${hex}`);
  } else {
    candado.textContent = "🔓";
    candado.setAttribute("aria-label", `Bloquear ${hex}`);
  }
  candado.setAttribute("aria-pressed", item.bloqueado);
}
function mostrarCodigo(codigo, item) {
  if (obtenerFormato() === "hsl") {
    codigo.textContent = formatearHSL(item.hsl);
  } else {
    codigo.textContent = hslAHex(item.hsl);
  }
}

function renderizarPaleta() {
  contenedorPaleta.innerHTML = "";

  for (const item of paleta) {
    const hex = hslAHex(item.hsl);

    const tarjeta = document.createElement("div");
    tarjeta.classList.add("color-card");

    const muestra = document.createElement("button");
    muestra.type = "button";
    muestra.setAttribute("aria-label", `Copiar ${hex}`);
    muestra.classList.add("color-swatch");
    muestra.style.backgroundColor = formatearHSL(item.hsl);
    muestra.addEventListener("click", () => {
      navigator.clipboard.writeText(hex);
      mostrarToast(`${hex} copiado`);
    });

    const candado = document.createElement("button");
    candado.type = "button";
    candado.classList.add("lock-btn");

    actualizarCandado(candado, item, hex);

    candado.addEventListener("click", () => {
      item.bloqueado = !item.bloqueado;
      actualizarCandado(candado, item, hex);

      tarjeta.classList.remove("latido");
      void tarjeta.offsetWidth;
      tarjeta.classList.add("latido");
    });

    const codigo = document.createElement("p");
    codigo.classList.add("color-code");
    mostrarCodigo(codigo, item);

    tarjeta.appendChild(muestra);
    tarjeta.appendChild(candado);
    tarjeta.appendChild(codigo);
    contenedorPaleta.appendChild(tarjeta);
  }
}
function actualizarCodigos() {
  const codigos = contenedorPaleta.querySelectorAll(".color-code");
  for (let i = 0; i < paleta.length; i++) {
    mostrarCodigo(codigos[i], paleta[i]);
  }
}

//? ===== Paletas guardadas =====
function guardarEnStorage() {
  localStorage.setItem("chromia-paletas", JSON.stringify(paletasGuardadas));
}

function renderizarGuardadas() {
  listaGuardadas.innerHTML = "";

  if (paletasGuardadas.length === 0) {
    const vacio = document.createElement("li");
    vacio.classList.add("saved-empty");
    vacio.textContent = "Todavía no guardaste ninguna paleta.";
    listaGuardadas.appendChild(vacio);
    return;
  }

  // 🆕  necesitamos la posición (i) para poder eliminar
  for (let i = 0; i < paletasGuardadas.length; i++) {
    const paletaGuardada = paletasGuardadas[i];

    const fila = document.createElement("li");
    fila.classList.add("saved-item");

    // Tira con los colores de esta paleta
    const muestras = document.createElement("div");
    muestras.classList.add("saved-swatches");
    for (const color of paletaGuardada) {
      const cuadradito = document.createElement("span");
      cuadradito.style.backgroundColor = formatearHSL(color);
      muestras.appendChild(cuadradito);
    }

    // Botón para cargar esta paleta en "Tu paleta"
    const botonCargar = document.createElement("button");
    botonCargar.type = "button";
    botonCargar.classList.add("saved-load");
    botonCargar.textContent = "Cargar";
    botonCargar.setAttribute("aria-label", `Cargar paleta ${i + 1}`);
    botonCargar.addEventListener("click", () => cargarPaleta(paletaGuardada));

    // 🆕 Botón para eliminar esta paleta
    const botonEliminar = document.createElement("button");
    botonEliminar.type = "button";
    botonEliminar.classList.add("saved-delete");
    botonEliminar.textContent = "Eliminar";
    botonEliminar.setAttribute("aria-label", `Eliminar paleta ${i + 1}`);
    botonEliminar.addEventListener("click", () => eliminarPaleta(i));

    fila.appendChild(muestras);
    fila.appendChild(botonCargar);
    fila.appendChild(botonEliminar);
    listaGuardadas.appendChild(fila);
  }
}

//? ===== Toast (microfeedback) =====
function mostrarToast(mensaje) {
  toast.textContent = mensaje;
  toast.classList.add("visible");
  setTimeout(() => {
    toast.classList.remove("visible");
  }, 3000);
}

//? ===== Manejadores de eventos =====
function manejarGenerar() {
  const cantidad = Number(selectTamano.value);
  let descartados = 0;
  for (let i = cantidad; i < paleta.length; i++) {
    if (paleta[i].bloqueado) {
      descartados++;
    }
  }

  paleta = generarPaleta(cantidad);
  renderizarPaleta();

  if (descartados > 0) {
    mostrarToast(`Se descartaron ${descartados} colores bloqueados`);
  } else {
    mostrarToast("¡Paleta generada!");
  }
}

function guardarPaleta() {
  // 1. Armo un array solo con los hsl de la paleta actual
  const colores = [];
  for (const item of paleta) {
    colores.push(item.hsl);
  }
  // 2. Agrego esa paleta a la lista de guardadas
  paletasGuardadas.push(colores);
  // 3. Guardo la lista completa en localStorage
  guardarEnStorage();
  renderizarGuardadas();
  // 4. Avisar con el toast
  mostrarToast("Paleta guardada");
}

function cargarPaleta(paletaGuardada) {
  const nuevaPaleta = [];
  for (const color of paletaGuardada) {
    nuevaPaleta.push({ hsl: color, bloqueado: false });
  }
  paleta = nuevaPaleta;
  selectTamano.value = nuevaPaleta.length;
  renderizarPaleta();
  mostrarToast("Paleta cargada");
}

/* function eliminarPaleta(posicion) {
  const confirmaEliminar = confirm("¿Seguro que querés eliminar esta paleta?");
  if (confirmaEliminar) {
    paletasGuardadas.splice(posicion, 1);
    guardarEnStorage();
    renderizarGuardadas();
    mostrarToast("Paleta eliminada");
  }
} */

let posicionAEliminar;

function eliminarPaleta(posicion) {
  posicionAEliminar = posicion;
  dialogo.showModal();
}

btnEliminar.addEventListener("click", () => {
  paletasGuardadas.splice(posicionAEliminar, 1);
  guardarEnStorage();
  renderizarGuardadas();
  mostrarToast("Paleta eliminada");
  dialogo.close();
});

btnCancelar.addEventListener("click", () => {
  dialogo.close();
});

//? ===== Eventos =====
botonGenerar.addEventListener("click", manejarGenerar);
botonGuardar.addEventListener("click", guardarPaleta);

for (const radio of radiosFormato) {
  radio.addEventListener("change", actualizarCodigos);
}

//? ===== Inicio =====
paleta = generarPaleta(Number(selectTamano.value));
renderizarPaleta();
renderizarGuardadas();
