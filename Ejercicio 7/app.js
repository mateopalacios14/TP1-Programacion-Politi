let Japon = [ // Creamos el array y ponemos los datos de las ciudades.
    {
        nombre: "Tokyo",
        poblacion: "37 millones",
        area: "2194 km²",
        region: "Kanto",
        altitud: "40 m",
        clima: "Templado húmedo",
        imagen: "https://i0.wp.com/www.touristjapan.com/wp-content/uploads/2025/02/map-of-tokyo-japan-travel-scaled.jpg?fit=2560%2C1707&ssl=1",
    },
    {
        nombre: "Kyoto",
        poblacion: "1.5 millones",
        area: "827 km²",
        region: "Kansai",
        altitud: "60 m",
        clima: "Templado",
        imagen: "https://photos.smugmug.com/Kyoto/Honeymoon-in-Kyoto/i-LdmsJPZ/0/26b66d84/L/shutterstock_626644001-L.jpg",
    },
    {
        nombre: "Fukuoka",
        poblacion: "1.6 millones",
        area: "343 km²",
        region: "Kyushu",
        altitud: "10 m",
        clima: "Subtropical húmedo",
        imagen: "https://www.nippon.com/es/ncommon/contents/japan-topics/208046/208046.jpg",
    },
    {
        nombre: "Osaka",
        poblacion: "19 millones",
        area: "223 km²",
        region: "Kansai",
        altitud: "50 m",
        clima: "Húmedo",
        imagen: "https://res.klook.com/image/upload/fl_lossy.progressive,q_60/v1755071491/destination/rln18ze4qicniwhvxwu5.jpg",
    },
    {
        nombre: "Sapporo",
        poblacion: "2 millones",
        area: "1121 km²",
        region: "Hokkaido",
        altitud: "30 m",
        clima: "Frío",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQh6Cxc02vhhWeTO6uJe3yDiFKdJar-DGJzwg&s",
    },
    {
        nombre: "Hiroshima",
        poblacion: "1.2 millones",
        area: "905 km²",
        region: "Chugoku",
        altitud: "20 m",
        clima: "Templado",
        imagen: "https://asset.japan.travel/image/upload/v1645000949/hiroshima/Hiroshima2202_main.jpg",
    }
];

function MostrarCiudades() { // Codigo para que nos muestre las ciudades del array
    let cont = "";

    Japon.forEach(function(ciudad) { // recorremos el array usando forEach
        cont += `
    <div class="col-md-4 mb-4">
        <div class="card shadow">

            <img src="${ciudad.imagen}" class="card-img-top" style="height:200px; object-fit:cover;">

            <div class="card-body">

                <h5 class="card-title text-center fw-bold">${ciudad.nombre}</h5>

                <p class="card-text"><strong>Población:</strong> ${ciudad.poblacion}</p>
                <p class="card-text"><strong>Área:</strong> ${ciudad.area}</p>
                <p class="card-text"><strong>Región:</strong> ${ciudad.region}</p>
                <p class="card-text"><strong>Altitud:</strong> ${ciudad.altitud}</p>
                <p class="card-text"><strong>Clima:</strong> ${ciudad.clima}</p>

            </div>
        </div>
    </div>
`;
    });

        // Nos muestra las ciudades en fila 
    document.getElementById("ciudades").innerHTML = `
    <div class="row">
        ${cont}
    </div>
`;
}