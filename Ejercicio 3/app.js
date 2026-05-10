function añadirProducto() {
    let nombre = prompt("Ingresar el producto"); // definimos las variables y le pedimos al usuario que nos las añada
    let precio = parseFloat(prompt("Ingresar el precio sin descuento"));
    let descripcion = prompt("Ingrese la descripcion");
    let marca = prompt("Ingrese la marca del producto");
    let porcDescuento = parseFloat(prompt("Ingrese el % de descuento"));

    let producto = { // Creamos el objeto y definimos las propieades del objeto con las variables antes definidas
        nombre: nombre,
        precio: precio,
        descripcion: descripcion,
        marca: marca,
        porcDescuento:porcDescuento,


        CalcDescuento: function(){ // Creamos un metodo para calcular el precio final despues de aplicarle el descuento establecido
            let precioFinal = this.precio - (this.precio * this.porcDescuento/100)
            return precioFinal
        }
    }


            // Utilizamos listas para que quede mas ordenado y agradable a la vista. Se muestran los datos que el usuario añadio
    document.getElementById("nuevoProducto").innerHTML = `
  <h3>Datos del Producto</h3>
  <ul class="list-group">
    <li class="list-group-item"><strong>Nombre:</strong> ${producto.nombre}</li>
    <li class="list-group-item"><strong>Descripción:</strong> ${producto.descripcion}</li>
    <li class="list-group-item"><strong>Marca:</strong> ${producto.marca}</li>
    <li class="list-group-item"><strong>Precio original:</strong> $${producto.precio.toFixed(2)}</li>
    <li class="list-group-item"><strong>Descuento:</strong> ${producto.porcDescuento}%</li>
    <li class="list-group-item text-success">
        <strong>Precio con descuento:</strong> $${producto.CalcDescuento().toFixed(2)}
    </li>
  </ul>
`;
}