let visitorName = prompt("Welcome! What is your name?");

if (visitorName !== null && visitorName.trim() == "") {
    document.getElementById("welcome-heading").textContent = "Welcome, " + visitorName.trim() + "!";
}