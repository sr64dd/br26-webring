// Using Google App Script for guestbook
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwQArTO8oQrwhLeiZMPuKc9dmNeiNUKmwLyPGx4xADAtb3Gtu-vguMYzWuH4xl-58bSbg/exec";
let registrationToken = localStorage.getItem("registrationToken");
if (registrationToken) {
    document.getElementById("invertedsticky").innerHTML = "Your registration has been submitted! <i>Trying to fetch registration</i>";
    const testData = new URLSearchParams({
    system: "memberbuffer",
    action: "check",
    registrationToken: registrationToken
    });

    fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    body: testData
    })
    .then(response => response.json())
    .then(data => {
        if (data.status === "success") {
            document.getElementById('name').value = data.fillName
            document.getElementById('url').value = data.fillUrl
            document.getElementById('entryurl').value = data.fillEntryUrl
            document.getElementById('email').value = data.fillEmail
        }
        else {
            console.error(data.message);
        }
    })
    .catch(error => console.error(error));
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
        handleSubmissionResponse(data);
    })
    .catch(error => {
        console.error(error);
        statusText.style.color = "red";
        statusText.innerText = "There was an error submitting your registration. Please try again.";
        submitBtn.disabled = false;
    });
});

document.getElementById('withdrawBtn').addEventListener('click', function() {
    const statusText = document.getElementById('formStatus');
    const testData = new URLSearchParams({
    system: "memberbuffer",
    action: "withdraw",
    registrationToken: registrationToken
    });

    if (confirm("Are you sure you want to withdraw from the br26 webring?")) {
        fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: testData
        })
        .then(response => response.json())
        .then(data => {
            if (data.status === "success") {
                statusText.innerText = data.message
                localStorage.removeItem("registrationToken")
                registrationToken = null;
            }
            else {
                statusText.innerText = data.message
                console.error(data.message);
            }
        })
        .catch(error => console.error(error));
    }
});