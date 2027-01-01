
/* =================================
   SOMEWHERE IN THE UNIVERSE
   Main JavaScript
================================= */


// 1. Select HTML elements

const welcomeScreen = document.getElementById("welcome-screen");

const universeScreen = document.getElementById("universe-screen");

const enterButton = document.getElementById("enter-universe");


// 2. Enter the universe

enterButton.addEventListener("click", function() {

    // Hide welcome screen
    welcomeScreen.style.display = "none";

    // Show universe screen
    universeScreen.hidden = false;

    // Update browser title
    document.title = "Il mio universo ♡";

    console.log("Universe successfully initialized ✨");

});
