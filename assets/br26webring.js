var br26membersList
var br26currentSite
var br26siteStatus
var br26validList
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
    br26validList = br26membersList.members.filter(member => (member.verified))
    br26currentSite = br26membersList.members.filter(member => (member.url == "sr64dd.github.io"))
    if (br26currentSite.length == 0) {
        alert("(Bryce26) This site is not in the members list json! Make sure to submit just the domain of your site (what is obtained by typing window.location.host in the console)."); 
        br26siteStatus = "unregistered"
    }
    else if (!br26currentSite[0].verified) {
        alert("(Bryce26) This site is still pending approval. The Webring widget will function on this site but will not redirect people to this site from other sites.")
        br26siteStatus = "pending"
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
    if (br26siteStatus == "verified") {
        let br26thisID = br26validList.findIndex(member => (member.id == br26currentSite[0].id))
        let br26newID = br26thisID + indexChange
        if (indexChange == 0) {
            br26newID = Math.floor(Math.random() * br26validList.length)
        }
        if (br26newID >= br26validList.length) {br26newID = 0}
        else if (br26newID < 0) {br26newID = br26validList.length - 1}
        window.location.href = br26validList[br26newID].entryurl
    }
    else {
        let br26newID
        if (indexChange == 0) {
            br26newID = Math.floor(Math.random() * br26validList.length)
        }
        else if (indexChange > 0) {
            br26newID = 0
        }
        else if (indexChange < 0) {
            br26newID = br26validList.length - 1
        }
        window.location.href = br26validList[br26newID].entryurl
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