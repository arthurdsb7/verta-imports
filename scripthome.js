let index = 0;
const imagens = document.querySelectorAll(".carousel img");
const indicadores = document.querySelectorAll(".indicator");

function showSlide(i) {
    imagens.forEach(img => img.classList.remove("active"));
    indicadores.forEach(ind => ind.classList.remove("active"));

    imagens[i].classList.add("active");
    indicadores[i].classList.add("active");
}

indicadores.forEach(ind => {
    ind.addEventListener("click", () => {
        index = parseInt(ind.dataset.slide);
        showSlide(index);
    });
});

// Troca automática a cada 4 segundos
setInterval(() => {
    index = (index + 1) % imagens.length;
    showSlide(index);
}, 4000);
