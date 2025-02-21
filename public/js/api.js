document.addEventListener("DOMContentLoaded", function () {
    function obtenerAcceptanceToken() {
        return fetch('/env.json') // Asegúrate de que la ruta sea correcta
        .then(response => {
            console.log('Respuesta del archivo de configuración:', response);
            return response.json();
        })
        .then(data => {
            console.log('Datos del archivo de configuración:', data);
            return data.secret_key;
        })
        .catch(error => {
            console.error('Error al cargar el archivo de configuración:', error);
            throw error;
        });
    }

    obtenerAcceptanceToken().then(configToken => {
        fetch('http://localhost:5600/get_token', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'token_auth': configToken
            },
            body: JSON.stringify({
                "nombre": "hello",
                "apellido": "blanco"
            })
        })
            .then(response => response.json())
            .then(data => {
                const acceptanceToken = data.acceptanceToken;
                console.log('Acceptance Token:', acceptanceToken);
                // Puedes usar el acceptanceToken como sea necesario
            })
            .catch(error => {
                console.error('Error al obtener acceptanceToken:', error);
            });
    });
});
var formulario = document.getElementById("miFormulario");

formulario.addEventListener("submit", function (event) {
    event.preventDefault();
    obtenerAcceptanceToken().then(function (acceptanceToken) {
        var formData = new FormData(formulario);
        formData.append("acceptanceToken", acceptanceToken);

        fetch(formulario.action, {
            method: formulario.method,
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/x-www-form-urlencoded",
                "acceptanceTokenHeader": acceptanceToken
            },
            body: new URLSearchParams(formData).toString()
        }).then(response => {
            if (response.ok) {
                // Si la respuesta es exitosa, muestra el mensaje y recarga la página
                Swal.fire({
                    icon: 'success',
                    title: 'Creación Usuario Exitoso',
                    text: 'Usuario creado exitosamente!',
                }).then(() => {
                    window.location.reload();
                });
            } else {
                // Si hay un problema con la respuesta, maneja el error aquí
                console.error('Error en la respuesta del servidor:', response.statusText);
            }
        }).catch(error => {
            // Si hay un error en la solicitud, maneja el error aquí
            console.error('Error en la solicitud:', error);
        });
    });
});
var h4_text_postman = document.querySelector(".test-postman-h4");
h4_text_postman.addEventListener('click', function () {
    var info_div_postman = document.querySelector(".info-div.postman");
    var icon_caret = document.querySelector(".fa-solid.fa-caret-left");
    if (info_div_postman) {
        info_div_postman.classList.toggle('closed');
        if (icon_caret) {
            //icon_caret.classList.replace('fa-rotate-270', 'fa-rotate-90');
            if (icon_caret) {
                if (icon_caret.classList.contains('fa-rotate-270')) {
                    console.log('270');
                    icon_caret.classList.replace('fa-rotate-270', 'fa-rotate-90');
                } else {
                    console.log('90');
                    icon_caret.classList.replace('fa-rotate-90', 'fa-rotate-270');
                }
            }
        }
    }
});
var h4_text_restassured = document.querySelector(".test-rest-assured-h4");
h4_text_restassured.addEventListener('click', function () {
    var info_div_restassured = document.querySelector(".info-div.rest-assured");
    var icon_caret_restassured = document.querySelector(".fa-solid.c.fa-caret-left");
    if (info_div_restassured) {
        info_div_restassured.classList.toggle('closed');
        if (icon_caret_restassured) {
            //icon_caret_restassured.classList.replace('fa-rotate-270', 'fa-rotate-90');
            if (icon_caret_restassured) {
                if (icon_caret_restassured.classList.contains('fa-rotate-270')) {
                    console.log('1-270');
                    icon_caret_restassured.classList.replace('fa-rotate-270', 'fa-rotate-90');
                } else {
                    console.log('1-90');
                    icon_caret_restassured.classList.replace('fa-rotate-90', 'fa-rotate-270');
                }
            }
        }
    }
})
const params = new URLSearchParams(window.location.search);
const mensaje = params.get("mensaje");
const esSolicitudPOST = window.performance.getEntriesByType("navigation")[0].type === "navigate";
if (mensaje === "creacion-exitosa" && esSolicitudPOST) {
    Swal.fire({
        icon: 'success',
        title: 'Creación Usuario Exitoso',
        text: 'Usuario creado exitosamente!',
    });
}