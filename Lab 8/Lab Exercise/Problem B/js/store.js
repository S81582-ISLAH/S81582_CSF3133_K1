// adds cart tracking, modal total update, toast confirmation and contact form validation
document.addEventListener("DOMContentLoaded", function () {
    const addButtons = document.querySelectorAll(".add-to-cart");
    const cartBadge = document.getElementById("cartBadge");
    const cartItemsList = document.getElementById("cartItems");
    const cartTotalEl = document.getElementById("cartTotal");
    const cartToastEl = document.getElementById("cartToast");
    const toastMessage = document.getElementById("toastMessage");
    const contactForm = document.getElementById("contactForm");

    let cart = [];
    let total = 0;

    // initializes Bootstrap toast instance
    const cartToast = new bootstrap.Toast(cartToastEl, { delay: 2500 });

    // updates cart modal list and total price
    function updateCartDisplay() {
        cartBadge.innerText = cart.length;
        cartItemsList.innerHTML = "";

        if (cart.length === 0) {
            cartItemsList.innerHTML = '<li class="list-group-item text-muted">Your cart is empty.</li>';
        } else {
            cart.forEach(function (item) {
                const li = document.createElement("li");
                li.className = "list-group-item d-flex justify-content-between align-items-center";
                li.innerHTML = "<span>" + item.name + "</span><span>RM " + item.price.toFixed(2) + "</span>";
                cartItemsList.appendChild(li);
            });
        }

        cartTotalEl.innerText = "RM " + total.toFixed(2);
    }

    // handles Add to Cart button clicks
    addButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const name = button.getAttribute("data-name");
            const price = parseFloat(button.getAttribute("data-price"));

            cart.push({ name: name, price: price });
            total += price;

            updateCartDisplay();
            toastMessage.innerText = name + " added to cart.";
            cartToast.show();
        });
    });

    // validates contact form on submit
    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();
            event.stopPropagation();

            if (contactForm.checkValidity()) {
                contactForm.classList.remove("was-validated");
                alert("Thank you! Your message has been sent to TechZone.");
                contactForm.reset();
            } else {
                contactForm.classList.add("was-validated");
            }
        });
    }
});