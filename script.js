document.addEventListener('DOMContentLoaded', () => {
    let slideIndex = 0;
    const slides = document.getElementsByClassName("mySlides");
    const dots = document.getElementsByClassName("dot");

    // Inicia a transição automática dos slides
    showSlides();

    // Funções para controle manual dos slides
    window.plusSlides = function(n) {
        showManualSlides(slideIndex += n);
    };

    window.currentSlide = function(n) {
        showManualSlides(slideIndex = n - 1);
    };

    // Função para exibição automática
    function showSlides() {
        // Esconde todos os slides e remove a classe "active" dos dots
        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }
        for (let i = 0; i < dots.length; i++) {
            dots[i].className = dots[i].className.replace(" active", "");
        }

        // Move para o próximo slide
        slideIndex++;
        if (slideIndex > slides.length) {
            slideIndex = 1;
        }

        // Exibe o slide atual e adiciona a classe "active" no dot correspondente
        slides[slideIndex - 1].style.display = "block";
        dots[slideIndex - 1].className += " active";

        // Chama a função novamente após 5 segundos
        setTimeout(showSlides, 5000); 
    }

    // Função para exibição manual (botões e dots)
    function showManualSlides(n) {
        let i;
        if (n > slides.length) {
            slideIndex = 1;
        }    
        if (n < 1) {
            slideIndex = slides.length;
        }
        for (i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";  
        }
        for (i = 0; i < dots.length; i++) {
            dots[i].className = dots[i].className.replace(" active", "");
        }
        slides[slideIndex - 1].style.display = "block";  
        dots[slideIndex - 1].className += " active";
    }
});