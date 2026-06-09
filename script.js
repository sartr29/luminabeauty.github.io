// =========================
// CARRITO DE COMPRAS
// =========================

let total = 0;

function agregarCarrito(nombre, precio){

    const lista =
        document.getElementById(
            "listaCarrito"
        );

    const item =
        document.createElement("li");

    item.textContent =
        nombre +
        " - $" +
        precio.toLocaleString();

    lista.appendChild(item);

    total += precio;

    document.getElementById(
        "total"
    ).textContent =
        total.toLocaleString();

    mostrarNotificacion(
        nombre +
        " agregado al carrito 🛒"
    );

}

// =========================
// NOTIFICACIONES
// =========================

function mostrarNotificacion(texto){

    const notificacion =
        document.createElement("div");

    notificacion.className =
        "notificacion";

    notificacion.textContent =
        texto;

    document.body.appendChild(
        notificacion
    );

    setTimeout(() => {

        notificacion.style.opacity =
            "0";

        setTimeout(() => {

            notificacion.remove();

        }, 500);

    }, 2000);

}

// =========================
// MODO OSCURO
// =========================

const darkModeBtn =
    document.getElementById(
        "darkModeBtn"
    );

if(darkModeBtn){

    darkModeBtn.addEventListener(
        "click",
        () => {

            document.body.classList.toggle(
                "dark"
            );

            localStorage.setItem(
                "modoOscuro",

                document.body.classList.contains(
                    "dark"
                )
            );

        }
    );

}

// =========================
// CARGAR MODO OSCURO
// =========================

if(

    localStorage.getItem(
        "modoOscuro"
    ) === "true"

){

    document.body.classList.add(
        "dark"
    );

}

// =========================
// SCROLL SUAVE MENÚ
// =========================

document

.querySelectorAll(
    'a[href^="#"]'
)

.forEach(link => {

    link.addEventListener(
        "click",

        function(e){

            e.preventDefault();

            const destino =

                document.querySelector(
                    this.getAttribute(
                        "href"
                    )
                );

            if(destino){

                destino.scrollIntoView({

                    behavior:"smooth"

                });

            }

        }

    );

});

// =========================
// VISOR DE IMÁGENES
// =========================

document.addEventListener(

    "DOMContentLoaded",

    () => {

        document

        .querySelectorAll(
            ".detalle-card img, .producto img"
        )

        .forEach(img => {

            img.addEventListener(

                "click",

                () => {

                    const visor =

                        document.getElementById(
                            "visorImagen"
                        );

                    const imagenGrande =

                        document.getElementById(
                            "imagenGrande"
                        );

                    if(

                        visor &&
                        imagenGrande

                    ){

                        imagenGrande.src =
                            img.src;

                        visor.style.display =
                            "flex";

                    }

                }

            );

        });

    }

);

// =========================
// CERRAR IMAGEN
// =========================

function cerrarImagen(){

    const visor =

        document.getElementById(
            "visorImagen"
        );

    if(visor){

        visor.style.display =
            "none";

    }

}

// =========================
// MENSAJE BIENVENIDA
// =========================

window.addEventListener(

    "load",

    () => {

        setTimeout(() => {

            mostrarNotificacion(

                "✨ Bienvenida a Lumina Beauty Studios ✨"

            );

        }, 1000);

    }

);