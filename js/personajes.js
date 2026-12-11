//buscamos nuestro contenedor vacio
const contenedor = document.getElementById("contenedor_personajes");
const buscador = document.getElementById("buscador");

//Guardamos la lista completa("Nuestra biblioteca")
let todosLosPersonajes = [];

//Paso 1: pedir los datos
async function obtenerPersonajes() {
    try {
        const respuesta = await fetch("api/personajes.json");

        if (!respuesta.ok) {
            throw new Error("No se encontro el archivo JSON");
        }

        todosLosPersonajes = await respuesta.json();
        mostrarPersonajes(todosLosPersonajes);
    } catch (error) {
        console.error("Ocurrio un problema", error);
        contenedor.innerHTML = "<p>No se pudieron cargar los personajes</p>";
    }
}

//paso 2 pintar cualquier lista que pasemos

function mostrarPersonajes(lista) {
    if (lista.length === 0) {
        contenedor.innerHTML = "<p>No se encontraron personajes.</p>";
        return;
    }

    contenedor.innerHTML = lista
        .map(
            personaje =>
                `     
         <article class="tarjeta">
         <img src="${personaje.img}" alt="${personaje.nombre}">
         <h3>${personaje.nombre}</h3>
         <p><strong>Escuadron: </strong> ${personaje.escuadron}</p>
         <p><strong>Magia: </strong>${personaje.magia}</p>
         <p><strong>Grimorio: </strong>${personaje.grimorio}</p>
         <p><strong>Descripcion: </strong>${personaje.descripcion}</p>
         </article>
         `,
        )
        .join("");
}

//Paso 3: filtrar cuando escribimos
buscador.addEventListener("input", () => {
    const texto = buscador.value.toLowerCase().trim();

    const filtrados = todosLosPersonajes.filter(personaje => personaje.nombre.toLowerCase().includes(texto));
    mostrarPersonajes(filtrados);
});
obtenerPersonajes();
