document.addEventListener("DOMContentLoaded", function () {

    const intro = document.getElementById("collegeIntro");

    if (!intro) return;

    // Check whether onboarding has already appeared in this tab
    if (sessionStorage.getItem("skucIntroSeen")) {
        intro.remove();
        return;
    }

    // Mark onboarding as shown
    sessionStorage.setItem("skucIntroSeen", "true");

    // Hide onboarding after 5 seconds
    setTimeout(function () {

        intro.classList.add("intro-hide");

        setTimeout(function () {
            intro.remove();
        }, 800);

    }, 5000);

});
