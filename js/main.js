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

function leerJSONSeguro(clave, respaldo) {
    try {
        const raw = localStorage.getItem(clave);
        if (!raw) return respaldo;
        const parsed = JSON.parse(raw);
        return parsed !== null && parsed !== undefined ? parsed : respaldo;
    } catch (e) {
        return respaldo;
    }
}

function obtenerDatosEmpresa() {
    const guardado = leerJSONSeguro("datosEmpresaColores&Creaciones", null);
    if (!guardado || typeof guardado !== "object") {
        return { ...DATOS_EMPRESA_DEFAULT };
    }

    const nombreLimpio = typeof guardado.nombreComercial === "string" ? guardado.nombreComercial.trim() : "";
    const razonLimpia = typeof guardado.razonSocial === "string" ? guardado.razonSocial.trim() : "";
    const direccionLimpia = typeof guardado.direccion === "string" ? guardado.direccion.trim() : "";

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
    actualizarContadorPedidoGlobal();
}

function obtenerPedidoActual() {
    const pedido = leerJSONSeguro("pedido_colores_creaciones", []);
    return Array.isArray(pedido) ? pedido : [];
}

function guardarPedidoActual(pedido) {
    const lista = Array.isArray(pedido) ? pedido : [];
    localStorage.setItem("pedido_colores_creaciones", JSON.stringify(lista));

    const cantidadArticulos = lista.reduce((acc, item) => acc + (parseInt(item.cantidad, 10) || 1), 0);
    const subtotal = lista.reduce((acc, item) => {
        const precio = parseFloat(item.precio);
        const cant = parseInt(item.cantidad, 10) || 1;
        return acc + ((Number.isFinite(precio) ? precio : 0) * cant);
    }, 0);

    localStorage.setItem("resumen_pedido_calculado", JSON.stringify({
        cantidadArticulos,
        subtotal
    }));

    actualizarContadorPedidoGlobal(cantidadArticulos);
}

function actualizarContadorPedidoGlobal(cantidadForzada) {
    let totalPiezas = typeof cantidadForzada === "number" ? cantidadForzada : null;
    if (totalPiezas === null) {
        const pedido = obtenerPedidoActual();
        totalPiezas = pedido.reduce((acc, item) => acc + (parseInt(item.cantidad, 10) || 1), 0);
    }

    const selectores = [
        "#contadorPedido",
        "#contadorPedidoEnvio",
        "#contadorPedidoResumen",
        "#contadorPedidoCatalogo",
        "#contadorPedidoJuegos",
        "#contadorPedidoDetalle",
        "#contadorPedidoPersonalizar",
        "#contadorPedidoMateriales",
        "#contadorPedidoTalleres",
        "#contadorPedidoContacto",
        "[data-contador-pedido]"
    ];

    document.querySelectorAll(selectores.join(",")).forEach(el => {
        el.textContent = String(totalPiezas);
    });
}

function obtenerImagenCatalogo(producto) {
    if (producto && typeof producto.imagen === "string" && producto.imagen.trim() !== "") {
        const imgTrim = producto.imagen.trim();
        if (
            imgTrim.startsWith("data:image") ||
            imgTrim.startsWith("http") ||
            imgTrim.includes("assets/Catalogo/") ||
            imgTrim.includes("assets/")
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

function manejarErrorImagenCatalogo(imgEl) {
    if (!imgEl) return;
    const etapa = parseInt(imgEl.dataset.fallbackStep || "0", 10);
    const srcActual = imgEl.getAttribute("src") || "";

    if (etapa === 0 && srcActual.endsWith(".png")) {
        imgEl.dataset.fallbackStep = "1";
        imgEl.src = srcActual.slice(0, -4) + ".jpg";
        return;
    }
    if (etapa === 1 && srcActual.endsWith(".jpg")) {
        imgEl.dataset.fallbackStep = "2";
        imgEl.src = srcActual.slice(0, -4) + ".jpeg";
        return;
    }
    imgEl.onerror = null;
    imgEl.src = IMAGENES_CATALOGO_DEFAULT.plato;
}

function obtenerProductosCatalogo() {
    const guardado = leerJSONSeguro("listaProductosAdmin", null);
    if (Array.isArray(guardado)) {
        return guardado;
    }
    return [
        { nombre: "Plato Llano Artesanal", categoria: "Vajilla Unitaria", precio: "45.00", stock: 10, imagen: "assets/Catalogo/plato_artesanal.png" },
        { nombre: "Juego Dúo Azul Cobalto", categoria: "Juegos", precio: "240.00", stock: 5, imagen: "assets/Catalogo/juego_vajilla.png" },
        { nombre: "Juego de Vajilla Familiar", categoria: "Vajillas", precio: "380.00", stock: 6, imagen: "assets/Catalogo/vajilla_juego.png" },
        { nombre: "Plato Decorativo", categoria: "Vajilla Unitaria", precio: "55.00", stock: 9, imagen: "assets/Catalogo/plato_decorativo.png" },
        { nombre: "Tetera Artesanal", categoria: "Teteras", precio: "85.00", stock: 7, imagen: "assets/Catalogo/tetera.png" },
        { nombre: "Tetera Gato", categoria: "Teteras", precio: "90.00", stock: 6, imagen: "assets/Catalogo/tetera_gato.png" },
        { nombre: "Corazones Decorativos", categoria: "Accesorios", precio: "35.00", stock: 12, imagen: "assets/Catalogo/corazones.png" },
        { nombre: "Azucarero Artesanal", categoria: "Accesorios", precio: "40.00", stock: 10, imagen: "assets/Catalogo/azucarero.png" },
        { nombre: "Plato Tradicional", categoria: "Vajilla Unitaria", precio: "50.00", stock: 8, imagen: "assets/Catalogo/plato_tradicional.png" }
    ];
}

document.addEventListener("DOMContentLoaded", function () {
    const empresaActual = obtenerDatosEmpresa();

    // 0. Aplicar nombre, dirección, datos de contacto y contador de pedido
    aplicarDatosEmpresa();

    // 1. Cargar productos sincronizados si existe el contenedor
    if (document.getElementById("gridProductosIndex")) {
        cargarProductosTienda("gridProductosIndex");
    } else if (document.getElementById("contenedor-productos")) {
        cargarProductosTienda("contenedor-productos");
    }

    // 2. Interacción para seleccionar métodos de pago (solo si la vista no gestiona su propio listener)
    const paymentCards = document.querySelectorAll(".payment-method-card");
    const paymentBox = document.getElementById("payment-details-box");

    if (paymentCards.length > 0 && paymentBox && !paymentBox.dataset.paymentBound) {
        paymentBox.dataset.paymentBound = "true";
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

    // 3. Formulario de envío (solo si la vista no gestiona su propio submit)
    const form = document.getElementById("checkout-form");
    const confirmationBox = document.getElementById("confirmation-message-box");

    if (form && !form.dataset.checkoutBound) {
        form.dataset.checkoutBound = "true";
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const nombre = (document.getElementById("input-nombre")?.value || "").trim();
            const telefono = (document.getElementById("input-telefono")?.value || "").trim();
            const correo = (document.getElementById("input-correo")?.value || "").trim();
            const direccion = (document.getElementById("input-direccion")?.value || "").trim();
            const checkActivar = document.getElementById("check-activar");

            if (!nombre || !telefono || !correo || !direccion) {
                if (confirmationBox) {
                    confirmationBox.innerHTML = `
                        <div class="alert alert-danger py-2 px-3 small mb-0">
                            Por favor, completa todos los campos obligatorios (*) antes de realizar el pago.
                        </div>
                    `;
                }
                return;
            }

            if (checkActivar && !checkActivar.checked) {
                if (confirmationBox) {
                    confirmationBox.innerHTML = `
                        <div class="alert alert-warning py-2 px-3 small mb-0">
                            Debes marcar la casilla para activar y aceptar los términos del pago y envío.
                        </div>
                    `;
                }
                return;
            }

            const totalOrden = leerJSONSeguro("resumen_pedido_calculado", { subtotal: 0 }).subtotal || 0;
            const codigoOrden = `VYC-${Date.now().toString().slice(-6)}`;
            const ordenRegistrada = {
                codigo: codigoOrden,
                cliente: nombre,
                telefono,
                correo,
                direccion,
                total: totalOrden,
                fecha: new Date().toLocaleString("es-PE")
            };

            localStorage.setItem("ultima_orden_confirmada", JSON.stringify(ordenRegistrada));
            guardarPedidoActual([]);

            if (confirmationBox) {
                confirmationBox.innerHTML = `
                    <div class="alert alert-success shadow-sm p-3 mt-3">
                        <h5 class="alert-heading fw-bold">🎉 ¡Pago y Pedido Activado y Aceptado! (Orden #${codigoOrden})</h5>
                        <p class="mb-1 small">Estimado/a <strong>${nombre}</strong>, tu orden en <strong>${empresaActual.nombreComercial}</strong> se ha procesado exitosamente.</p>
                        <hr class="my-2">
                        <p class="mb-0 extra-small text-muted">Hemos enviado los detalles de seguimiento a: <strong>${correo}</strong>.</p>
                    </div>
                `;
                confirmationBox.scrollIntoView({ behavior: "smooth" });
            }
        });
    }
});

// Carga dinámica de productos con control de vacíos y stock
function cargarProductosTienda(contenedorId) {
    const contenedor = document.getElementById(contenedorId);
    if (!contenedor) return;

    const productos = obtenerProductosCatalogo();
    contenedor.innerHTML = "";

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
        const col = document.createElement("div");
        col.className = "col-md-3 mb-4";

        const rutaImagen = obtenerImagenCatalogo(prod);
        const precioNum = parseFloat(prod.precio);
        const precioTexto = Number.isFinite(precioNum) ? precioNum.toFixed(2) : "0.00";
        const stockActual = prod.stock !== undefined ? parseInt(prod.stock, 10) : 10;
        const estaAgotado = stockActual <= 0;
        const nombreSeguro = String(prod.nombre || "Pieza artesanal");
        const categoriaSegura = String(prod.categoria || "Cerámica");

        col.innerHTML = `
            <div class="card border-0 shadow-sm h-100">
                <img src="${rutaImagen}" class="card-img-top object-fit-cover" style="height: 180px;" alt="${nombreSeguro}" data-fallback-step="0" onerror="manejarErrorImagenCatalogo(this);">
                <div class="card-body text-center p-3 d-flex flex-column justify-content-between">
                    <div>
                        <h5 class="card-title fw-bold fs-6 mt-1">${nombreSeguro}</h5>
                        <p class="card-text text-muted small mb-1">${categoriaSegura}</p>
                        <span class="badge ${estaAgotado ? "bg-danger" : "bg-light text-dark"} mb-2">
                            ${estaAgotado ? "Agotado" : "Stock: " + stockActual}
                        </span>
                        <h6 class="fw-bold text-success mb-3">S/ ${precioTexto}</h6>
                    </div>
                    <div>
                        <a href="detalle.html?prod=${encodeURIComponent(nombreSeguro)}" class="btn btn-outline-dark btn-sm w-100 mb-2">Ver detalle &rarr;</a>
                        <button type="button" onclick="comprarProducto(${index})" 
                                class="btn ${estaAgotado ? "btn-secondary disabled" : "btn-custom-orange text-white"} btn-sm w-100" 
                                ${estaAgotado ? "disabled" : ""}>
                            ${estaAgotado ? "Sin stock" : "Comprar / Pedir"}
                        </button>
                    </div>
                </div>
            </div>
        `;
        contenedor.appendChild(col);
    });
}

// Procesa el pedido, agrega al carrito y descuenta 1 unidad del inventario del Admin
function comprarProducto(indexProducto) {
    const productos = obtenerProductosCatalogo();
    const pedidos = leerJSONSeguro("listaPedidosAdmin", []);
    const listaPedidos = Array.isArray(pedidos) ? pedidos : [];

    if (!productos[indexProducto]) return;

    const prod = productos[indexProducto];
    const stockActual = prod.stock !== undefined ? parseInt(prod.stock, 10) : 10;

    if (stockActual <= 0) {
        alert("Lo sentimos, este producto se encuentra agotado.");
        return;
    }

    productos[indexProducto].stock = stockActual - 1;
    localStorage.setItem("listaProductosAdmin", JSON.stringify(productos));

    const precioUnitario = parseFloat(prod.precio);
    const precioValido = Number.isFinite(precioUnitario) ? precioUnitario : 0;

    const carrito = obtenerPedidoActual();
    const existente = carrito.find(item => item && item.nombre === prod.nombre && !item.personalizado);
    if (existente) {
        existente.cantidad = (parseInt(existente.cantidad, 10) || 1) + 1;
    } else {
        carrito.push({
            id: `prod-${indexProducto}-${Date.now()}`,
            categoria: prod.categoria || "Cerámica",
            nombre: prod.nombre || "Pieza artesanal",
            detalle: prod.categoria || "Cerámica utilitaria",
            precio: precioValido,
            cantidad: 1,
            stockOk: true,
            stockTexto: "En stock",
            imagen: obtenerImagenCatalogo(prod),
            personalizado: false
        });
    }
    guardarPedidoActual(carrito);

    const nuevoPedido = {
        cliente: "Cliente Tienda Web",
        producto: prod.nombre,
        precio: precioValido.toFixed(2),
        fecha: new Date().toLocaleDateString("es-PE"),
        estado: "Pendiente"
    };

    listaPedidos.push(nuevoPedido);
    localStorage.setItem("listaPedidosAdmin", JSON.stringify(listaPedidos));

    window.location.href = "envio.html";
}