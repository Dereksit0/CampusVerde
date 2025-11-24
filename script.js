// ===== CampusVerde - script.js =====

// Verificar usuario activo al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    const currentUser = sessionStorage.getItem('currentUser');

    if (currentUser) {
        const welcomeHeading = document.querySelector('.welcome-container h1');
        if (welcomeHeading) {
            welcomeHeading.innerHTML = `Bienvenido, ${currentUser}! 🌿`;
            welcomeHeading.classList.add("fade-in");
        }
    } else {
        // Si no hay usuario en sesión, redirigir al login
        if (!window.location.href.includes("index.html") &&
            !window.location.href.includes("signup.html")) {
            location.href = "index.html";
        }
    }
});

// ===== Función de logout =====
function logout() {
    sessionStorage.clear();
    location.href = "index.html";
}

// ===== Funciones de progreso =====
function updateProgress() {
    const currentUser = sessionStorage.getItem("currentUser");
    if (!currentUser) return;

    const progress = JSON.parse(localStorage.getItem(currentUser + "_progress")) || { xp: 0, level: 1 };
    const xpPerLevel = 100;
    const currentLevel = Math.floor(progress.xp / xpPerLevel) + 1;
    const xpInCurrentLevel = progress.xp % xpPerLevel;

    const levelEl = document.getElementById('current-level');
    const xpEl = document.getElementById('current-xp');
    const xpToNextEl = document.getElementById('xp-to-next');
    const xpBarEl = document.getElementById('xp-bar');

    if (levelEl) levelEl.textContent = currentLevel;
    if (xpEl) xpEl.textContent = xpInCurrentLevel;
    if (xpToNextEl) xpToNextEl.textContent = xpPerLevel;
    if (xpBarEl) {
        xpBarEl.value = xpInCurrentLevel;
        xpBarEl.max = xpPerLevel;
    }
}

// ===== Funciones de leaderboard =====
function updateLeaderboard(username, earnedXP) {
    let leaderboard = JSON.parse(localStorage.getItem('leaderboard')) || [];
    let user = leaderboard.find(u => u.username === username);

    if (!user) {
        user = { username: username, xp: 0, level: 1 };
        leaderboard.push(user);
    }

    user.xp += earnedXP;
    user.level = Math.floor(user.xp / 100) + 1;

    localStorage.setItem('leaderboard', JSON.stringify(leaderboard));
}
