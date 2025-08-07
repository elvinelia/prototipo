function validarLogin() {
    const email = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (email === "" || pass === "") {
        alert("Completa todos los campos.");
        return false;
    }

    // Simular login exitoso: guardar el usuario en localStorage
    localStorage.setItem("usuarioLogeado", email);

    alert("Inicio de sesión exitoso.");
    window.location.href = "panel.html"; // redirige al panel
    return false;
}
