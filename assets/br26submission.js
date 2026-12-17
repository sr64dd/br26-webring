// Using Google App Script for guestbook
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxrgG56nxWwQi4TUbCwj1eulZkl0zXwIhghI-eDEpkA1DdU50rrsWkEDPiGFUaFoM8KBA/exec";
let registrationToken = localStorage.getItem("registrationToken");
if (registrationToken) {
    document.getElementById("invertedsticky").innerHTML = "Your registration has been submitted! <i>Update Registration?</i>";
}

// Handle Submission Response
function handleSubmissionResponse(response) {
    const statusText = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');
                
    if (response.status === "success") {
        statusText.style.color = "green";
        statusText.innerText = response.message;
        document.getElementById("invertedsticky").innerHTML = "Your registration has been submitted! <i>Update Registration?</i>";
        document.getElementById('registrationForm').reset();
        if (response.registrationToken) {
            localStorage.setItem("registrationToken", response.registrationToken);
        }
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
    const registrationToken = localStorage.getItem("registrationToken");
    
    const formData = new URLSearchParams({
        system: "memberbuffer",
        action: registrationToken ? "replace" : "",
        name: name,
        url: url,
        entryurl: entryurl,
        email: email
    });

    if (registrationToken) {
        formData.append("registrationToken", registrationToken);
    }

    fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: formData
    }).then(response => response.json())
    .then(data => {
        console.log("Apps Script response:", data);
        handleSubmissionResponse(data);
    })
    .catch(error => {
        console.error(error);
        statusText.style.color = "red";
        statusText.innerText = "There was an error submitting your registration. Please try again.";
        submitBtn.disabled = false;
    });
});
