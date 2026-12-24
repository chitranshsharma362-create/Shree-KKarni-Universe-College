document.addEventListener("DOMContentLoaded", function () {


    const heroPhotos = document.querySelectorAll(
        ".programmes-hero-gallery .hero-photo"
    );

    if (heroPhotos.length > 1) {

        let currentHeroIndex = 0;

        setInterval(() => {

            heroPhotos[currentHeroIndex].classList.remove("active");

            currentHeroIndex =
                (currentHeroIndex + 1) % heroPhotos.length;

            heroPhotos[currentHeroIndex].classList.add("active");

        }, 3000);

    }


    const sliders = document.querySelectorAll(".programme-slider");

    function updateSliderButtons(slider) {

        const wrapper = slider.closest(".programme-slider-wrapper");

        if (!wrapper) return;

        const buttons = wrapper.querySelectorAll(
            ".programme-slider-arrow"
        );

        const atStart = slider.scrollLeft <= 5;

        const atEnd =
            slider.scrollLeft + slider.clientWidth >=
            slider.scrollWidth - 5;

        buttons.forEach(button => {

            if (button.dataset.direction === "left") {
                button.disabled = atStart;
            } else {
                button.disabled = atEnd;
            }

        });

    }


    sliders.forEach(slider => {

        const wrapper = slider.closest(".programme-slider-wrapper");

        if (!wrapper) return;

        const buttons = wrapper.querySelectorAll(
            ".programme-slider-arrow"
        );

        buttons.forEach(button => {

            button.addEventListener("click", function () {

                const cards = Array.from(
                    slider.querySelectorAll(".programme-card")
                );

                const visibleCard = cards.find(card =>
                    card.style.display !== "none"
                );

                if (!visibleCard) return;

                const gap =
                    parseFloat(getComputedStyle(slider).gap) || 0;

                const amount = visibleCard.offsetWidth + gap;

                slider.scrollBy({

                    left: this.dataset.direction === "right"
                        ? amount
                        : -amount,

                    behavior: "smooth"

                });

            });

        });


        slider.addEventListener("scroll", () => {
            updateSliderButtons(slider);
        });

        window.addEventListener("resize", () => {
            updateSliderButtons(slider);
        });

        updateSliderButtons(slider);

    });


    /* =====================================
       PROGRAMME SEARCH AND FILTER
    ===================================== */

    const searchInput = document.getElementById("programmeSearch");

    const filterButtons = document.querySelectorAll(".programme-filter");

    const programmeSections = document.querySelectorAll(
        ".programme-list-section"
    );

    let activeFilter = "all";


    function filterProgrammes() {

        const searchValue = searchInput
            ? searchInput.value.toLowerCase().trim()
            : "";

        let totalVisibleCards = 0;

        programmeSections.forEach(section => {

            const slider = section.querySelector(".programme-slider");

            if (!slider) return;

            const cards = slider.querySelectorAll(".programme-card");

            let visibleCards = 0;

            cards.forEach(card => {

                const name = card.dataset.name || "";

                const text = card.textContent.toLowerCase();

                const matchesSearch =
                    name.toLowerCase().includes(searchValue) ||
                    text.includes(searchValue);

                const matchesCategory =
                    activeFilter === "all" ||
                    card.dataset.category === activeFilter;

                const visible = matchesSearch && matchesCategory;

                card.style.display = visible ? "" : "none";

                if (visible) {
                    visibleCards++;
                    totalVisibleCards++;
                }

            });


            section.style.display =
                visibleCards > 0 ? "" : "none";

            slider.scrollTo({
                left: 0,
                behavior: "smooth"
            });


            const wrapper = slider.closest(".programme-slider-wrapper");

            if (wrapper) {

                const controls = wrapper.querySelector(
                    ".programme-slider-controls"
                );

                if (controls) {
                    controls.style.display =
                        visibleCards > 1 ? "flex" : "none";
                }

            }

            requestAnimationFrame(() => {
                updateSliderButtons(slider);
            });

        });


        /* No Results Message */

        let noResults = document.querySelector(
            ".programme-no-results"
        );

        if (totalVisibleCards === 0) {

            if (!noResults) {

                noResults = document.createElement("div");

                noResults.className = "programme-no-results";

                noResults.textContent =
                    "No programmes found. Please try another search.";

                noResults.style.cssText = `
                    text-align: center;
                    padding: 35px 20px;
                    color: #6b7280;
                    font-size: 15px;
                `;

                const searchSection = document.querySelector(
                    ".programme-search-section"
                );

                if (searchSection) {
                    searchSection.after(noResults);
                }

            }

            noResults.style.display = "block";

        } else if (noResults) {

            noResults.style.display = "none";

        }

    }


    if (searchInput) {
        searchInput.addEventListener("input", filterProgrammes);
    }


    filterButtons.forEach(button => {

        button.addEventListener("click", function () {

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            activeFilter = this.dataset.filter || "all";

            filterProgrammes();

        });

    });


    /* =====================================
       PROGRAMME DETAILS
    ===================================== */

    const programmeDetails = {

        bca: {
            category: "UNDERGRADUATE PROGRAMME",
            title: "Bachelor of Computer Applications (BCA)",
            subtitle: "Build your future in computer technology.",
            seats: "120",
            duration: "3 Years",
            fees: "₹35,000 / Semester",
            type: "Undergraduate",
            department: "Computer Science",
            description: "BCA focuses on programming, computer applications, databases and web technologies. It helps students build a foundation for careers in the IT industry."
        },


        bba: {
            category: "UNDERGRADUATE PROGRAMME",
            title: "Bachelor of Business Administration (BBA)",
            subtitle: "Learn business and management skills.",
            seats: "60",
            duration: "3 Years",
            fees: "₹25,000 / Semester",
            type: "Undergraduate",
            department: "Management",
            description: "BBA introduces students to business management, marketing, finance, human resources and organisational practices."
        },

        ba: {
            category: "UNDERGRADUATE PROGRAMME",
            title: "Bachelor of Arts (B.A.)",
            subtitle: "Explore humanities and social sciences.",
            seats: "120",
            duration: "3 Years",
            fees: "₹13,000 / Semester",
            type: "Undergraduate",
            department: "Arts",
            description: "B.A. provides academic learning in humanities and social sciences, developing communication, analytical and critical-thinking skills."
        },


        ma: {
            category: "POSTGRADUATE PROGRAMME",
            title: "Master of Arts (M.A.)",
            subtitle: "Advance your knowledge and subject expertise.",
            seats: "40",
            duration: "2 Years",
            fees: "₹13000 / Semester",
            type: "Postgraduate",
            department: "Arts",
            specialization: "Political Science / Geography",
            description: "M.A. is a postgraduate programme offering advanced subject knowledge in Political Science and Geography."
        }

    };


    /* =====================================
       PROGRAMME MODAL
    ===================================== */

    const modal = document.getElementById("programmeModal");

    const closeModalButton = document.getElementById(
        "closeProgrammeModal"
    );

    const modalCloseButton = document.getElementById(
        "modalCloseButton"
    );

    const modalCategory = document.getElementById(
        "modalCourseCategory"
    );

    const modalTitle = document.getElementById(
        "modalCourseTitle"
    );

    const modalSubtitle = document.getElementById(
        "modalCourseSubtitle"
    );

    const modalBody = document.getElementById(
        "modalCourseBody"
    );


    /* Open Programme Modal */

    function openProgrammeModal(courseId) {

        const course = programmeDetails[courseId];

        if (
            !course ||
            !modal ||
            !modalCategory ||
            !modalTitle ||
            !modalSubtitle ||
            !modalBody
        ) return;


        modalCategory.textContent = course.category;

        modalTitle.textContent = course.title;

        modalSubtitle.textContent = course.subtitle;


        modalBody.innerHTML = `

            <div class="programme-detail-info">

                <div class="programme-info-item">
                    <i class="fa-solid fa-users"></i>
                    <div>
                        <span>Seats</span>
                        <h4>${course.seats}</h4>
                    </div>
                </div>


                <div class="programme-info-item">
                    <i class="fa-solid fa-clock"></i>
                    <div>
                        <span>Duration</span>
                        <h4>${course.duration}</h4>
                    </div>
                </div>


                <div class="programme-info-item">
                    <i class="fa-solid fa-indian-rupee-sign"></i>
                    <div>
                        <span>Annual Fees</span>
                        <h4>${course.fees}</h4>
                    </div>
                </div>


                <div class="programme-info-item">
                    <i class="fa-solid fa-building-columns"></i>
                    <div>
                        <span>Department</span>
                        <h4>${course.department}</h4>
                    </div>
                </div>

            </div>


            ${course.specialization ? `
                <p class="programme-specialization">
                    <strong>Specialisation:</strong>
                    ${course.specialization}
                </p>
            ` : ""}


            <p class="programme-description">
                ${course.description}
            </p>


          


            <p class="programme-fee-note">
                Fees are subject to change. Please confirm with the college.
            </p>

        `;


        modal.classList.add("active");

        document.body.style.overflow = "hidden";

    }


    /* Explore Programme Buttons */

    document.querySelectorAll(".explore-programme-btn").forEach(button => {

        button.addEventListener("click", function () {

            const courseId = this.dataset.course;

            openProgrammeModal(courseId);

        });

    });


    /* Close Modal */

    function closeProgrammeModal() {

        if (!modal) return;

        modal.classList.remove("active");

        document.body.style.overflow = "";

    }


    if (closeModalButton) {
        closeModalButton.addEventListener(
            "click",
            closeProgrammeModal
        );
    }


    if (modalCloseButton) {
        modalCloseButton.addEventListener(
            "click",
            closeProgrammeModal
        );
    }


    /* Click Outside Modal */

    if (modal) {

        modal.addEventListener("click", function (event) {

            if (event.target === modal) {
                closeProgrammeModal();
            }

        });

    }


    /* Escape Key */

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeProgrammeModal();
        }

    });


});