// 1. DARK MODE

const themeButton = document.querySelector("#themeButton");

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "Light Mode";
    } else {
        themeButton.textContent = "Dark Mode";
    }
});


// 2. SHOW AND HIDE EXTRA SKILLS

const skillsButton = document.querySelector("#skillsButton");
const extraSkills = document.querySelector("#extraSkills");

let skillsVisible = false;

skillsButton.addEventListener("click", function () {

    extraSkills.classList.toggle("hidden");

    if (skillsVisible === false) {
        skillsButton.textContent = "Show Less";
        skillsVisible = true;
    } else {
        skillsButton.textContent = "Show More";
        skillsVisible = false;
    }

});


// 3. CONTACT FORM VALIDATION

const contactForm = document.querySelector("#contactForm");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");

const formMessage = document.querySelector("#formMessage");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    if (
        nameInput.value.trim() === "" ||
        emailInput.value.trim() === "" ||
        messageInput.value.trim() === ""
    ) {
        formMessage.textContent = "Please fill in all fields.";
    } else {
        formMessage.textContent = "Your form is ready to be processed.";
    }

});