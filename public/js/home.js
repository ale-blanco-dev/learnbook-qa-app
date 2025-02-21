const containerSocialRed = document.querySelector(".container-social-red");
const mediaIcons = document.querySelector(".media-icons");
const messageIcon = document.querySelector(".fa-regular.fa-comment-dots");
const xcloseBtnIcon = document.querySelector(".fa-solid.fa-xmark");

var animationContainer = document.getElementById("animation-container");
var typedText = document.getElementById("typed-text");
var exploreButton = document.getElementById("explore-button");

var typed = new Typed("#typed-text", {
  strings: [
    '¡Impulsa la calidad de tu <span class="beauty-text"> software!</span>',
  ],
  smartBackspace: true,
  typeSpeed: 10,
  showCursor: false,
  onComplete: function (self) {
    exploreButton.style.display = "block";
  },
});

exploreButton.addEventListener("click", function () {
  animationContainer.style.display = "none";
});

const speechBubble = document.getElementById("speech-bubble");
const speechBubbleStore = document.getElementById("speechbubble-store");
const speechBubbleGirl = document.getElementById("speech-bubble-girl");
const image1 = document.querySelectorAll("#img1");
const imagenoneId = document.getElementById("img1");

for (let i = 0; i < image1.length; i++) {
  const image = image1[i];

  image.addEventListener("mouseover", () => {
    image.classList.add("animate");
  });

  image.addEventListener("mouseout", () => {
    image.classList.remove("animate");
  });
}

imagenoneId.addEventListener("mouseover", () => {
  speechBubble.style.display = "block";
  speechBubble.innerHTML = "¡Haz clic para descubrir más sobre mi perfil!";
});

imagenoneId.addEventListener("mouseout", () => {
  speechBubble.style.display = "none";
});

document.getElementById('menuToggleBtn').addEventListener('click', function () {
  var titulosHeaders = document.querySelectorAll('#nav-doit #Titulos-headers');

  for (var i = 0; i < titulosHeaders.length; i++) {
      var displayValue = titulosHeaders[i].style.display;
      titulosHeaders[i].style.display = (displayValue === 'none' || displayValue === '') ? 'block' : 'none';
  }
  var header = document.querySelector('header');
  header.style.height = (header.style.height === '60px' || header.style.height === '') ? '370px' : '60px';
  var homeContainer = document.querySelector('.home-container');
  homeContainer.style.marginTop = (homeContainer.style.marginTop === '20px' || homeContainer.style.marginTop === '') ? '350px' : '20px';

});