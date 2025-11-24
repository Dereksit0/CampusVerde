// ===== CampusVerde - auth.js =====

// --- Registro de usuario ---
document.getElementById("signup-form")?.addEventListener("submit", function (e) {
    e.preventDefault();

    const user = document.getElementById("signup-username").value.trim();
    const pass = document.getElementById("signup-password").value.trim();

    let users = JSON.parse(localStorage.getItem("users")) || {};

    // Validar si el usuario ya existe
    if (users[user]) {
        document.getElementById("signup-message").textContent = "El nombre de usuario ya existe.";
        return;
    }

    // Guardar nuevo usuario
    users[user] = pass;
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", user);

    // Mensaje de éxito
    document.getElementById("signup-message").textContent = "Registro exitoso. Redirigiendo...";
    setTimeout(() => location.href = "index.html", 1500);
});

// --- Login de usuario ---
document.getElementById("login-form")?.addEventListener("submit", function (e) {
    e.preventDefault();

    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();

    let users = JSON.parse(localStorage.getItem("users")) || {};

    // Validar credenciales
    if (users[user] && users[user] === pass) {
        let progress = JSON.parse(localStorage.getItem(user + "_progress")) || { xp: 0, level: 1 };

        // Guardar sesión
        sessionStorage.setItem("loggedIn", "true");
        sessionStorage.setItem("currentUser", user);
        sessionStorage.setItem("userProgress", JSON.stringify(progress));
        localStorage.setItem("currentUser", user);

        // Redirigir al welcome
        location.href = "welcome.html";
    } else {
        document.getElementById("login-error").textContent = "Usuario o contraseña inválidos.";
    }
});
