// 1. Mobile navigation
document.addEventListener("DOMContentLoaded", function () {

    // 


const menuButton = document.querySelector("#menuButton");
const navLinks = document.querySelector("#navLinks");

menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});


// 2. Reservation form
const reservationForm = document.querySelector("#reservationForm");
const nameInput = document.querySelector("#name");
const dateInput = document.querySelector("#date");
const peopleInput = document.querySelector("#people");
const message = document.querySelector("#message");

reservationForm.addEventListener("submit", function (event) {

    event.preventDefault();

    if (nameInput.value.trim() === "") {

        message.textContent = "Please enter your name.";

    } else if (dateInput.value === "") {

        message.textContent = "Please select a reservation date.";

    } else if (peopleInput.value === "" ||
               Number(peopleInput.value) < 1 ||
               Number(peopleInput.value) > 20) {

        message.textContent = "Please choose between 1 and 20 people.";

    } else {

        message.textContent = "Your reservation request is ready. Thank you!";

        reservationForm.reset();
    }

});
})