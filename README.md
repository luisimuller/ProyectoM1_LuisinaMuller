# 🎨 Chromia Studio – Generador de Paletas Interactivo

Aplicación web estática e interactiva que genera paletas de colores aleatorias con un solo clic. Desarrollada como Proyecto Integrador del Módulo 1 de la carrera Full Stack de Henry, a partir del brief de la agencia de branding ficticia **Colorfly Studio**.

🔗 🔗 **Demo:** [Ver Chromia Studio en vivo](https://luisimuller.github.io/ProyectoM1_LuisinaMuller/)

🎬 **Flujo de la app (GIF):** [Ver la demostración en Google Drive](https://drive.google.com/file/d/1gtQZWOQ6Z2XAewwT4eOrH5fwqalfTRXG/view?usp=drive_link)

## 📑 Índice

- [Funcionalidades](#-funcionalidades)
- [Tecnologías](#️-tecnologías)
- [Estructura del proyecto](#-estructura-del-proyecto)
- [Cómo ejecutarlo localmente](#️-cómo-ejecutarlo-localmente)
- [Despliegue](#-despliegue)
- [Decisiones técnicas](#-decisiones-técnicas)
- [Uso de IA](#-uso-de-ia)
- [Autora](#-autora)

## ✨ Funcionalidades

- [x] Generación de paletas aleatorias con el botón "Generar paleta"
- [x] Selección de tamaño: 6, 8 o 9 colores
- [x] Visualización de cada color en formato HSL y HEX
- [x] Microfeedback visual (toast)
- [x] Copiar el código HEX al portapapeles
- [x] Bloqueo de colores
- [x] Guardado de paletas en localStorage
- [x] Cargar y eliminar paletas guardadas
- [x] Mejoras visuales de UI (logo, favicon, header y footer)
- [x] Animaciones sutiles

[⬆️ Volver al índice](#-índice)

## 🛠️ Tecnologías

- HTML5 semántico
- CSS3 (variables, Flexbox, Grid)
- JavaScript vanilla (DOM, eventos)
- Git y GitHub
- GitHub Pages

[⬆️ Volver al índice](#-índice)

## 📁 Estructura del proyecto

```text
ProyectoM1_LuisinaMuller/
├── index.html       → estructura de la página
├── css/
│   └── styles.css   → estilos
├── js/
│   └── app.js       → lógica e interactividad
├── img/
│   └── logo.svg     → logo y favicon
└── README.md        → documentación
```

[⬆️ Volver al índice](#-índice)

## ▶️ Cómo ejecutarlo localmente

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/luisimuller/ProyectoM1_LuisinaMuller.git
   ```

2. Abrir `index.html` en el navegador (o usar la extensión Live Server de VS Code).

No requiere instalación de dependencias.

[⬆️ Volver al índice](#-índice)

## 🚀 Despliegue

La app está publicada con **GitHub Pages**, directamente desde la rama `main`:

1. En el repositorio, ir a **Settings → Pages**.
2. En **Source**, elegir **Deploy from a branch**.
3. Seleccionar la rama `main` y la carpeta `/ (root)`, y guardar.
4. En uno o dos minutos, el sitio queda disponible en `https://<usuario>.github.io/<repositorio>/`.

Como es una app estática (HTML, CSS y JS sin dependencias), no requiere build. Cada `git push` a `main` actualiza la demo automáticamente.

[⬆️ Volver al índice](#-índice)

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
- Cada muestra de color es un `<button>` con `aria-label` ("Copiar #xxxxxx"), por lo que se puede copiar también con el teclado (Tab + Enter).
- Se respeta la preferencia de **movimiento reducido** del sistema (`prefers-reduced-motion`), desactivando animaciones y transiciones.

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

### Lógica de la interfaz (DOM y eventos)

- **Estado separado de la vista:** la paleta vive en un array de objetos (`{ hsl, bloqueado }`). `generarPaleta()` crea los datos y `renderizarPaleta()` solo los dibuja. Gracias a esto, al cambiar entre HSL y HEX solo se actualiza el texto de los códigos, sin generar colores nuevos.
- **Render dinámico:** cada tarjeta se crea con `createElement` y se agrega al contenedor con `appendChild`. El color de cada muestra se asigna con `style.backgroundColor` desde JavaScript porque es aleatorio y no puede definirse de antemano en el CSS; el resto del estilo está en `styles.css`, mediante clases.
- **Eventos:** `click` en el botón para generar y `change` en los radios de formato para actualizar los códigos. El valor del `<select>` se convierte con `Number()`, porque los formularios siempre devuelven texto.
- **Toast reutilizable:** `mostrarToast(mensaje)` agrega y quita una clase con `classList` y `setTimeout`; la animación de entrada y salida la resuelve el CSS con `transition`.
- **Bloqueo de colores:** cada tarjeta tiene un botón de candado (con `aria-pressed` y `aria-label`) que alterna el estado `bloqueado` del color. Al generar, los colores bloqueados se conservan en su posición y solo se reemplazan los demás. Si al reducir la cantidad se descartan colores bloqueados, el toast avisa cuántos.
- **Paletas guardadas (localStorage):** la lista se guarda como texto con `JSON.stringify` y se recupera con `JSON.parse` al iniciar (con `[]` como valor por defecto). Cada paleta guardada se muestra como una tira de colores y se puede cargar en la paleta actual o eliminar; después de cada cambio se vuelve a guardar la lista completa.
- **Animaciones sutiles:** las tarjetas aparecen en cascada con `@keyframes` y `animation-delay` por posición (`:nth-child`), y se elevan con el hover mediante `transition`. Se usa `animation-fill-mode: backwards` para que la animación no bloquee el efecto del hover.
- **Actualizar solo lo que cambia:** al bloquear un color se actualiza solo su candado y esa tarjeta hace una animación corta, y al cambiar de formato solo cambia el texto de los códigos. Así se evita redibujar toda la paleta y repetir la animación de entrada en todas las tarjetas.
- **Cache busting:** las rutas del CSS y del JS llevan un parámetro de versión (`?v=`) para que el navegador descargue siempre la última versión publicada en GitHub Pages.
- **Código organizado por secciones:** estado, elementos del DOM, utilidades, colores, paleta, toast, manejadores y eventos.

### Convenciones de código

- HTML y CSS con identificadores en inglés; funciones y variables de JavaScript en español, en camelCase.
- Commits siguiendo [Conventional Commits](https://www.conventionalcommits.org/es/) (`feat`, `style`, `fix`, `docs`, `refactor`, `chore`).

[⬆️ Volver al índice](#-índice)

## 🤖 Uso de IA

Durante el desarrollo se utilizó Claude (Anthropic) como tutor. La documentación de las decisiones técnicas tomadas en conjunto y del código aportado por la IA está disponible en [esta carpeta de Google Drive](https://drive.google.com/drive/folders/13_QrwgMPGh2I0XUt6D8p6PVi6HdVkKsq).

[⬆️ Volver al índice](#-índice)

## 👩‍💻 Autora

**Luisina Müller** – [GitHub](https://github.com/luisimuller)
