const toggleBtn = document.getElementById("toggleMode");

/* =========================
   MODO CLARO / OSCURO
========================= */

toggleBtn.addEventListener("click", () => {

    document.body.classList.toggle("modo-claro");

});


/* =========================
   WHATSAPP
========================= */

function openWhatsApp(){

    const phone = "573167470168";

    const message =
    "Hola, me gustaría más información sobre las pelotas NovaFlex";

    window.open(
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
    '_blank'
    );

}


/* =========================
   REDES SOCIALES
========================= */

function openFacebook(){

    window.open(
    'https://web.facebook.com/profile.php?id=61578534466921',
    '_blank'
    );

}

function openInstagram(){

    window.open(
    'https://www.instagram.com/novaflex2026/',
    '_blank'
    );

}

function openTikTok(){

    window.open(
    'https://www.tiktok.com/@novaflex626',
    '_blank'
    );

}


/* =========================
   CALCULADORA
========================= */

function calcularPelotas(){

    let largo = parseFloat(document.getElementById("largo").value);

    let ancho = parseFloat(document.getElementById("ancho").value);

    let altoCm = parseFloat(document.getElementById("alto").value);

    // convertir cm a metros
    let alto = altoCm / 100;

    // volumen piscina
    let volumenPiscina = largo * ancho * alto;

    // volumen de una pelota de 8cm
    let radio = 0.04;

    let volumenPelota = (4/3) * Math.PI * Math.pow(radio,3);

    // ajuste por espacios vacíos entre pelotas
    let eficiencia = 0.64;

    let cantidad = volumenPiscina / volumenPelota * eficiencia;

    document.getElementById("resultado").innerHTML =
    "Necesitas aproximadamente " + Math.round(cantidad) + " pelotas";

}





/* =========================
   GALERÍA SLIDER INFINITO
========================= */

const sliderTrack =
document.getElementById("sliderTrack");

const originalSlides =
document.querySelectorAll("#sliderTrack img");

/* CLONAR PRIMERA IMAGEN */

const firstClone =
originalSlides[0].cloneNode(true);

sliderTrack.appendChild(firstClone);

let currentSlide = 0;

function moveSlide(direction){

    const allSlides =
    document.querySelectorAll("#sliderTrack img");

    const slideWidth =
    allSlides[0].offsetWidth + 20;

    currentSlide += direction;

    sliderTrack.style.transition =
    "transform 0.5s ease-in-out";

    sliderTrack.style.transform =
    `translateX(-${currentSlide * slideWidth}px)`;


    /* CUANDO LLEGA AL FINAL */

    if(currentSlide === allSlides.length - 1){

        setTimeout(() => {

            sliderTrack.style.transition = "none";

            currentSlide = 0;

            sliderTrack.style.transform =
            `translateX(0px)`;

        }, 500);

    }


    /* RETROCESO INFINITO */

    if(currentSlide < 0){

        currentSlide =
        originalSlides.length - 1;

        sliderTrack.style.transition =
        "none";

        sliderTrack.style.transform =
        `translateX(-${currentSlide * slideWidth}px)`;

    }

}