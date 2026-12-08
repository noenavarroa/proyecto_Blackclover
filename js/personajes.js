async function obtenerPersonajes() {
    //buscamos el archivo Json
    const respuesta = await fetch("api/personajes.json");

    //la convertimos la respuesta en un array(arreglo/lista)
    const personajes = await respuesta.json();

    //buscamos nuestro contenedor vacio
    const contenedor = document.getElementById("contenedor_personajes");

    //recorremos por cada personaje
    personajes.forEach(personaje => {
        console.log("Mostrando a:", personaje.nombre);
    });
}

obtenerPersonajes();
