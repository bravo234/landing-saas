// =========================================================
// 1. SIMULADOR DE BOLETA
// Retención 2026: 15,25 % (Ley 21.133). Cambia cada 1 de enero:
// 2027 → 16 %, 2028 → 17 %. Actualiza esta constante cuando corresponda.
// =========================================================
const TASA_RETENCION = 0.1525;

const inputMonto = document.getElementById("monto");
const etiquetaMonto = document.getElementById("etiquetaMonto");
const lineaBruto = document.getElementById("lineaBruto");
const lineaRetencion = document.getElementById("lineaRetencion");
const lineaLiquido = document.getElementById("lineaLiquido");
const radiosModo = document.querySelectorAll('input[name="modo"]');

const pesos = (n) => new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(n);
const miles = (n) => new Intl.NumberFormat("es-CL").format(n);

// Convierte "1.250.000" o "$ 1250000" en el número 1250000
const leerNumero = (texto) => Number(texto.replace(/\D/g, "")) || 0;

function modoActual() {
  return document.querySelector('input[name="modo"]:checked').value;
}

function calcular() {
  const monto = leerNumero(inputMonto.value);
  let bruto;
  let liquido;

  if (modoActual() === "bruto") {
    bruto = monto;
    liquido = Math.round(bruto * (1 - TASA_RETENCION));
  } else {
    // Cálculo inverso: ¿qué bruto necesito para recibir este líquido?
    liquido = monto;
    bruto = Math.round(liquido / (1 - TASA_RETENCION));
  }

  const retencion = bruto - liquido;
  lineaBruto.textContent = pesos(bruto);
  lineaRetencion.textContent = "−" + pesos(retencion);
  lineaLiquido.textContent = pesos(liquido);
}

// Formatea con puntos de miles mientras se escribe
inputMonto.addEventListener("input", () => {
  const numero = leerNumero(inputMonto.value);
  inputMonto.value = numero ? miles(numero) : "";
  calcular();
});

radiosModo.forEach((radio) =>
  radio.addEventListener("change", () => {
    etiquetaMonto.textContent =
      modoActual() === "bruto" ? "Monto bruto que vas a cobrar" : "Monto que quieres recibir en tu cuenta";
    calcular();
  })
);

calcular();

// =========================================================
// 2. PRECIOS MENSUAL / ANUAL
// =========================================================
const precios = document.querySelectorAll(".precio");
const notaPeriodo = document.getElementById("notaPeriodo");

function mostrarPrecios(periodo) {
  precios.forEach((el) => {
    const valor = Number(el.dataset[periodo]);
    el.textContent = pesos(valor);
    el.dataset.sufijo = valor === 0 ? "" : periodo === "anual" ? "/año" : "/mes";
  });
  notaPeriodo.textContent =
    periodo === "anual"
      ? "Pago anual en pesos chilenos, IVA incluido. Pagas 10 meses y usas 12."
      : "Precios mensuales en pesos chilenos, IVA incluido.";
}

document.querySelectorAll('input[name="periodo"]').forEach((radio) =>
  radio.addEventListener("change", (e) => mostrarPrecios(e.target.value))
);
mostrarPrecios("mensual");

// =========================================================
// 3. MODO CLARO / OSCURO
// =========================================================
const botonTema = document.getElementById("botonTema");
const raiz = document.documentElement;

function temaActual() {
  if (raiz.dataset.tema) return raiz.dataset.tema;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro";
}

function actualizarBoton() {
  botonTema.setAttribute("aria-label", temaActual() === "oscuro" ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
}

botonTema.addEventListener("click", () => {
  const nuevo = temaActual() === "oscuro" ? "claro" : "oscuro";
  raiz.dataset.tema = nuevo;
  try {
    localStorage.setItem("cc-tema", nuevo);
  } catch {
    /* sin almacenamiento: el tema dura hasta recargar */
  }
  actualizarBoton();
});

actualizarBoton();
