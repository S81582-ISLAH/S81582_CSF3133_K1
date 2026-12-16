// adds form submission feedback
document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault(); // prevents page reload
            const name = document.getElementById("name").value;
            alert("Thank you, " + name + "! Your inquiry has been sent to FutureTech Solutions.");
            contactForm.reset();
        });
    }
});