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
  return valor.toString(16).padStart(2, "0"); //Primero convierto el número decimal a heza y luego lo completo con 0
}

//? funcion para convertir de RGB a HEXA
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
