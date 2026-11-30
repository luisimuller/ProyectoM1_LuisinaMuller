function obtenerEnteroAleatorio(min, max) {
  const EnteroAleatorio = Math.floor(Math.random() * (max - min + 1)) + min;
  return EnteroAleatorio;
}

function generarColorHSL(){
    const h=obtenerEnteroAleatorio(0,359);
    const s=obtenerEnteroAleatorio(50,90);
    const l=obtenerEnteroAleatorio(35,75);
    return{h,s,l}
}
