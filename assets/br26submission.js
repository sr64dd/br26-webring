// Using Google App Script for guestbook
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzcIv_TQqPeIYcDNo9nsIt3apf_taPcOD7Lf18WYAFRbablnhz5EwqEK7NoeWdAtCDMiQ/exec";

// Handle Submission Response
function handleSubmissionResponse(response) {
    const statusText = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');
                
    if (response.status === "success") {
        statusText.style.color = "green";
        statusText.innerText = response.message;
        document.getElementById('registrationForm').reset();
    } else {
        statusText.style.color = "red";
        statusText.innerText = response.message;
    }
    submitBtn.disabled = false;
}

// Save Guestbook signature
document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();
                
    const submitBtn = document.getElementById('submitBtn');
    const statusText = document.getElementById('formStatus');
                
    submitBtn.disabled = true;
    statusText.style.display = "block";
    statusText.innerText = "Sending your registration...";

    const name = (document.getElementById('name').value).slice(0, 50);
    const url = document.getElementById('url').value;
    const entryurl = document.getElementById('entryurl').value;
    const email = document.getElementById('email').value;
    
    fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: new URLSearchParams({
            system: "memberbuffer",
            name: name,
            url: url,
            entryurl: entryurl,
            email: email,
            //registrationID: registrationID,
        })
    }).then(response => response.json())
    .then(data => handleSubmissionResponse(data))
    .catch(error => {
        console.error(error);
        statusText.style.color = "red";
        statusText.innerText = "There was an error submitting your registration. Please try again.";
        submitBtn.disabled = false;
    });
});
