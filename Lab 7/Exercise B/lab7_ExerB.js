// adds form progress bar logic
const form = document.getElementById('joinForm');
const progressBar = document.getElementById('progressBar');
const progressStatus = document.getElementById('progressStatus');
const inputs = form.querySelectorAll('input[required], select[required]');

function updateProgress() {
    let filledFields = 0;
    
    inputs.forEach(input => {
        if (input.value.trim() !== '') {
            filledFields++;
        }
    });

    let percentage = filledFields * 25;
    
    progressBar.style.width = percentage + '%';
    progressBar.innerText = percentage + '%';

    if (percentage === 100) {
        progressStatus.innerText = "Ready to submit!";
        progressStatus.style.color = "#27ae60";
    } else {
        progressStatus.innerText = "Please fill out all fields.";
        progressStatus.style.color = "#e74c3c";
    }
}

// adds event listeners to update progress dynamically
inputs.forEach(input => {
    input.addEventListener('input', updateProgress);
    input.addEventListener('change', updateProgress);
});
// handles form submission
form.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevents the page from refreshing
    
    // Show a success message
    alert("Thank you! Your KampusFit membership application has been submitted.");
    
    // Reset the form and progress bar after submission
    form.reset();
    progressBar.style.width = '0%';
    progressBar.innerText = '0%';
    progressStatus.innerText = "Please fill out all fields.";
    progressStatus.style.color = "#e74c3c";
});