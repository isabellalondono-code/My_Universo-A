
/* =========================================
   SOMEWHERE IN THE UNIVERSE
   Universe Engine
========================================= */


// 1. Celestial objects configuration

const celestialObjects = [

    {
        id: "star-01",
        type: "message",
        x: 15,
        y: 25
    },

    {
        id: "star-02",
        type: "photo",
        x: 35,
        y: 65
    },

    {
        id: "star-03",
        type: "message",
        x: 55,
        y: 20
    },

    {
        id: "star-04",
        type: "photo",
        x: 80,
        y: 35
    },

    {
        id: "star-05",
        type: "message",
        x: 70,
        y: 75
    },

    {
        id: "star-06",
        type: "photo",
        x: 25,
        y: 85
    },

    {
        id: "star-07",
        type: "message",
        x: 90,
        y: 85
    },

    {
        id: "star-08",
        type: "message",
        x: 45,
        y: 45
    }

];


// 2. Create the universe map

function createUniverse() {

    const universeMap = document.getElementById("universe-map");

    // Clear previous objects
    universeMap.innerHTML = "";

    // Generate celestial objects
    celestialObjects.forEach((object) => {

        const star = document.createElement("button");

        star.classList.add("celestial-object");

        star.dataset.id = object.id;

        star.dataset.type = object.type;

        star.style.left = `${object.x}%`;

        star.style.top = `${object.y}%`;

        star.setAttribute(
            "aria-label",
            `Discover ${object.id}`
        );

        star.innerHTML = "✦";

        universeMap.appendChild(star);

    });

    console.log("Celestial objects generated ✨");

}
