
/* =====================================
   NAVIGATION
===================================== */

const navButtons = document.querySelectorAll(".nav-button");
const sections = document.querySelectorAll("main section");

navButtons.forEach(button => {

    button.addEventListener("click", event => {

        const sectionId = button.dataset.section;

        if (!sectionId) return;

        const targetSection = document.getElementById(sectionId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth"
            });

            history.replaceState(null, "", "#" + sectionId);
        }

    });

});


/* =====================================
   ACTIVE NAVIGATION BUTTON
===================================== */

function updateNavigation() {

    let currentSection = "home";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;
        const scrollPosition = window.scrollY + 150;

        if (scrollPosition >= sectionTop) {
            currentSection = section.id;
        }

    });

    navButtons.forEach(button => {

        button.classList.remove("active");

        if (button.dataset.section === currentSection) {
            button.classList.add("active");
        }

    });

}

window.addEventListener("scroll", updateNavigation);
window.addEventListener("load", updateNavigation);


/* =====================================
   AUTOMATIC AGE CALCULATION
===================================== */

function updateAge() {

    // Birthday: 19 November 2007

    const birthYear = 2007;
    const birthMonth = 11;
    const birthDay = 19;

    const today = new Date();

    let age = today.getFullYear() - birthYear;

    const currentMonth = today.getMonth() + 1;
    const currentDay = today.getDate();

    // Check whether birthday has happened this year

    if (
        currentMonth < birthMonth ||
        (currentMonth === birthMonth && currentDay < birthDay)
    ) {
        age--;
    }

    // Update age on website

    const ageElement = document.getElementById("age");

    if (ageElement) {
        ageElement.textContent = age;
    }

}

// Update immediately
updateAge();

// Update if the website stays open
setInterval(updateAge, 60000);
