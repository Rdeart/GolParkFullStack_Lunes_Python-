import { turnos } from "./datos.js";

const lista = document.getElementById("lista-turnos");
const contador = document.getElementById("contador");
let misTurnos = 0;

function mostrarTurnos() {
    lista.innerHTML = turnos.map((turno) => `
        <article class="tarjeta">
            <h3>${turno.cancha}</h3>
            <p>Hora: ${turno.hora}</p>
            <p>Precio: $${turno.precio.toLocaleString("es-CO")}</p>
            <p>Estado: ${turno.disponible ? "Libre" : "Ocupado"}</p>
            <button class="btn-reservar" data-id="${turno.id}" ${turno.disponible ? "" : "disabled"}>
                ${turno.disponible ? "Reservar" : "Ocupado"}
            </button>
        </article>
    `).join("");

    contador.textContent = misTurnos;

    document.querySelectorAll(".btn-reservar").forEach((boton) => {
        boton.addEventListener("click", () => reservar(Number(boton.dataset.id)));
    });
}

function reservar(id) {
    const turnoSeleccionado = turnos.find((item) => item.id === id);
    if (!turnoSeleccionado || !turnoSeleccionado.disponible) return;

    turnoSeleccionado.disponible = false;
    misTurnos += 1;
    mostrarTurnos();
}

mostrarTurnos();