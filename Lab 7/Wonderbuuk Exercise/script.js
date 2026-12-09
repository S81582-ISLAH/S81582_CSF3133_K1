// Wait for the HTML to load before running any scripts
document.addEventListener("DOMContentLoaded", function () {
    let slideIndex = 0;
    let slides = document.getElementsByClassName("slide");

    function showSlides() {
        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }
        slideIndex++;
        if (slideIndex > slides.length) {
            slideIndex = 1;
        }
        slides[slideIndex - 1].style.display = "block";
        
        setTimeout(showSlides, 3000);
    }
    showSlides();
    const progressBar = document.getElementById("progress-bar");
    const increaseButton = document.getElementById("increase-progress");
    let progress = 0;

    increaseButton.addEventListener("click", function() {
        if (progress < 100) {
            progress += 10; 
            progressBar.style.width = progress + "%";
            progressBar.innerText = progress + "%";
        } else {
            alert("Skill is maxed out!");
        }
    });

    let collapsibles = document.getElementsByClassName("collapsible");

    for (let i = 0; i < collapsibles.length; i++) {
        collapsibles[i].addEventListener("click", function() {
            let content = this.nextElementSibling;
            
            if (content.style.display === "block") {
                content.style.display = "none";
            } else {
                content.style.display = "block";
            }
        });
    }

});