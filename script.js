function verifier() {
    const solution = document.getElementById('solution');
    solution.innerHTML = ""; // Vide les résultats précédents

    // Récupère le nom de la page actuelle sans l'extension
    const page = window.location.pathname.split("/").pop().split(".")[0];

    // Pour l'instant on n'a pas encore défini les bonnes réponses
    solution.textContent = "Les questions et réponses seront ajoutées plus tard.";
    solution.style.color = "blue";
}