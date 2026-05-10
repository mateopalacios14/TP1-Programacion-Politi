function infoCoche() { // Creamos una funcion en donde pondremos todo el codigo necesario.

    let marca = prompt("Ingrese la marca:"); // definimos las variables y le pedimos al usuario que nos las añada
    let modelo = prompt("Ingrese el modelo:");
    let fecha = parseInt(prompt("Ingrese el año:"));
    let color = prompt("Ingrese el color:");
    let estado = prompt("Ingrese el estado:");
    let precio = parseFloat(prompt("Ingrese el precio:"));

    let coche = { // Creamos el objeto y definimos las propieades del objeto con las variables antes definidas
        marca: marca,
        modelo: modelo,
        fecha: fecha,
        color: color,
        estado: estado,
        precio: precio,

        calcEdad: function () { // Creamos el metodo para definir cuantos años tiene el vehiculo 
            let actual = new Date().getFullYear(); // Pedimos el año actual
            return actual - this.fecha; // Al año actual le restamos el año de fabricacion
        }
    };

            // Usando InnerHTML, agregamos al html un codigo que nos muestre las propiedades del objeto
    document.getElementById("datosDelAuto").innerHTML = ` 
        <h3>Datos del Auto</h3>
        <p>Marca: ${coche.marca}</p> 
        <p>Modelo: ${coche.modelo}</p>
        <p>Año: ${coche.fecha}</p>
        <p>Edad: ${coche.calcEdad()} años</p>
        <p>Color: ${coche.color}</p>
        <p>Estado: ${coche.estado}</p>
        <p>Precio: ${coche.precio}</p>
    `;

    // Nos muestra de tal forma que quedaria por ejemplo "Marca: Mercedes Beng"
}