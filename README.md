# FitPulse Gym

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white&style=for-the-badge) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white&style=for-the-badge) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black&style=for-the-badge)

Sitio de gimnasio con horarios por día, calculadora de IMC con escala visual y planes con selector mensual/anual.

**🔗 Demo en vivo:** https://estela-oviedo-data.github.io/fitpulse-gym/

![Captura de FitPulse Gym en escritorio](images/captura-escritorio.png)

## ✨ Funcionalidades

- Horarios de clases por día, abre en el día de hoy
- Calculadora de IMC con marcador animado sobre una escala de colores
- Switch mensual/anual que recalcula precios con 20% de descuento
- Cinta de texto en movimiento y línea de pulso animada en SVG

## 🛠️ Tecnologías

- HTML5 semántico
- CSS3 (variables, Flexbox, Grid, animaciones, diseño responsive)
- JavaScript moderno (ES6+), sin frameworks ni librerías
- Fuentes de Google Fonts: Anton + Barlow

## 🧠 Lo que practiqué

- Objetos como diccionarios (`horario[dia]`)
- Funciones puras documentadas con JSDoc
- `Date#getDay()`
- Checkbox estilizado como switch accesible
- Animaciones CSS con `stroke-dasharray`

## 🎨 Diseño

- **Paleta:** Azul eléctrico `#1E2BFF`, lima `#C6FF00`, coral `#FF5C7A`
- **Tipografía:** Anton + Barlow
- Responsive desde 360 px, foco visible con teclado y respeto por `prefers-reduced-motion`.

<img src="images/captura-movil.png" alt="Vista en celular" width="260">

## 📁 Estructura

```
fitpulse-gym/
├── index.html
├── assets/
│   ├── css/styles.css
│   └── js/main.js
├── docs/DOCUMENTACION.md
├── images/              # capturas
├── tests/               # pruebas automáticas
└── version_history/CHANGELOG.md
```

## ▶️ Cómo verlo

1. Descargá o cloná el repositorio: `git clone https://github.com/estela-oviedo-data/fitpulse-gym.git`
2. Abrí `index.html` con doble clic, o usá la extensión **Live Server** de VS Code.

## ✅ Pruebas

Con Node.js instalado, desde la carpeta del proyecto:

```bash
node --test tests/test_estructura.mjs
```

Verifica SEO básico, semántica, accesibilidad de imágenes y que existan los archivos CSS y JS.

## 🚀 Próximas mejoras

- [ ] Reservar cupo en una clase
- [ ] Gráfico de progreso de peso con Chart.js
- [ ] Login de socios

## 👩‍💻 Autora

**Estela Oviedo Cortez** — Desarrolladora Full Stack en formación.
[LinkedIn](https://www.linkedin.com/in/estela-oviedo-cortez-796303228) · [GitHub](https://github.com/estela-oviedo-data)

## 📄 Licencia

MIT. Ver [LICENSE](LICENSE).
