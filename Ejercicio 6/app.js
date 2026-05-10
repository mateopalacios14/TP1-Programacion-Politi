function infoLibro() {

    let nombre = prompt("Ingresar el nombre del libro"); // definimos las variables y le pedimos al usuario que nos las añada
    let autor = prompt("Ingresar el autor");
    let genero = prompt("Ingresar el genero");
    let fecha = parseInt(prompt("Ingresar el año de publicacion del libro"));


    let libro = { // Creamos el objeto y definimos las propieades del objeto con las variables antes definidas
        nombre: nombre,
        autor: autor,
        genero: genero,
        fecha: fecha,

        
    }

    librosTotales.push(libro); // Agrega un nuevo elemento al array

    let cont = "";

    librosTotales.forEach(function(lib) { // Usamos forEach para recorrer el array mostrando los datos
    cont += `
        <ul class="list-group mt-3">
            <li class="list-group-item"><strong>Título:</strong> ${lib.nombre}</li>
            <li class="list-group-item"><strong>Autor:</strong> ${lib.autor}</li>
            <li class="list-group-item"><strong>Género:</strong> ${lib.genero}</li>
            <li class="list-group-item"><strong>Año de publicacion:</strong> ${lib.fecha}</li>
        </ul>
    `;
});

    document.getElementById("listaLibros").innerHTML = cont;

}
let librosTotales = []; // Se crea el array que usaremos