function infoEmpleado() { 
    let nombre = prompt("Ingresar Nombre"); // definimos las variables y le pedimos al usuario que nos las añada
    let apellido = prompt("Ingresar Apellido");
    let dni = parseInt(prompt("Ingresar DNI (Sin puntos)"));
    let direccion = prompt("Ingresar la direccion");
    let salarioMensual; // parseFloat(prompt("Ingresar el salario"));
    // La linea anterior la usamos para el ejercicio 4
    // Para el 5 ya no es necesaria

    let horas = parseInt(prompt("Ingresa las horas de trabajo"));
    let pagoxHora = parseFloat(prompt("Ingresar el pago por hora"));

    let empleado = { // Creamos el objeto y definimos las propieades del objeto con las variables antes definidas
        nombre: nombre,
        apellido: apellido,
        dni: dni,
        direccion: direccion,
        salarioMensual: salarioMensual,
        horas: horas,
        pagoxHora: pagoxHora,


         SalarioxMes: function() { // Creamos un metodo que calculo el salario total en base a las horas trabajadas
            return this.horas * this.pagoxHora;
         }
    }

    empleados.push(empleado); // Agrega un nuevo elemento al array (En este caso un nuevo objeto empleado)

    let cont = "";

    empleados.forEach(function(emp){ // Usamos forEach para recorrer el array mostrando los datos
        cont += `
    <ul class="list-group mt-3">
        <li class="list-group-item"><strong>Nombre:</strong> ${emp.nombre}</li>
        <li class="list-group-item"><strong>Apellido:</strong> ${emp.apellido}</li>
        <li class="list-group-item"><strong>DNI:</strong> ${emp.dni}</li>
        <li class="list-group-item"><strong>Dirección:</strong> ${emp.direccion}</li>
        <li class="list-group-item text-success">
            <strong>Salario:</strong> $${emp.SalarioxMes().toFixed(2)}
        </li>
    </ul>
`;
    })


    document.getElementById("nuevoEmpleado").innerHTML = cont; // Ya no es necesario poner todo el comando html abajo porque ya lo pusimos arriba usando la variable "cont"
}



let empleados = []; // Se crea el array que usaremos para añadir mas de un empleado