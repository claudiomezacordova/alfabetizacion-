// Simple mensaje en consola para verificar que JS funciona
console.log("Sistema de alfabetización digital cargado correctamente");

// Puedes agregar más funciones si quieres animaciones o herramientas interactivas
// Animación de escritura automática en el header
const titulo = document.querySelector("header h1");
const textoOriginal = titulo.textContent;
titulo.textContent = "";
let i = 0;

function escribir() {
    if (i < textoOriginal.length) {
        titulo.textContent += textoOriginal.charAt(i);
        i++;
        setTimeout(escribir, 80);
    }
}

window.onload = escribir;
// Efecto de brillo en el menú
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("mouseover", () => {
        link.style.textShadow = "0 0 10px #00eaff";
    });

    link.addEventListener("mouseout", () => {
        link.style.textShadow = "none";
    });
});
// Crear botón de modo oscuro/claro
const boton = document.createElement("button");
boton.textContent = "🌙 Tema";
boton.style.position = "fixed";
boton.style.bottom = "20px";
boton.style.right = "20px";
boton.style.padding = "10px 20px";
boton.style.background = "#222";
boton.style.color = "white";
boton.style.border = "none";
boton.style.borderRadius = "8px";
boton.style.cursor = "pointer";

document.body.appendChild(boton);

let modoOscuro = true;

boton.addEventListener("click", () => {
    modoOscuro = !modoOscuro;

    if (modoOscuro) {
        document.body.style.background = "#0a0f24";
        document.body.style.color = "#d6e1ff";
        boton.textContent = "🌙 Tema";
    } else {
        document.body.style.background = "#f2f2f2";
        document.body.style.color = "#222";
        boton.textContent = "☀️ Tema";

        // Ajuste opcional para contenido oscuro
        document.querySelectorAll(".contenido").forEach(caja => {
            caja.style.background = "#fff";
            caja.style.color = "#222";
        });
    }
});
// Animación de aparición al hacer scroll
const elementos = document.querySelectorAll("h2, h3, p, li");

function mostrarScroll() {
    elementos.forEach(el => {
        const pos = el.getBoundingClientRect().top;
        if (pos < window.innerHeight - 100) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }
    });
}

window.addEventListener("scroll", mostrarScroll);
window.addEventListener("load", () => {
    elementos.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "0.6s ease-out";
    });
    mostrarScroll();
});
