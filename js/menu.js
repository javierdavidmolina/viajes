const boton = document.querySelector(".menu-boton");
const lista = document.querySelector(".nav_lista");

boton.addEventListener("click", () => {
    lista.classList.toggle("abierto");
    boton.setAttribute(
        "aria-expanded",
        lista.classList.contains("abierto").toString()
    );
});
