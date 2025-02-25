document.addEventListener("DOMContentLoaded", function () {
    document.getElementById('menuToggleBtn').addEventListener('click', function () {
        var titulosHeaders = document.querySelectorAll('#nav-doit #Titulos-headers');

        for (var i = 0; i < titulosHeaders.length; i++) {
            var displayValue = titulosHeaders[i].style.display;
            titulosHeaders[i].style.display = (displayValue === 'none' || displayValue === '') ? 'block' : 'none';
        }
        var header = document.querySelector('header');
        header.style.height = (header.style.height === '60px' || header.style.height === '') ? '370px' : '60px';
        var infoDivFirst = document.querySelector('.info-div.first');
        infoDivFirst.classList.toggle('active');
    });

    var formulario = document.getElementById("miFormulario");

    if (formulario) {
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
                        Swal.fire({
                            icon: 'success',
                            title: 'Creación Usuario Exitoso',
                            text: 'Usuario creado exitosamente!',
                        }).then(() => {
                            window.location.reload();
                        });
                    } else {
                        console.error('Error en la respuesta del servidor:', response.statusText);
                    }
                }).catch(error => {
                    console.error('Error en la solicitud:', error);
                });
            });
        });
    }

    document.querySelectorAll('.test-h4').forEach(title => {
        title.addEventListener('click', function () {
            var infoDiv = this.closest('.info-div');
            var iconCaret = this.querySelector(".fa-solid.fa-caret-left");
            if (infoDiv) {
                infoDiv.classList.toggle('closed');
                if (iconCaret) {
                    iconCaret.classList.toggle('fa-rotate-270');
                    iconCaret.classList.toggle('fa-rotate-90');
                }
            }
        });
    });
    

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
});