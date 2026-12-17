var br26currentSite
var br26siteStatus
var br26membersList
var br26listLoaded = false

// Fetch JSON data
fetch('https://sr64dd.github.io/br26-webring/memberslist.json').then(response => {
    // Success
    if (response.ok)
        return response.json(); // Returns to then()
    // Error
    return Promise.reject(response);

}).then(data => {
    console.log(data); // JSON
    br26membersList = data
    br26currentSite = br26membersList.members.filter(member => (member.url == (window.location.protocol + "//" + window.location.hostname)))
    if (br26currentSite.length == 0) {
        alert("(Bryce26) This site is not in the members list json! This means it is either pending approval, has been rejected, withdrawn, or hasn't been registered."); 
        br26siteStatus = "unverified"
    }
    else {br26siteStatus = "verified"}
    document.querySelectorAll('[data-br26-status]').forEach(element => {
        element.textContent = br26siteStatus;
    });
    br26listLoaded = true
}).catch(err => {
    alert("(Bryce26) Unable to fetch Bryce26 members list!")
    console.error(err); // Error
});

// indexChange + advances forward
// indexChange - goes backwards
// indexChange 0 goes to random
function br26ChangeSite(indexChange) {
    if (!br26listLoaded) {
        console.log("br26 list still loading...")
        return;
    }
    if (br26membersList.members.length === 0) {
        console.log("br26 member list is empty (*embarrasing*)");
        return;
    }
    if (br26siteStatus == "verified") {
        let br26thisID = br26membersList.members.findIndex(member => (member.id == br26currentSite[0].id))
        let br26newID = br26thisID + indexChange
        if (indexChange == 0) {
            br26newID = Math.floor(Math.random() * br26membersList.members.length)
        }
        if (br26newID >= br26membersList.members.length) {br26newID = 0}
        else if (br26newID < 0) {br26newID = br26membersList.members.length - 1}
        window.location.href = br26membersList.members[br26newID].entryurl
    }
    else {
        let br26newID
        if (indexChange == 0) {
            br26newID = Math.floor(Math.random() * br26membersList.members.length)
        }
        else if (indexChange > 0) {
            br26newID = 0
        }
        else if (indexChange < 0) {
            br26newID = br26membersList.members.length - 1
        }
        window.location.href = br26membersList.members[br26newID].entryurl
    }
}

document.querySelectorAll('[data-br26]').forEach(button => {
    button.addEventListener('click', function() {
        switch (button.dataset.br26) {
            case "prevFive": 
                br26ChangeSite(-5);
                break;
            case "prevOne": 
                br26ChangeSite(-1)
                break;
            case "random": 
                br26ChangeSite(0)
                break;
            case "nextOne": 
                br26ChangeSite(1)
                break;
            case "nextFive": 
                br26ChangeSite(5)
                break;
        }
    });
});