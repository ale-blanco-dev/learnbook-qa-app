const containerSocialRed = document.querySelector('.container-social-red');
const mediaIcons = document.querySelector('.media-icons');
const messageIcon = document.querySelector('.fa-regular.fa-comment-dots');
const xcloseBtnIcon = document.querySelector('.fa-solid.fa-xmark');

containerSocialRed.addEventListener('click', () => {
    if (mediaIcons.style.display === 'block') {
        mediaIcons.classList.add('hidden-out');
        xcloseBtnIcon.style.display = 'none';
        messageIcon.style.display = 'block';

        // Retrasar la actualización de la propiedad display después de completar la animación
        setTimeout(() => {
            mediaIcons.style.display = 'none';
            mediaIcons.classList.remove('hidden-out');
        }, 500);
    } else {
        mediaIcons.style.display = 'block';
        xcloseBtnIcon.style.display = 'block';
        messageIcon.style.display = 'none';
    }
});

console.log("Hola")

var boton = document.getElementById("boton-scroll");
var div = document.getElementById("title-conocemos-beneficios-principal");

boton.addEventListener("click", function () {
    window.scrollTo({
        top: div.offsetTop,
        behavior: "smooth"
    });
});

var botonNo = document.getElementById("boton-scroll-no");

botonNo.addEventListener("click", function () {
    Swal.fire({
        title: 'Lo sentimos',
        text: 'Comprendo que nuestros productos no sean lo que estás buscando en este momento, pero si alguna vez cambias de opinión, estaremos aquí para ti.',
        imageWidth: 400,
        imageHeight: 300,
        color: '#BA7132',
        imageAlt: 'Custom image',
        confirmButtonColor: '#FF7700',
        customClass: {
            title: 'my-title-class',
            content: 'my-content-class',
            text: 'my-content-class',
            confirmButton: 'my-confirm-button-class',
            closeButton: 'my-confirm-button-class',

        }
    })
})

var modalPreguntasFrecuentes = document.getElementById('ButtonQFrecuentes');
var modal = document.getElementById('modal');
var closeButton = document.querySelector('.close-button');

modalPreguntasFrecuentes.addEventListener('click', function () {
    modal.style.display = 'block';
});

closeButton.addEventListener('click', function () {
    modal.style.display = 'none';
});

window.addEventListener('click', function (event) {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
});

const faqs = [
    {
        question: "¿Tienen algún ingrediente agresivo?",
        answer: "No, nuestros productos están a base de aceites vegetales, plantas, vitaminas y frutas."
    },
    {
        question: "¿Se puede usar con otros shampoos de otras marcas?",
        answer: "Puedes usar el shampoo de tu preferencia, pero recomendamos que uses un shampoo sin sal ni parabenos para mejores resultados."
    },
    {
        question: "¿Sus empaques son ecológicos?",
        answer: "Sí, nuestros empaques son de plástico PET, que son amigables con el medio ambiente."
    },
    {
        question: "¿Los productos los pueden usar niños?",
        answer: "Sí, al no ser un producto agresivo, los pueden usar niños mayores de 8 años."
    },
    {
        question: "¿Tienen tienda física?",
        answer: "No, somos una tienda virtual, pero hacemos envíos a nivel nacional."
    },
    {
        question: "¿Cuáles son los medios de pago en la página web?",
        answer: "Tarjetas de crédito, tarjeta débito y PSE."
    },
    {
        question: "¿Tienen servicio contraentrega?",
        answer: "No, por el momento estamos trabajando para poder ofrecerlo, ya que debido a temas de seguridad, no ha sido posible."
    }
];

const faqContainer = document.querySelector('.faq-container');

faqs.forEach(faq => {
    const faqItem = document.createElement('div');
    faqItem.classList.add('faq-item');

    const question = document.createElement('h2');
    question.classList.add('faq-question');
    question.textContent = faq.question;

    const answer = document.createElement('p');
    answer.classList.add('faq-answer');
    answer.textContent = faq.answer;

    faqItem.appendChild(question);
    faqItem.appendChild(answer);
    faqContainer.appendChild(faqItem);
});

// Ocultar el modal al principio
modal.style.display = 'none';