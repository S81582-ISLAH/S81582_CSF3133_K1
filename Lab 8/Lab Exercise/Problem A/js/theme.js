// adds form validation and custom page behaviours
document.addEventListener("DOMContentLoaded", function () {
    const bookingForm = document.getElementById("bookingForm");
    const successAlert = document.getElementById("formSuccess");
    const footerYear = document.getElementById("footerYear");

    // updates footer copyright year dynamically
    if (footerYear) {
        footerYear.innerHTML = "&copy; " + new Date().getFullYear() + " Pantai Permai Resort. All rights reserved.";
    }

    // validates booking form on submit
    if (bookingForm) {
        bookingForm.addEventListener("submit", function (event) {
            event.preventDefault();
            event.stopPropagation();

            if (bookingForm.checkValidity()) {
                bookingForm.classList.remove("was-validated");
                successAlert.classList.remove("d-none");
                bookingForm.reset();
            } else {
                bookingForm.classList.add("was-validated");
                successAlert.classList.add("d-none");
            }
        });
    }

    // closes mobile navbar menu after clicking a link
    const navLinks = document.querySelectorAll("#mainNav .nav-link");
    const navCollapse = document.getElementById("mainNav");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            if (navCollapse.classList.contains("show")) {
                const bsCollapse = bootstrap.Collapse.getInstance(navCollapse) || new bootstrap.Collapse(navCollapse, { toggle: false });
                bsCollapse.hide();
            }
        });
    });
});