fetch("components/header.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("header").innerHTML = data;

        const currentPage = window.location.pathname.split("/").pop() || "index.html";

        document.querySelectorAll(".main-nav .nav-link").forEach(link => {
            const linkPage = link.getAttribute("href").split("/").pop();
            link.classList.toggle("active", linkPage === currentPage);
        });

        // ENQUIRY MODAL
        const modal = document.getElementById("enquiryModal");

        // Both enquiry buttons
        const enquiryButtons = [
            document.getElementById("openEnquiry"),
            document.getElementById("openEnquiryHome"),
            document.getElementById("openEnquiryAbout")
        ];

        // Open popup from either button
        enquiryButtons.forEach(button => {
            if (button) {
                button.addEventListener("click", function(e) {
                    e.preventDefault();
                    modal.classList.add("show");
                    document.body.style.overflow = "hidden";
                });
            }
        });

        // Close popup
        document.getElementById("closeEnquiry").addEventListener("click", function() {
            modal.classList.remove("show");
            document.body.style.overflow = "";
        });

        // Close on outside click
        modal.addEventListener("click", function(e) {
            if (e.target === modal) {
                modal.classList.remove("show");
                document.body.style.overflow = "";
            }
        });

        // Close on Escape key
        document.addEventListener("keydown", function(e) {
            if (e.key === "Escape") {
                modal.classList.remove("show");
                document.body.style.overflow = "";
            }
        });
    });


fetch("components/footer.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("footer").innerHTML = data;
    });


// Student Photos

document.addEventListener("DOMContentLoaded", function () {

    const photos = document.querySelectorAll(".student-hero-photo");

    if (photos.length <= 1) return;

    let currentIndex = 0;

    setInterval(() => {

        photos[currentIndex].classList.remove("active");

        currentIndex = (currentIndex + 1) % photos.length;

        photos[currentIndex].classList.add("active");

    }, 3000);

});

// Program photos

document.addEventListener("DOMContentLoaded", function () {

    const programmePhotos = document.querySelectorAll(
        ".programmes-hero-gallery .hero-photo"
    );

    if (programmePhotos.length <= 1) return;

    let currentIndex = 0;

    setInterval(function () {

        programmePhotos[currentIndex].classList.remove("active");

        currentIndex = (currentIndex + 1) % programmePhotos.length;

        programmePhotos[currentIndex].classList.add("active");

    }, 3000);

});

// About Slideshow

document.addEventListener("DOMContentLoaded", function () {

    const heroPhotos = document.querySelectorAll(".about-hero-photo");

    if (heroPhotos.length > 1) {

        let currentIndex = 0;

        setInterval(function () {

            // Current image hide
            heroPhotos[currentIndex].classList.remove("active");

            // Move to next image
            currentIndex = (currentIndex + 1) % heroPhotos.length;

            // Next image show
            heroPhotos[currentIndex].classList.add("active");

        }, 3000);

    }

});


// About Page international SKUC images
document.addEventListener("DOMContentLoaded", function () {
    const slides = document.querySelectorAll(".international-slide");

    if (slides.length < 2) return;

    let currentIndex = 0;

    slides.forEach((slide, index) => {
        slide.classList.toggle("active", index === 0);
    });

    setInterval(() => {
        slides[currentIndex].classList.remove("active");

        currentIndex = (currentIndex + 1) % slides.length;

        slides[currentIndex].classList.add("active");
    }, 4000);
});