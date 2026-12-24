document.addEventListener("DOMContentLoaded", function () {
    const photos = document.querySelectorAll(".about-hero-photo");

    if (photos.length < 2) return;

    let currentIndex = 0;

    photos.forEach((photo, index) => {
        photo.classList.toggle("active", index === 0);
    });

    setInterval(() => {
        photos[currentIndex].classList.remove("active");

        currentIndex = (currentIndex + 1) % photos.length;

        photos[currentIndex].classList.add("active");
    }, 4000);
});