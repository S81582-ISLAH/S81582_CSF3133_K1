document.addEventListener("DOMContentLoaded", function () {
    const collapsibleButton = document.querySelector(".collapsible");
    const content = document.querySelector(".content");

    collapsibleButton.addEventListener("click", function () {
        // Toggle the 'active' class on the content for smooth animation
        content.classList.toggle("active");
        
        // Toggle the 'active' class on the button for the arrow rotation
        collapsibleButton.classList.toggle("active");

        // --- The Original Method (Commented out for reference) ---
        // We replaced the style.display logic with classList.toggle 
        // because display:none cannot be animated smoothly.
        /* 
        if (content.style.display === "block") {
            content.style.display = "none";
        } else {
            content.style.display = "block";
        }
        */
    });
});