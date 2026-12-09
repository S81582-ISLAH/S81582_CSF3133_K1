// --- Automatic Slideshow Logic ---
let slideIndex = 0;

function showSlides() {
    let slides = document.getElementsByClassName("slide");
    
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none"; // Error 3 Fixed
    }
    
    slideIndex++;
    
    if (slideIndex > slides.length) { 
        slideIndex = 1; 
    }
    
    slides[slideIndex - 1].style.display = "block"; // Error 4 Fixed
    setTimeout(showSlides, 3000); 
}

showSlides();

// --- Progress Bar Logic ---
let progress = 0;
const progressBar = document.getElementById("bar");
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");

joinBtn.addEventListener("click", function () {
    if (progress < 100) { // Error 5 Fixed
        progress += 10;
        progressBar.style.width = progress + "%"; // Error 6 Fixed
        progressBar.innerText = progress + "%";
        
        if (progress === 100) {
            progressBar.innerText = "Registration full!";
            joinBtn.disabled = true; // disables join button
        }
    }
});

// adds reset button functionality
resetBtn.addEventListener("click", function() {
    progress = 0;
    progressBar.style.width = "0%";
    progressBar.innerText = "0%";
    joinBtn.disabled = false; // re-enables join button
});

// --- FAQ Collapsible Logic ---
const collapsibleButtons = document.querySelectorAll(".collapsible"); // Error 7 Fixed

collapsibleButtons.forEach(button => {
    button.addEventListener("click", function () {
        let panel = this.nextElementSibling;
        
        if (panel.style.display === "block") { // Error 8 Fixed
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
});