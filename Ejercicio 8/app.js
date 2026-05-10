let Usuarios = [
    {
        nombreUsuario: "Mateo",
        contraseña: "123",
        fechaCreacion: "10/02/2004"
    },
    {
        nombreUsuario: "Messi",
        contraseña: "321",
        fechaCreacion: "18/12/2022"
    }
];

function login() {

    let user = document.getElementById("usuario").value;
    let pass = document.getElementById("password").value;

    // Buscamos en el array de usuarios si coincide
    let buscarUsuario = Usuarios.find(u =>
        u.nombreUsuario === user && u.contraseña === pass
    );

    if (buscarUsuario) {
        window.location.href = "agenda.html"; // cambia la pagina de login a la de agenda
    } else {
        alert("Usuario o contraseña incorrectos");
    }
}


let Contactos = [
    {
        nomyApe: "Juan Cruz",
        teléfono: "123456789",
        dirección: "Solano Vera 32",
        email: "juanCruz@gmail.com"
    },
    {
        nomyApe: "Maria Lopez",
        teléfono: "987654321",
        dirección: "Avenida Sarmiento 24",
        email: "marialopez@gmail.com"
    }
];

function mostrarContactos() {

    let tabla = document.getElementById("tablaContactos");
    
    tabla.innerHTML = "";

    Contactos.forEach(c => {
        tabla.innerHTML += `
            <tr>
                <td>${c.nomyApe}</td>
                <td>${c.teléfono}</td>
                <td>${c.dirección}</td>
                <td>${c.email}</td>
            </tr>
        `;
    });
}


function agregarContacto() { 

    let nuevo = {
        nomyApe: document.getElementById("nombre").value,
        teléfono: document.getElementById("telefono").value,
        dirección: document.getElementById("direccion").value,
        email: document.getElementById("email").value
    };

    Contactos.push(nuevo);

    mostrarContactos();
}

mostrarContactos();
