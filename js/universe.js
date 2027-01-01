
/* =========================================
   SOMEWHERE IN THE UNIVERSE
   Celestial Stories Engine
========================================= */


// 1. Our eight celestial memories

const celestialObjects = [

    {
        id: "star-01",
        type: "message",
        title: "Una fortuna inaspettata",
        content: "No sabes lo profundamente agradecida que estoy con Dios y con el universo por haberme permitido coincidir contigo. Entre tantos caminos, personas y casualidades, la vida encontró la manera de cruzar los nuestros. Y qué fortuna la mía que, entre tanta inmensidad, haya sido precisamente contigo.",
        x: 15,
        y: 25
    },

    {
        id: "star-02",
        type: "message",
        title: "La fortuna di averti",
        content: "Tener la oportunidad de haberte conocido ya es algo maravilloso, pero poder tocarte, abrazarte, sentirte cerca y robarte un beso... eso es algo que no cambiaría por nada. Hay sensaciones que las palabras apenas consiguen describir, y tú eres una de ellas.",
        x: 35,
        y: 65
    },

    {
        id: "star-03",
        type: "message",
        title: "Ancora tanti anni",
        content: "Espero que este no sea el único año en el que tenga la dicha de felicitarte y celebrar tu vida. Deseo que nos queden muchísimos diciembres, cumpleaños y nuevos comienzos por compartir. Que podamos mirar atrás y descubrir que, entre tantos años que pasaron, seguimos encontrando motivos para celebrar que coincidimos.",
        x: 55,
        y: 20
    },

    {
        id: "star-04",
        type: "message",
        title: "Quanto sei importante",
        content: "Quizá no siempre encuentre las palabras precisas para explicarte el lugar que ocupas en mi vida, pero quiero que sepas que eres alguien profundamente especial para mí. Tu presencia, tus palabras, tus detalles y hasta esas pequeñas cosas que quizá pasan inadvertidas han conseguido hacerse un espacio enorme en mi corazón. Mi vida es distinta desde que formas parte de ella.",
        x: 80,
        y: 35
    },

    {
        id: "star-05",
        type: "message",
        title: "Grazie di tutto",
        content: "Gracias por cada momento que hemos compartido, por las risas, las conversaciones, las sorpresas y también por aquellos días que no fueron tan sencillos. No quiero agradecerte únicamente por los instantes bonitos, sino también por todo aquello que nos ha permitido conocernos, aprender y descubrirnos de otras maneras. Cada experiencia ha formado parte de nuestra historia, y guardo con cariño lo que hemos vivido.",
        x: 70,
        y: 75
    },

    {
        id: "star-06",
        type: "message",
        title: "L'amore è...",
        content: "Creo que amar también consiste en descubrir un universo entero dentro de otra persona. Es encontrar belleza en sus particularidades, admirar sus sueños, acompañar sus días y aprender a querer incluso aquello que no siempre comprendemos. Y si algo he descubierto contigo, es que el amor tiene muchas formas de manifestarse, algunas tan pequeñas que solo el corazón sabe reconocerlas.",
        x: 25,
        y: 85
    },

    {
        id: "star-07",
        type: "message",
        title: "Ti sceglierei ancora",
        content: "Si pudiera pedirle algo al universo, no sería una historia perfecta, sino la oportunidad de seguir descubriendo todo lo que aún nos queda por vivir. Volvería a elegir aquella casualidad que me llevó hasta ti, volvería a detenerme en aquel instante en el que nuestros caminos se cruzaron. Porque, entre todas las historias posibles, me alegra muchísimo que exista la nuestra.",
        x: 90,
        y: 85
    },

    {
        id: "star-08",
        type: "photo",
        title: "I nostri ricordi",
        content: "E se il tempo si fermasse qui...",
        x: 45,
        y: 45
    }

];


// 2. Generate the universe

function createUniverse() {

    const universeMap = document.getElementById("universe-map");

    universeMap.innerHTML = "";

    celestialObjects.forEach((object) => {

        const star = document.createElement("button");

        star.classList.add("celestial-object");

        star.dataset.id = object.id;

        star.dataset.type = object.type;

        star.style.left = `${object.x}%`;

        star.style.top = `${object.y}%`;

        star.setAttribute("aria-label", object.title);

        star.innerHTML = "✦";

        // 3. Open celestial memory

        
star.addEventListener("click", function() {

    if (object.type === "message") {

        alert(
            object.title +
            "\n\n" +
            object.content
        );

    } else {

        alert(
            "I NOSTRI RICORDI ♡" +
            "\n\n" +
            "Aquí guardaremos nuestras fotografías especiales."
        );

    }

});


        universeMap.appendChild(star);

    });

    console.log("Our universe is ready ✨");

}


// 4. Create memory window

function openMemory(object) {

    closeMemory();

    const overlay = document.createElement("div");

    overlay.id = "memory-overlay";

    overlay.classList.add("memory-overlay");

    const isPhoto = object.type === "photo";

    overlay.innerHTML = `
        <div class="memory-card">

            <button class="memory-close" aria-label="Close">
                ×
            </button>

            <div class="memory-symbol">✧</div>

            <p class="memory-subtitle">
                ${isPhoto ? "IL NOSTRO ALBUM" : "UNA LETTERA PER TE"}
            </p>

            <h2 class="memory-title">
                ${object.title}
            </h2>

            <div class="memory-divider">✦</div>

            <p class="memory-content">
                ${object.content}
            </p>

            
${isPhoto ? `
    <div class="memory-gallery">

        <img src="images/IMG20261129162053.jpg"
             alt="Un momento especial"
             class="memory-photo">

        <img src="images/IMG20261128190205.jpg"
             alt="Un recuerdo especial"
             class="memory-photo">

        <img src="images/IMG20261206183831.jpg"
             alt="Un beso"
             class="memory-photo">

        <img src="images/IMG20261206203215.jpg"
             alt="Un momento especial"
             class="memory-photo">

        <img src="images/IMG20261116114426.jpg"
             alt="Un recuerdo especial"
             class="memory-photo">

    </div>
` : ""}


            <p class="memory-signature">
                Con amore ♡
            </p>

        </div>
    `;

    document.body.appendChild(overlay);

    overlay.querySelector(".memory-close")
        .addEventListener("click", closeMemory);

    overlay.addEventListener("click", function(event) {

        if (event.target === overlay) {
            closeMemory();
        }

    });

}


// 5. Close memory window

function closeMemory() {

    const overlay = document.getElementById("memory-overlay");

    if (overlay) {
        overlay.remove();
    }

}


// 6. Close with Escape key

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeMemory();
    }

});
