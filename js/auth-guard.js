// Verificar si existe sesión activa al cargar páginas protegidas
(function verificarSesion() {
    const rutaActual = (window.location.pathname || "").toLowerCase();
    const enLogin = rutaActual.endsWith("/login.html") || rutaActual === "login.html";

    const adminLogueado = localStorage.getItem("adminLogueado") === "true";
    let usuarioActivo = null;
    try {
        usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo") || "null");
    } catch (e) {
        usuarioActivo = null;
    }

    const sesionLegada = localStorage.getItem("userSession");
    const tieneSesion = (adminLogueado && Boolean(usuarioActivo && usuarioActivo.correo)) || Boolean(sesionLegada);

    if (!tieneSesion && !enLogin) {
        window.location.href = "login.html";
    }
})();

// Función global para cerrar sesión
function cerrarSesion() {
    localStorage.removeItem("adminLogueado");
    localStorage.removeItem("usuarioActivo");
    localStorage.removeItem("userSession");

    const rutaActual = (window.location.pathname || "").toLowerCase();
    if (rutaActual.includes("/admin/")) {
        window.location.href = "login.html";
    } else if (rutaActual.endsWith("/login.html") || rutaActual === "login.html") {
        window.location.reload();
    } else {
        window.location.href = "admin/login.html";
    }
}