# 🧾 Cuenta Clara · Landing page SaaS

Landing page de un producto digital **ficticio** que ayuda a freelancers en Chile con sus boletas de honorarios. Está hecha con HTML, CSS y JavaScript, sin frameworks.

🔗 **Demo en vivo:** https://bravo234.github.io/landing-saas/

## 🎨 Decisiones de diseño

- **Elemento protagonista**: en vez de una captura falsa de la app, el hero tiene una **boleta interactiva** que funciona de verdad. Escribes el monto y calcula la retención al instante.
- La boleta tiene borde dentado con `clip-path` y tipografía monoespaciada, como una boleta impresa.
- **Precios en tabla comparativa**, más fácil de comparar que tres tarjetas iguales.
- **Modo claro y oscuro** hecho con variables CSS.

## ✨ Funcionalidades

- **Simulador de retención** con la tasa 2026 (15,25 %, Ley 21.133), en dos modos:
  - *Sé el bruto*: calcula la retención y lo que te llega.
  - *Quiero un líquido exacto*: calcula qué bruto debes poner en la boleta.
- Formato de miles automático mientras escribes.
- Interruptor **mensual / anual** que actualiza los precios.
- **Modo oscuro** que sigue al sistema y recuerda tu elección en `localStorage`, sin parpadeo al cargar.
- Preguntas frecuentes con `<details>`/`<summary>`: acordeón accesible sin JavaScript.

> ⚠️ La tasa de retención cambia cada 1 de enero (16 % en 2027, 17 % en 2028). Se actualiza en una sola constante: `TASA_RETENCION` en `script.js`.

## 🛠️ Tecnologías

HTML5 semántico · CSS (variables, `color-scheme`, `prefers-color-scheme`, `:has()`) · JavaScript (`Intl.NumberFormat`, `matchMedia`, `localStorage`)

---
Producto ficticio creado como proyecto de portafolio por [Gabriel V](https://github.com/bravo234). Los cálculos son referenciales.
