document.addEventListener("DOMContentLoaded", function () {

    const bgSlides = document.querySelectorAll(".hero-bg-slide");
    const rightSlides = document.querySelectorAll(".hero-right-slide");

    let bgIndex = 0;
    let rightIndex = 0;

    function changeSlides(slides, currentIndex) {

        if (slides.length <= 1) return currentIndex;

        slides[currentIndex].classList.remove("active");

        currentIndex = (currentIndex + 1) % slides.length;

        slides[currentIndex].classList.add("active");

        return currentIndex;
    }

    if (bgSlides.length > 1) {
        setInterval(function () {
            bgIndex = changeSlides(bgSlides, bgIndex);
        }, 4500);
    }

    if (rightSlides.length > 1) {
        setInterval(function () {
            rightIndex = changeSlides(rightSlides, rightIndex);
        }, 4500);
    }

});

// ABOUT IMAGE SLIDER

const aboutSlides = document.querySelectorAll(".about-slide");
const aboutDots = document.querySelectorAll(".about-dot");
const aboutNext = document.querySelector(".about-next");
const aboutPrev = document.querySelector(".about-prev");

if (aboutSlides.length > 0) {

    let aboutIndex = 0;
    let aboutTimer;

    function showAboutSlide(index) {

        aboutSlides.forEach(slide => slide.classList.remove("active"));
        aboutDots.forEach(dot => dot.classList.remove("active"));

        aboutIndex = (index + aboutSlides.length) % aboutSlides.length;

        aboutSlides[aboutIndex].classList.add("active");

        if (aboutDots[aboutIndex]) {
            aboutDots[aboutIndex].classList.add("active");
        }
    }

    function nextAboutSlide() {
        showAboutSlide(aboutIndex + 1);
    }

    function startAboutSlider() {
        clearInterval(aboutTimer);
        aboutTimer = setInterval(nextAboutSlide, 3000);
    }

    aboutNext.addEventListener("click", () => {
        nextAboutSlide();
        startAboutSlider();
    });

    aboutPrev.addEventListener("click", () => {
        showAboutSlide(aboutIndex - 1);
        startAboutSlider();
    });

    aboutDots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            showAboutSlide(index);
            startAboutSlider();
        });
    });

    startAboutSlider();
}

document.addEventListener("DOMContentLoaded", function () {

    const futureGrid = document.querySelector(".future-grid");
    const futureCards = document.querySelectorAll(".future-card");
    const nextBtn = document.querySelector(".future-next");
    const prevBtn = document.querySelector(".future-prev");
    const dotsContainer = document.querySelector(".future-dots");

    if (!futureGrid || !futureCards.length || !nextBtn || !prevBtn) {
        console.log("Future slider elements not found!");
        return;
    }

    let futureIndex = 0;

    function getVisibleCards() {
        if (window.innerWidth <= 600) return 1;
        if (window.innerWidth <= 992) return 2;
        return 3;
    }

    function getMaxIndex() {
        return Math.max(0, futureCards.length - getVisibleCards());
    }

    function createDots() {
        if (!dotsContainer) return;

        dotsContainer.innerHTML = "";

        for (let i = 0; i <= getMaxIndex(); i++) {
            const dot = document.createElement("span");
            dot.classList.add("future-dot");

            dot.addEventListener("click", function () {
                futureIndex = i;
                updateSlider();
            });

            dotsContainer.appendChild(dot);
        }
    }

    function updateSlider() {
        const cardWidth = futureCards[0].getBoundingClientRect().width;
        const gap = parseFloat(getComputedStyle(futureGrid).gap) || 0;

        futureIndex = Math.min(futureIndex, getMaxIndex());

        futureGrid.style.transform =
            `translateX(-${futureIndex * (cardWidth + gap)}px)`;

        document.querySelectorAll(".future-dot").forEach((dot, i) => {
            dot.classList.toggle("active", i === futureIndex);
        });
    }

    nextBtn.addEventListener("click", function () {
        if (futureIndex < getMaxIndex()) {
            futureIndex++;
            updateSlider();
        }
    });

    prevBtn.addEventListener("click", function () {
        if (futureIndex > 0) {
            futureIndex--;
            updateSlider();
        }
    });

    createDots();
    updateSlider();

    window.addEventListener("resize", function () {
        futureIndex = 0;
        createDots();
        updateSlider();
    });

});

const leaderMessages = {

    anoop: {
        name: "Sh. Anoop Shekhawat",
        designation: "Founder Chairman",
        message: `

            <p>
                Our aim is to teach students to LEARN, not just STUDY.
                Hence, we strive to travel beyond the boundaries of
                mere books. We have realized that the future is
                abstract and unknown but the youth in our hands are
                real and can be molded.
            </p>

            <p>
                Dear students, You are the nation-builders. You are
                the movers of technology. You are the agents of change.
                It is our fervent hope that the years that you spend
                in KKARNI UNIVERSE would enable you to equip with
                leadership and managerial skills.
            </p>

            <p>
                We invest our trust on you. You are our safe source
                and we bank all our efforts on you. We create not the
                future instead we craft you for the future.
            </p>

            <p>
                There are strong challenges to great efforts but,
                always remember, great effort bears the sweet fruit
                of success.
            </p>

            <p>
                "You don't have to be great to start, but you have
                to start to be great."
            </p>
        `
    },

    vijay: {
        name: "Dr. Vijay Singh Rathore",
        designation: "Chairman & Director",
        message: `
            <p>
                Welcome to Shree KKarni Universe. The rapid rate
                of technological advancement and the information
                revolution have opened new series of challenges
                as well as opportunities.
            </p>

            <p>
                Shree KKarni Universe aims to prepare students
                to be successful in the changing workplace.
                It aims to equip students with technical knowledge
                and capabilities, flexibility, and an understanding
                of the societal context of the corporate world.
            </p>
        `
    }

};


function openLeaderPopup(member) {

    const data = leaderMessages[member];

    document.getElementById("modalLeaderName").textContent = data.name;

    document.getElementById("modalLeaderDesignation").textContent =
        data.designation;

    document.getElementById("modalLeaderMessage").innerHTML =
        data.message;

    document.getElementById("leaderModal").classList.add("active");

    document.body.style.overflow = "hidden";
}


function closeLeaderPopup() {

    document.getElementById("leaderModal").classList.remove("active");

    document.body.style.overflow = "";

}


// Outside click to close
document.getElementById("leaderModal").addEventListener("click", function (e) {

    if (e.target === this) {
        closeLeaderPopup();
    }

});


// Escape key to close
document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {
        closeLeaderPopup();
    }

});


// Learning approach rotation 

const learningSection = document.querySelector(".help-learning-section");
const learningImage = document.querySelector(".help-learning-card:first-child > img");

if (learningSection && learningImage) {
    const learningObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                learningImage.classList.add("rotate-animation");
                learningObserver.unobserve(learningSection);
            }
        });
    }, { threshold: 0.3 });

    learningObserver.observe(learningSection);
}