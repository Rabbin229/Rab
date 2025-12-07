function checkAnswers() {
    let score = 0;

    // Exemple : réponse correcte = "B"
    const correctAnswers = {
        q1: "B",
        q2: "B",
        q3: "B",
        q4: "B",

    };

    for (let q in correctAnswers) {
        const userAnswer = document.querySelector(`input[name="${q}"]:checked`);
        if (userAnswer && userAnswer.value === correctAnswers[q]) {
            score++;
        }
    }

    document.getElementById("result").innerText =
        "Ton score : " + score + " / " + Object.keys(correctAnswers).length;
}
// Génération des petites étoiles animées
function generateStars() {
    const starContainer = document.querySelector(".stars");

    for (let i = 0; i < 30; i++) {
        const star = document.createElement("div");
        star.classList.add("star");

        // Position aléatoire
        star.style.left = Math.random() * 100 + "%";
        star.style.animationDuration = 2 + Math.random() * 3 + "s";
        star.style.opacity = 0.5 + Math.random() * 0.5;

        starContainer.appendChild(star);

        // Supprimer l'étoile pour garder le site léger
        setTimeout(() => {
            star.remove();
        }, 5000);
    }
}

// Génère des étoiles toutes les 500 ms
setInterval(generateStars, 500);
