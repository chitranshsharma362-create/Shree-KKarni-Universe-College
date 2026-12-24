document.addEventListener("DOMContentLoaded", () => {
    const slides = document.querySelectorAll("#home .hero-right-slide");

    if (slides.length <= 1) return;

    let currentIndex = 0;
    let slideInterval;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === index);
        });
    }

    function startSlider() {
        clearInterval(slideInterval);

        showSlide(currentIndex);

        if (reducedMotion.matches) return;

        slideInterval = setInterval(() => {
            currentIndex = (currentIndex + 1) % slides.length;
            showSlide(currentIndex);
        }, 3500);
    }

    reducedMotion.addEventListener("change", startSlider);

    startSlider();
});