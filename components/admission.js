const form = document.getElementById("admissionForm");
const steps = document.querySelectorAll(".form-step");
const progressSteps = document.querySelectorAll(".progress-step");
const nextButtons = document.querySelectorAll(".next-btn");
const backButtons = document.querySelectorAll(".back-btn");
const selectedProgramme = document.getElementById("selectedProgramme");

let currentStep = 0;

// Stop if admission form does not exist
if (form) {

    form.noValidate = true;

    function updateForm() {

        steps.forEach((step, index) => {
            step.classList.toggle("active", index === currentStep);
        });

        progressSteps.forEach((step, index) => {
            step.classList.toggle("active", index === currentStep);
            step.classList.toggle("completed", index < currentStep);
        });

        if (selectedProgramme) {
            const programmeField = form.elements.namedItem("programme");

            selectedProgramme.textContent =
                programmeField ? programmeField.value || "Not Selected" : "Not Selected";
        }

        const admissionSection = document.querySelector(".admission-section");

        if (admissionSection) {
            window.scrollTo({
                top: admissionSection.offsetTop - 30,
                behavior: "smooth"
            });
        }
    }

    function validateStep() {

        const currentFormStep = steps[currentStep];

        if (!currentFormStep) return false;

        const fields = currentFormStep.querySelectorAll(
            "input, select, textarea"
        );

        for (const field of fields) {

            if (!field.checkValidity()) {

                field.reportValidity();
                field.focus();

                return false;
            }
        }

        return true;
    }

    nextButtons.forEach(button => {

        button.addEventListener("click", event => {

            event.preventDefault();

            if (!validateStep()) return;

            if (currentStep < steps.length - 1) {

                currentStep++;

                updateForm();
            }
        });
    });

    backButtons.forEach(button => {

        button.addEventListener("click", event => {

            event.preventDefault();

            if (currentStep > 0) {

                currentStep--;

                updateForm();
            }
        });
    });

    const programmeField = form.elements.namedItem("programme");

    if (programmeField && selectedProgramme) {

        programmeField.addEventListener("change", () => {

            selectedProgramme.textContent =
                programmeField.value || "Not Selected";

        });
    }

    form.addEventListener("submit", event => {

        // Validate the final step before submission.
        if (!validateStep()) {

            event.preventDefault();

            return;
        }

    });

    updateForm();

}