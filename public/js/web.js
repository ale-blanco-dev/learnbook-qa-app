const containerSocialRed = document.querySelector('.container-social-red');
const mediaIcons = document.querySelector('.media-icons');
const messageIcon = document.querySelector('.fa-regular.fa-comment-dots');
const xcloseBtnIcon = document.querySelector('.fa-solid.fa-xmark');

var infoDivFirst = document.querySelector('.info-div.first');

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

document.addEventListener('DOMContentLoaded', function () {
    const imageInput = document.getElementById('imageInput');
    const imagePreview = document.getElementById('imagePreview');

    imageInput.addEventListener('change', handleImageUpload);

    function handleImageUpload() {
        const file = imageInput.files[0];

        if (file) {
            const reader = new FileReader();

            reader.onload = function (e) {
                const imageUrl = e.target.result;
                imagePreview.innerHTML = `<img src="${imageUrl}" alt="Imagen subida">`;
            };

            reader.readAsDataURL(file);
        } else {
            imagePreview.innerHTML = '';
        }
    }
});

document.addEventListener('DOMContentLoaded', function () {
    const inputTexto = document.getElementById('inputTexto');
    const botonEnviar = document.getElementById('botonEnviar');
    const outputCodeInput = document.getElementById('outputContainer');

    function logInput(texto) {
        const timestamp = new Date().toLocaleTimeString();
        const logMessage = `${timestamp} - Texto ingresado: "${texto}"\n`;

        if (outputCodeInput) {
            outputCodeInput.innerHTML = '';
            outputCodeInput.textContent += logMessage;
        }
    }

    function handleSubmit() {
        const valorInput = inputTexto.value.trim();
        if (valorInput !== '') {
            logInput(valorInput);
            inputTexto.value = '';
        }
    }

    botonEnviar.addEventListener('click', handleSubmit);
});

document.addEventListener('DOMContentLoaded', function () {
    const button1 = document.getElementById('button1');
    const button2 = document.getElementById('button2');
    const outputCodeClicks = document.getElementById('output-code-clicks');

    function logEvent(eventType, buttonText) {
        const timestamp = new Date().toLocaleTimeString();
        const logMessage = `${timestamp} - ${eventType} en "${buttonText}"\n`;

        if (outputCodeClicks) {
            outputCodeClicks.innerHTML = '';
            outputCodeClicks.textContent += logMessage;
        }
    }

    function handleClick(event) {
        logEvent('Clic', event.target.textContent);
    }

    function handleDoubleClick(event) {
        logEvent('Doble Clic', event.target.textContent);
    }

    button1.addEventListener('click', handleClick);
    button1.addEventListener('dblclick', handleDoubleClick);

    button2.addEventListener('click', handleClick);
    button2.addEventListener('dblclick', handleDoubleClick);
});
document.addEventListener('DOMContentLoaded', function () {
    const fileInput = document.getElementById('fileInput');
    const botonEnviar2 = document.getElementById('botonEnviar2');
    const outputContainer2 = document.getElementById('outputContainer2');

    function handleFileUpload() {
        const fileName = fileInput.files[0].name;
        const timestamp = new Date().toLocaleTimeString();
        const logMessage = `${timestamp} - Archivo: "${fileName}"\n`;

        if (outputContainer2) {
            outputContainer2.innerHTML = '';
            outputContainer2.textContent += logMessage;
        }
    }

    function handleButtonClick() {
        // Realiza acciones adicionales si es necesario antes de enviar
        // Aquí puedes realizar otras acciones antes o después de manejar el archivo
        handleFileUpload();
    }

    botonEnviar2.addEventListener('click', handleButtonClick);
});