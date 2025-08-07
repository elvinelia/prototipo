function validarLogin() {
    const email = document.getElementById("email").value;
    const pass = document.getElementById("password").value;

    if (email === "" || pass === "") {
        alert("Completa todos los campos.");
        return false;
    }

    alert("Simulación de inicio de sesión exitosa.");
    window.location.href = "panel.html";
    return false;
}
