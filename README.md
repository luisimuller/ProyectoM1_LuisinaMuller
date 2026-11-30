# 🎨 Chromia Studio – Generador de Paletas Interactivo

Aplicación web estática e interactiva que genera paletas de colores aleatorias con un solo clic. Desarrollada como Proyecto Integrador del Módulo 1 de la carrera Full Stack de Henry, a partir del brief de la agencia de branding ficticia **Colorfly Studio**.

🔗 **Demo:** _(pendiente – GitHub Pages)_

## ✨ Funcionalidades

- [ ] Generación de paletas aleatorias con el botón "Generar paleta"
- [ ] Selección de tamaño: 6, 8 o 9 colores
- [ ] Visualización de cada color en formato HSL y HEX
- [ ] Microfeedback visual (toast)
- [ ] Copiar el código HEX al portapapeles
- [ ] Bloqueo de colores
- [ ] Guardado de paletas en localStorage
- [ ] Animaciones sutiles

## 🛠️ Tecnologías

- HTML5 semántico
- CSS3 (variables, Flexbox, Grid)
- JavaScript vanilla (DOM, eventos)
- Git y GitHub
- GitHub Pages

## 📁 Estructura del proyecto

```text
ProyectoM1_LuisinaMuller/
├── index.html       → estructura de la página
├── css/
│   └── styles.css   → estilos
├── js/
│   └── app.js       → lógica e interactividad
└── README.md        → documentación
```

## ▶️ Cómo ejecutarlo localmente

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/luisimuller/ProyectoM1_LuisinaMuller.git
   ```

2. Abrir `index.html` en el navegador (o usar la extensión Live Server de VS Code).

No requiere instalación de dependencias.

## 🚀 Despliegue

> 🚧 Pendiente: pasos para publicar en GitHub Pages.

## 🧠 Decisiones técnicas

### Estructura y semántica

- **Separación de responsabilidades:** HTML (estructura), CSS (presentación) y JS (comportamiento) en archivos separados. No se usan estilos inline.
- **`<section>` vs `<div>`:** se usó `<section>` para la configuración y para la paleta, porque cada una es un bloque temático con su propio título. Se usó `<div>` para el contenedor de colores y el toast, porque son contenedores técnicos que llena el JavaScript.
- **Radio buttons agrupados en `<fieldset>` + `<legend>`** para el formato de color: son solo dos opciones excluyentes y el legend le da contexto al lector de pantalla.
- **Script con `defer`:** el JS se ejecuta cuando el HTML ya está completo, así encuentra los elementos del DOM.

### Accesibilidad

- Todos los controles tienen un `<label>` asociado (`for` = `id`).
- **Foco visible** con `:focus-visible` para la navegación por teclado.
- El toast usa `aria-live="polite"`, para que los lectores de pantalla anuncien los mensajes.
- Atributo `lang="es"` en el documento.

### Diseño y paleta de marca

- Paleta fucsia/violeta (**armonía análoga**) con acento amarillo (casi **complementario**) para dar contraste visual.
- Neutros "teñidos" de violeta para que armonicen con la marca.
- Todos los pares texto/fondo verificados con **contraste ≥ 4.5:1** (WCAG AA) con [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/).
- El amarillo se usa solo como acento decorativo o sobre fondos oscuros, por su bajo contraste sobre fondos claros.
- Variables CSS en `:root` para centralizar colores, radios y sombras.

### Lógica de generación de colores

- Los colores se generan en **HSL** con rangos acotados: tono 0–359, saturación 50–90 % y luminosidad 35–75 %. Así se evitan colores grisáceos, casi negros o casi blancos, que no sirven para propuestas de branding.
- Los colores se guardan como datos "en crudo" (`{ h, s, l }`) y se formatean recién al mostrarlos.
- Conversión HSL → HEX basada en el [algoritmo estándar](https://en.wikipedia.org/wiki/HSL_and_HSV#HSL_to_RGB_alternative).

### Convenciones de código

- HTML y CSS con identificadores en inglés; funciones y variables de JavaScript en español, en camelCase.
- Commits siguiendo [Conventional Commits](https://www.conventionalcommits.org/es/) (`feat`, `style`, `fix`, `docs`, `chore`).

## 🤖 Uso de IA

Durante el desarrollo se utilizó Claude (Anthropic) como tutor. La documentación de los prompts utilizados y sus resultados, con capturas, está disponible en: _(pendiente – link a Google Drive)_

## 👩‍💻 Autora

**Luisina Müller** – [GitHub](https://github.com/luisimuller)
