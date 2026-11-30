/* ==========================================
   LÓGICA PRINCIPAL - COLORES Y CREACIONES
   ========================================== */

const DATOS_EMPRESA_DEFAULT = {
    nombreComercial: "Colores & Creaciones",
    razonSocial: "Marino Lulayco - Cerámica Utilitaria",
    artesano: "Marino Lulayco Dilas · Ceramista - Artesano",
    direccion: "Av. Héroes del Cenepa #1559, Cajamarca - Perú",
    telefono: "+51 959 469 543",
    correo: "lulaycodilas@yahoo.com",
    tiktok: "colores_creaciones",
    facebook: "Cerámica - Marino Lulayco",
    instagram: "ceramica_marinolulayco"
};

const IMAGENES_CATALOGO_DEFAULT = {
    plato: "assets/Catalogo/plato_artesanal.png",
    juego: "assets/Catalogo/juego_vajilla.png",
    vajilla: "assets/Catalogo/vajilla_juego.png"
};

function obtenerDatosEmpresa() {
    const guardado = JSON.parse(localStorage.getItem("datosEmpresaColores&Creaciones"));
    if (!guardado || typeof guardado !== "object") {
        return { ...DATOS_EMPRESA_DEFAULT };
    }

    const nombreLimpio = typeof guardado.nombreComercial === "string" ? guardado.nombreComercial.trim() : "";
    const razonLimpia = typeof guardado.razonSocial === "string" ? guardado.razonSocial.trim() : "";
    const direccionLimpia = typeof guardado.direccion === "string" ? guardado.direccion.trim() : "";

    // Si en localStorage quedó el nombre anterior de plantilla o la dirección anterior, priorizamos los datos actuales
    const esNombreObsoleto =
        nombreLimpio.toLowerCase() === "vajillas y chaskas" ||
        nombreLimpio.toLowerCase() === "vajilla y chaskas";

    const esDireccionObsoleta =
        direccionLimpia.toLowerCase() === "av. artesanos 450, lima";

    return {
        nombreComercial: !nombreLimpio || esNombreObsoleto ? DATOS_EMPRESA_DEFAULT.nombreComercial : nombreLimpio,
        razonSocial: razonLimpia || DATOS_EMPRESA_DEFAULT.razonSocial,
        artesano: (typeof guardado.artesano === "string" && guardado.artesano.trim()) || DATOS_EMPRESA_DEFAULT.artesano,
        direccion: !direccionLimpia || esDireccionObsoleta ? DATOS_EMPRESA_DEFAULT.direccion : direccionLimpia,
        telefono: (typeof guardado.telefono === "string" && guardado.telefono.trim()) || DATOS_EMPRESA_DEFAULT.telefono,
        correo: (typeof guardado.correo === "string" && guardado.correo.trim()) || DATOS_EMPRESA_DEFAULT.correo,
        tiktok: (typeof guardado.tiktok === "string" && guardado.tiktok.trim()) || DATOS_EMPRESA_DEFAULT.tiktok,
        facebook: (typeof guardado.facebook === "string" && guardado.facebook.trim()) || DATOS_EMPRESA_DEFAULT.facebook,
        instagram: (typeof guardado.instagram === "string" && guardado.instagram.trim()) || DATOS_EMPRESA_DEFAULT.instagram
    };
}

function guardarDatosEmpresa(nuevosDatos) {
    const actual = obtenerDatosEmpresa();
    const actualizado = { ...actual, ...nuevosDatos };
    localStorage.setItem("datosEmpresaColores&Creaciones", JSON.stringify(actualizado));
    aplicarDatosEmpresa();
}

function actualizarEnlacesContacto(data) {
    const direccionTexto = data.direccion || DATOS_EMPRESA_DEFAULT.direccion;
    const telefonoTexto = data.telefono || DATOS_EMPRESA_DEFAULT.telefono;
    const correoTexto = data.correo || DATOS_EMPRESA_DEFAULT.correo;
    const nombreEmpresa = data.nombreComercial || DATOS_EMPRESA_DEFAULT.nombreComercial;

    const linkSede = document.getElementById("link-sede");
    if (linkSede) {
        linkSede.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(direccionTexto)}`;
    }

    const linkWhatsapp = document.getElementById("link-whatsapp");
    if (linkWhatsapp) {
        const soloDigitos = String(telefonoTexto).replace(/\D/g, "");
        const mensaje = encodeURIComponent(`Hola ${nombreEmpresa}, quisiera consultar sobre sus piezas de cerámica.`);
        linkWhatsapp.href = `https://wa.me/${soloDigitos}?text=${mensaje}`;
    }

    const linkCorreo = document.getElementById("link-correo");
    if (linkCorreo) {
        const asunto = encodeURIComponent(`Consulta - ${nombreEmpresa}`);
        linkCorreo.href = `mailto:${correoTexto}?subject=${asunto}`;
    }

    const linkTiktok = document.getElementById("link-tiktok");
    if (linkTiktok) {
        const usuarioTiktok = (data.tiktok || DATOS_EMPRESA_DEFAULT.tiktok).replace(/^@/, "").trim();
        linkTiktok.href = `https://www.tiktok.com/@${encodeURIComponent(usuarioTiktok)}`;
    }

    const linkInstagram = document.getElementById("link-instagram");
    if (linkInstagram) {
        const usuarioIg = (data.instagram || DATOS_EMPRESA_DEFAULT.instagram).replace(/^@/, "").trim();
        linkInstagram.href = `https://www.instagram.com/${encodeURIComponent(usuarioIg)}/`;
    }

    const linkFacebook = document.getElementById("link-facebook");
    if (linkFacebook) {
        const textoFb = data.facebook || DATOS_EMPRESA_DEFAULT.facebook;
        linkFacebook.href = `https://www.facebook.com/search/top/?q=${encodeURIComponent(textoFb)}`;
    }
}

function aplicarDatosEmpresa() {
    const data = obtenerDatosEmpresa();

    document.querySelectorAll("[data-empresa='nombre']").forEach(el => {
        el.textContent = data.nombreComercial;
    });
    document.querySelectorAll("[data-empresa='razon'], [data-empresa='marcaSecundaria'], [data-empresa='subtitulo']").forEach(el => {
        el.textContent = data.razonSocial;
    });
    document.querySelectorAll("[data-empresa='artesano']").forEach(el => {
        el.textContent = data.artesano;
    });
    document.querySelectorAll("[data-empresa='direccion']").forEach(el => {
        el.textContent = data.direccion;
    });
    document.querySelectorAll("[data-empresa='telefono']").forEach(el => {
        el.textContent = data.telefono;
    });
    document.querySelectorAll("[data-empresa='correo']").forEach(el => {
        el.textContent = data.correo;
    });
    document.querySelectorAll("[data-empresa='tiktok']").forEach(el => {
        el.textContent = data.tiktok;
    });
    document.querySelectorAll("[data-empresa='facebook']").forEach(el => {
        el.textContent = data.facebook;
    });
    document.querySelectorAll("[data-empresa='instagram']").forEach(el => {
        el.textContent = data.instagram;
    });

    actualizarEnlacesContacto(data);
}

function obtenerImagenCatalogo(producto) {
    if (producto && typeof producto.imagen === "string" && producto.imagen.trim() !== "") {
        const imgTrim = producto.imagen.trim();
        // Si es una imagen subida en base64 o una URL/ruta explícita de assets/Catalogo, la respetamos
        if (
            imgTrim.startsWith("data:image") ||
            imgTrim.startsWith("http") ||
            imgTrim.includes("assets/Catalogo/")
        ) {
            return imgTrim;
        }
    }

    const texto = `${producto?.nombre || ""} ${producto?.categoria || ""}`.toLowerCase();
    if (texto.includes("juego") || texto.includes("dúo") || texto.includes("duo") || texto.includes("set")) {
        return IMAGENES_CATALOGO_DEFAULT.juego;
    }
    if (texto.includes("vajilla") || texto.includes("mesa") || texto.includes("familiar")) {
        return IMAGENES_CATALOGO_DEFAULT.vajilla;
    }
    return IMAGENES_CATALOGO_DEFAULT.plato;
}

document.addEventListener("DOMContentLoaded", function () {
    const empresaActual = obtenerDatosEmpresa();

    // 0. Aplicar nombre, dirección y datos de contacto en las vistas que tengan data-empresa
    aplicarDatosEmpresa();

    // 1. Cargar productos sincronizados si existe el contenedor
    if (document.getElementById("gridProductosIndex")) {
        cargarProductosTienda("gridProductosIndex");
    } else if (document.getElementById("contenedor-productos")) {
        cargarProductosTienda("contenedor-productos");
    }

    // 2. Interacción para seleccionar métodos de pago en la pasarela de envíos
    const paymentCards = document.querySelectorAll(".payment-method-card");
    const paymentBox = document.getElementById("payment-details-box");

    if (paymentCards.length > 0 && paymentBox) {
        paymentCards.forEach(card => {
            card.addEventListener("click", function () {
                paymentCards.forEach(c => c.classList.remove("active"));
                this.classList.add("active");

                const method = this.getAttribute("data-method");
                if (method === "yape") {
                    paymentBox.innerHTML = `📲 Escanea el código QR de Yape/Plin al número <strong>${empresaActual.telefono}</strong> a nombre de ${empresaActual.nombreComercial}.`;
                } else if (method === "tarjeta") {
                    paymentBox.innerHTML = "💳 Ingresa los datos de tu tarjeta de crédito o débito de forma segura (Visa, Mastercard, Amex).";
                } else if (method === "transferencia") {
                    paymentBox.innerHTML = "🏦 Cuenta BCP Soles: <strong>193-98765432-0-11</strong><br>CCI: 002-1931098765432011-14";
                }
            });
        });
    }

    // 3. Formulario de envío
    const form = document.getElementById("checkout-form");
    const confirmationBox = document.getElementById("confirmation-message-box");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            
            const nombre = document.getElementById("input-nombre").value.trim();
            const telefono = document.getElementById("input-telefono").value.trim();
            const correo = document.getElementById("input-correo").value.trim();
            const direccion = document.getElementById("input-direccion").value.trim();
            const checkActivar = document.getElementById("check-activar");

            if (!nombre || !telefono || !correo || !direccion) {
                alert("Por favor, completa todos los campos obligatorios (*) antes de realizar el pago.");
                return;
            }

            if (checkActivar && !checkActivar.checked) {
                alert("Debes marcar la casilla para activar y aceptar los términos del pago y envío.");
                return;
            }

            if (confirmationBox) {
                confirmationBox.innerHTML = `
                    <div class="alert alert-success shadow-sm p-3 mt-3">
                        <h5 class="alert-heading fw-bold">🎉 ¡Pago y Pedido Activado y Aceptado!</h5>
                        <p class="mb-1 small">Estimado/a <strong>${nombre}</strong>, tu orden en <strong>${empresaActual.nombreComercial}</strong> se ha procesado exitosamente.</p>
                        <hr class="my-2">
                        <p class="mb-0 extra-small text-muted">Hemos enviado los detalles de seguimiento a: <strong>${correo}</strong>.</p>
                    </div>
                `;
                confirmationBox.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
});

// Carga dinámica de productos con control de vacíos y stock
function cargarProductosTienda(contenedorId) {
    const contenedor = document.getElementById(contenedorId);
    if (!contenedor) return;

    let productos = JSON.parse(localStorage.getItem('listaProductosAdmin')) || [
        { nombre: "Plato Llano Artesanal", categoria: "Vajilla Unitaria", precio: "45.00", stock: 10, imagen: "assets/Catalogo/plato_artesanal.png" },
        { nombre: "Juego Dúo Azul Cobalto", categoria: "Juegos", precio: "240.00", stock: 5, imagen: "assets/Catalogo/juego_vajilla.png" },
        { nombre: "Juego de Vajilla Familiar", categoria: "Vajillas", precio: "380.00", stock: 6, imagen: "assets/Catalogo/vajilla_juego.png" }
    ];

    contenedor.innerHTML = '';

    // Manejo de estado vacío
    if (productos.length === 0) {
        contenedor.innerHTML = `
            <div class="col-12 text-center py-5">
                <p class="text-muted fs-5 mb-0">Por el momento no hay productos disponibles en el catálogo.</p>
                <small class="text-secondary">Agrega nuevos productos desde el panel de administración.</small>
            </div>
        `;
        return;
    }

    productos.forEach((prod, index) => {
        const col = document.createElement('div');
        col.className = 'col-md-3 mb-4';
        
        const rutaImagen = obtenerImagenCatalogo(prod);
        const precioNum = parseFloat(prod.precio || 0).toFixed(2);
        const stockActual = prod.stock !== undefined ? parseInt(prod.stock) : 10;
        const estaAgotado = stockActual <= 0;

        col.innerHTML = `
            <div class="card border-0 shadow-sm h-100">
                <img src="${rutaImagen}" class="card-img-top object-fit-cover" style="height: 180px;" alt="${prod.nombre}" onerror="this.onerror=null; this.src='assets/Catalogo/plato_artesanal.png';">
                <div class="card-body text-center p-3 d-flex flex-column justify-content-between">
                    <div>
                        <h5 class="card-title fw-bold fs-6 mt-1">${prod.nombre}</h5>
                        <p class="card-text text-muted small mb-1">${prod.categoria}</p>
                        <span class="badge ${estaAgotado ? 'bg-danger' : 'bg-light text-dark'} mb-2">
                            ${estaAgotado ? 'Agotado' : 'Stock: ' + stockActual}
                        </span>
                        <h6 class="fw-bold text-success mb-3">S/ ${precioNum}</h6>
                    </div>
                    <div>
                        <a href="detalle.html" class="btn btn-outline-dark btn-sm w-100 mb-2">Ver detalle &rarr;</a>
                        <button onclick="comprarProducto(${index})" 
                                class="btn ${estaAgotado ? 'btn-secondary disabled' : 'btn-custom-orange text-white'} btn-sm w-100" 
                                ${estaAgotado ? 'disabled' : ''}>
                            ${estaAgotado ? 'Sin stock' : 'Comprar / Pedir'}
                        </button>
                    </div>
                </div>
            </div>
        `;
        contenedor.appendChild(col);
    });
}

// Procesa el pedido y descuenta 1 unidad del inventario del Admin
function comprarProducto(indexProducto) {
    let productos = JSON.parse(localStorage.getItem('listaProductosAdmin')) || [];
    let pedidos = JSON.parse(localStorage.getItem('listaPedidosAdmin')) || [];

    if (!productos[indexProducto]) return;

    let prod = productos[indexProducto];
    let stockActual = prod.stock !== undefined ? parseInt(prod.stock) : 10;

    if (stockActual <= 0) {
        alert("Lo sentimos, este producto se encuentra agotado.");
        return;
    }

    // Descontar stock en el inventario del Admin
    productos[indexProducto].stock = stockActual - 1;
    localStorage.setItem('listaProductosAdmin', JSON.stringify(productos));

    // Crear el nuevo pedido
    const nuevoPedido = {
        cliente: "Cliente Tienda Web",
        producto: prod.nombre,
        precio: prod.precio,
        fecha: new Date().toLocaleDateString(),
        estado: "Pendiente"
    };

    pedidos.push(nuevoPedido);
    localStorage.setItem('listaPedidosAdmin', JSON.stringify(pedidos));

    alert(`¡Pedido de "${prod.nombre}" registrado con éxito! Se descontó 1 unidad del stock.`);
    window.location.href = "envio.html";
}